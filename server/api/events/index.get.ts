import { db } from '../../utils/db'
import { eventRsvps, events } from '../../db/schema'
import { and, asc, count, eq, gte, inArray } from 'drizzle-orm'

export default defineEventHandler(async () => {
  // Only published events that have not happened yet, soonest first.
  const records = db
    .select({
      id: events.id,
      title: events.title,
      category: events.category,
      description: events.description,
      date: events.date,
      location: events.location,
      registrationType: events.registrationType,
      capacity: events.capacity,
      registrationUrl: events.registrationUrl,
    })
    .from(events)
    .where(and(eq(events.status, 'Published'), gte(events.date, new Date())))
    .orderBy(asc(events.date))
    .all()

  if (!records.length) return []

  const counts = db
    .select({ eventId: eventRsvps.eventId, total: count() })
    .from(eventRsvps)
    .where(
      and(
        inArray(
          eventRsvps.eventId,
          records.map((record) => record.id)
        ),
        eq(eventRsvps.status, 'confirmed')
      )
    )
    .groupBy(eventRsvps.eventId)
    .all()
  const confirmedByEvent = new Map(counts.map((record) => [record.eventId, record.total]))

  return records.map((record) => {
    const confirmedCount = confirmedByEvent.get(record.id) ?? 0
    const remainingCapacity =
      record.capacity === null ? null : Math.max(record.capacity - confirmedCount, 0)
    return {
      ...record,
      confirmedCount,
      remainingCapacity,
      full: remainingCapacity === 0,
    }
  })
})
