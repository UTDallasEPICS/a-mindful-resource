import { desc, eq } from 'drizzle-orm'
import { db } from '../../../../../utils/db'
import { eventRsvps, events } from '../../../../../db/schema'

export default defineEventHandler((event) => {
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const eventId = getRouterParam(event, 'id')
  if (!eventId) throw createError({ statusCode: 400, statusMessage: 'Event ID is required' })
  const exists = db.select({ id: events.id }).from(events).where(eq(events.id, eventId)).get()
  if (!exists) throw createError({ statusCode: 404, statusMessage: 'Event not found' })

  return db
    .select({
      id: eventRsvps.id,
      name: eventRsvps.name,
      email: eventRsvps.email,
      status: eventRsvps.status,
      createdAt: eventRsvps.createdAt,
    })
    .from(eventRsvps)
    .where(eq(eventRsvps.eventId, eventId))
    .orderBy(desc(eventRsvps.createdAt))
    .all()
})
