import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import nodemailer from 'nodemailer'
import { db } from './db'
import { env } from './env'
import { buildVerificationEmailHtml, getVerificationFromAddress } from './email'

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'sqlite',
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url, token }) {
      const verificationUrl = url.includes('/api/auth/verify-email')
        ? url
        : `${env.BETTER_AUTH_URL}/api/auth/verify-email?token=${token}&callbackURL=${encodeURIComponent('/')}`

      try {
        const transporter = nodemailer.createTransport({
          host: env.EMAIL_HOST || 'localhost',
          port: 587,
          secure: false,
          auth: {
            user: env.EMAIL_USER || '',
            pass: (env.EMAIL_PASS || '').replace(/\s+/g, ''),
          },
        })

        await transporter.sendMail({
          from: getVerificationFromAddress(env.EMAIL_FROM),
          to: user.email,
          subject: 'Verify your email - A Mindful Resource',
          html: buildVerificationEmailHtml(user.name, verificationUrl),
        })
        console.log(`[auth] Verification email successfully sent to ${user.email}`)
      } catch (err) {
        console.warn(`[auth] Could not deliver email via SMTP (${err instanceof Error ? err.message : err}). Verification link: ${verificationUrl}`)
      }
    },
  },
  user: {
    additionalFields: {
      // input: false so clients can't make themselves admin on sign-up
      role: { type: 'string', required: false, defaultValue: 'user', input: false },
    },
  },
})

