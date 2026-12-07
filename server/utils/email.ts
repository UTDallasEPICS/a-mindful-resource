import nodemailer from 'nodemailer'
import { env } from './env'

interface EmailMessage {
  from?: string
  to: string
  subject: string
  text?: string
  html?: string
}

export function isConsoleEmailTransport() {
  return process.env.EMAIL_TRANSPORT === 'console' ||
    (process.env.NODE_ENV !== 'production' &&
      (!env.EMAIL_PASS || env.EMAIL_PASS === 'google-app-pwd'))
}

export async function sendEmail(message: EmailMessage) {
  const resolvedMessage = {
    ...message,
    from: message.from ?? `"A Mindful Resource" <${env.EMAIL_FROM}>`,
  }

  if (isConsoleEmailTransport()) {
    console.info('[email] Development email captured', {
      from: resolvedMessage.from,
      to: resolvedMessage.to,
      subject: resolvedMessage.subject,
      text: resolvedMessage.text,
      html: resolvedMessage.html,
    })
    return
  }

  const transporter = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: env.EMAIL_USER,
      pass: env.EMAIL_PASS.replace(/\s+/g, ''),
    },
  })

  await transporter.sendMail(resolvedMessage)
}
