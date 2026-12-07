import { db } from '../../../utils/db'
import { eventRsvps, events } from '../../../db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Event ID is required' })

  const hasReservations = db
    .select({ id: eventRsvps.id })
    .from(eventRsvps)
    .where(eq(eventRsvps.eventId, id))
    .get()
  if (hasReservations) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Events with reservation history cannot be deleted',
    })
  }

  const [deleted] = await db.delete(events).where(eq(events.id, id)).returning({ id: events.id })
  if (!deleted) throw createError({ statusCode: 404, statusMessage: 'Event not found' })
  return { success: true, id: deleted.id }
})
