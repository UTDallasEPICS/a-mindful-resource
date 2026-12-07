import { and, count, eq } from 'drizzle-orm'
import { db } from '../../../utils/db'
import { eventRsvps, events } from '../../../db/schema'

export default defineEventHandler((event) => {
  const eventId = getRouterParam(event, 'id')
  if (!eventId) throw createError({ statusCode: 400, statusMessage: 'Event ID is required' })

  const record = db.select().from(events).where(eq(events.id, eventId)).get()
  if (!record || record.status !== 'Published') {
    throw createError({ statusCode: 404, statusMessage: 'Event not found' })
  }

  const confirmedCount =
    db
      .select({ total: count() })
      .from(eventRsvps)
      .where(and(eq(eventRsvps.eventId, eventId), eq(eventRsvps.status, 'confirmed')))
      .get()?.total ?? 0
  const registrationOpen =
    record.registrationType === 'native' && record.date.getTime() > Date.now()
  const remainingCapacity =
    record.capacity === null ? null : Math.max(record.capacity - confirmedCount, 0)

  return {
    registrationType: record.registrationType,
    registrationOpen,
    confirmedCount,
    capacity: record.capacity,
    remainingCapacity,
    full: remainingCapacity === 0,
  }
})
