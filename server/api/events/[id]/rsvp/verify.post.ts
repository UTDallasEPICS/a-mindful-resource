import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '../../../../utils/db'
import { guestRsvpVerification } from '../../../../db/schema'
import { assertSameOrigin, createRsvpToken, hashRsvpToken } from '../../../../utils/rsvp'
import { rsvpActionUrl, sendRsvpEmail } from '../../../../utils/rsvp-email'
import { confirmGuestRsvp } from '../../../../utils/rsvp-service'

const verifySchema = z.object({ token: z.string().min(32).max(128) })

export default defineEventHandler(async (event) => {
  assertSameOrigin(event)
  const eventId = getRouterParam(event, 'id')
  const parsed = verifySchema.safeParse(await readBody(event))
  if (!eventId || !parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid verification request' })
  }

  const tokenHash = hashRsvpToken(parsed.data.token)
  const challenge = db
    .select()
    .from(guestRsvpVerification)
    .where(eq(guestRsvpVerification.tokenHash, tokenHash))
    .get()
  if (!challenge || challenge.eventId !== eventId || challenge.expiresAt.getTime() <= Date.now()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'This verification link is invalid or expired',
    })
  }

  const cancellationToken = createRsvpToken()
  const created = confirmGuestRsvp({
    eventId,
    tokenHash,
    cancellationTokenHash: hashRsvpToken(cancellationToken),
  })

  let emailSent = true
  try {
    await sendRsvpEmail({
      to: created.rsvp.email,
      subject: `Your RSVP is confirmed: ${created.event.title}`,
      heading: 'Your place is confirmed',
      paragraphs: [
        `You are registered for ${created.event.title}.`,
        `${created.event.date.toLocaleString()} · ${created.event.location}`,
      ],
      action: {
        label: 'Cancel reservation',
        url: rsvpActionUrl(
          `/events/rsvp/cancel?eventId=${encodeURIComponent(eventId)}&rsvpId=${encodeURIComponent(created.rsvp.id)}&token=${encodeURIComponent(cancellationToken)}`
        ),
      },
    })
  } catch {
    emailSent = false
  }

  if (!emailSent) {
    return { status: 'confirmed', emailSent, cancellationToken, rsvpId: created.rsvp.id }
  }
  return { status: 'confirmed', emailSent }
})
