import { db } from '../../../utils/db'
import { eventRsvps, events } from '../../../db/schema'
import { count, desc, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const records = db.select().from(events).orderBy(desc(events.date)).all()
  const counts = db
    .select({ eventId: eventRsvps.eventId, total: count() })
    .from(eventRsvps)
    .where(eq(eventRsvps.status, 'confirmed'))
    .groupBy(eventRsvps.eventId)
    .all()
  const confirmedByEvent = new Map(counts.map((record) => [record.eventId, record.total]))
  return records.map((record) => ({
    ...record,
    confirmedCount: confirmedByEvent.get(record.id) ?? 0,
  }))
})
