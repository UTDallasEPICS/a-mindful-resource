import { z } from 'zod'
import { assertSameOrigin } from '../../../../utils/rsvp'
import { sendRsvpEmail } from '../../../../utils/rsvp-email'
import { cancelRsvp } from '../../../../utils/rsvp-service'

const cancelSchema = z.object({
  rsvpId: z.string().uuid(),
  token: z.string().min(32).max(128).optional(),
})

export default defineEventHandler(async (event) => {
  assertSameOrigin(event)
  const eventId = getRouterParam(event, 'id')
  const parsed = cancelSchema.safeParse(await readBody(event))
  if (!eventId || !parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid cancellation request' })
  }

  const cancelled = cancelRsvp({
    eventId,
    rsvpId: parsed.data.rsvpId,
    userId: event.context.user?.id,
    token: parsed.data.token,
  })
  let emailSent = true
  try {
    await sendRsvpEmail({
      to: cancelled.email,
      subject: 'Your event reservation was cancelled',
      heading: 'Reservation cancelled',
      paragraphs: [
        'Your event reservation has been cancelled. The available spot has been released.',
      ],
    })
  } catch {
    emailSent = false
  }

  return { success: true, emailSent }
})
