import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from './db'
import { env } from './env'
import { buildVerificationEmailHtml, getVerificationFromAddress, sendEmail } from './email'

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
        await sendEmail({
          from: getVerificationFromAddress(env.EMAIL_FROM),
          to: user.email,
          subject: 'Verify your email - A Mindful Resource',
          text: `Verify your email - A Mindful Resource\n\nHello ${user.name || 'there'},\n\nVerify: ${verificationUrl}\n`,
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

