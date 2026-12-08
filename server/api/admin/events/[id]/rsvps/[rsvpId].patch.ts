import { eq } from 'drizzle-orm'
import { db } from '../../../../../utils/db'
import { eventRsvps } from '../../../../../db/schema'
import { adminCancelRsvp } from '../../../../../utils/rsvp-service'
import { sendRsvpEmail } from '../../../../../utils/rsvp-email'
import { assertSameOrigin } from '../../../../../utils/rsvp'

export default defineEventHandler(async (event) => {
  assertSameOrigin(event)
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const eventId = getRouterParam(event, 'id')
  const rsvpId = getRouterParam(event, 'rsvpId')
  if (!eventId || !rsvpId)
    throw createError({ statusCode: 400, statusMessage: 'Reservation ID is required' })
  const record = db
    .select({ id: eventRsvps.id, email: eventRsvps.email, status: eventRsvps.status })
    .from(eventRsvps)
    .where(eq(eventRsvps.id, rsvpId))
    .get()
  if (!record) throw createError({ statusCode: 404, statusMessage: 'Reservation not found' })

  const cancelled = adminCancelRsvp(eventId, rsvpId)
  if (!cancelled) throw createError({ statusCode: 404, statusMessage: 'Reservation not found' })
  let emailSent = true
  if (record.status === 'confirmed') {
    try {
      await sendRsvpEmail({
        to: record.email,
        subject: 'Your event reservation was cancelled',
        heading: 'Reservation cancelled',
        paragraphs: [
          'An event administrator cancelled your reservation. The available spot has been released.',
        ],
      })
    } catch {
      emailSent = false
    }
  }
  return { id: cancelled.id, status: cancelled.status, emailSent }
})
