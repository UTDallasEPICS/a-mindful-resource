import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { db } from './db'
import { env } from './env'
import { sendEmail } from './email'
import { escapeHtml } from './html'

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

      const safeName = escapeHtml(user.name || 'there')
      const safeUrl = escapeHtml(verificationUrl)

      try {
        await sendEmail({
          to: user.email,
          subject: 'Verify your email - A Mindful Resource',
          text: `Verify your email - A Mindful Resource\n\nHello ${user.name || 'there'},\n\nVerify: ${verificationUrl}\n`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1b3d2f;">
              <h2 style="color: #1b3d2f; font-family: Georgia, serif;">Welcome to A Mindful Resource</h2>
              <p>Hello ${safeName},</p>
              <p>Thank you for creating an account. Please verify your email address by clicking the button below:</p>
              <p style="margin: 28px 0;">
                <a href="${safeUrl}" style="background-color: #244e3d; color: #fbf7ee; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">Verify Email</a>
              </p>
              <p style="color: #5c6761; font-size: 13px;">If the button does not work, copy and paste this URL into your browser:</p>
              <p style="color: #5c6761; font-size: 13px; word-break: break-all;"><a href="${safeUrl}">${safeUrl}</a></p>
              <p style="color: #8a968f; font-size: 12px; margin-top: 32px; border-top: 1px solid #e1e7e4; padding-top: 16px;">If you did not sign up for A Mindful Resource, you can safely ignore this email.</p>
            </div>
          `,
        })
        console.log(`[auth] Verification email successfully sent to ${user.email}`)
      } catch (err) {
        console.warn(`[auth] Could not deliver email via SMTP (${err instanceof Error ? err.message : err}). Verification link: ${verificationUrl}`)
      }
    },
  },
  hooks: {
    // The avatar path is only written by /api/users/upload. Letting clients set
    // it through Better Auth's update-user endpoint allowed pointing it at
    // arbitrary server files, which /api/users/[id]/profile then served.
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === '/update-user' && ctx.body && 'image' in ctx.body) {
        throw new APIError('BAD_REQUEST', { message: 'Use /api/users/upload to change your photo' })
      }
    }),
  },
  user: {
    additionalFields: {
      // input: false so clients can't make themselves admin on sign-up
      role: { type: 'string', required: false, defaultValue: 'user', input: false },
    },
  },
})

