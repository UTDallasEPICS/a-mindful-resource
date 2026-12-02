import nodemailer from 'nodemailer'
import { env } from './env'

interface RsvpEmail {
  to: string
  subject: string
  heading: string
  paragraphs: string[]
  action?: { label: string; url: string }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character] ?? character
  })
}

export async function sendRsvpEmail(message: RsvpEmail) {
  const transporter = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: env.EMAIL_USER,
      pass: env.EMAIL_PASS.replace(/\s+/g, ''),
    },
  })

  const paragraphs = message.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('')
  const action = message.action
    ? `<p style="margin:28px 0"><a href="${escapeHtml(message.action.url)}" style="background:#21483b;color:#fcfaf5;padding:12px 20px;text-decoration:none;border-radius:4px;font-weight:600">${escapeHtml(message.action.label)}</a></p>`
    : ''

  await transporter.sendMail({
    from: `"A Mindful Resource" <${env.EMAIL_FROM}>`,
    to: message.to,
    subject: message.subject,
    text: `${message.heading}\n\n${message.paragraphs.join('\n\n')}${message.action ? `\n\n${message.action.label}: ${message.action.url}` : ''}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#203a31"><h1 style="font-family:Georgia,serif;color:#193a30">${escapeHtml(message.heading)}</h1>${paragraphs}${action}<p style="margin-top:32px;color:#56695f;font-size:13px">A Mindful Resource</p></div>`,
  })
}

export function rsvpActionUrl(path: string) {
  return new URL(path, env.BETTER_AUTH_URL).toString()
}
