export const DEFAULT_NOREPLY_EMAIL = 'noreply@noreply.amindfulresource.org'

/**
 * Formats the sender header for verification emails using the configured
 * EMAIL_FROM or the verified A Mindful Resource noreply address.
 */
export function getVerificationFromAddress(emailFrom?: string): string {
  const address = (emailFrom || '').trim() || DEFAULT_NOREPLY_EMAIL
  return address.includes('<') ? address : `"A Mindful Resource" <${address}>`
}

/**
 * Builds the HTML body for Better Auth email verification messages.
 */
export function buildVerificationEmailHtml(name: string | null | undefined, verificationUrl: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1b3d2f;">
      <h2 style="color: #1b3d2f; font-family: Georgia, serif;">Welcome to A Mindful Resource</h2>
      <p>Hello ${name || 'there'},</p>
      <p>Thank you for creating an account. Please verify your email address by clicking the button below:</p>
      <p style="margin: 28px 0;">
        <a href="${verificationUrl}" style="background-color: #244e3d; color: #fbf7ee; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">Verify Email</a>
      </p>
      <p style="color: #5c6761; font-size: 13px;">If the button does not work, copy and paste this URL into your browser:</p>
      <p style="color: #5c6761; font-size: 13px; word-break: break-all;"><a href="${verificationUrl}">${verificationUrl}</a></p>
      <p style="color: #8a968f; font-size: 12px; margin-top: 32px; border-top: 1px solid #e1e7e4; padding-top: 16px;">
        A Mindful Resource Inc. &middot; Care Before Crisis&trade;<br/>
        If you did not sign up for A Mindful Resource, you can safely ignore this email.
      </p>
    </div>
  `
}
