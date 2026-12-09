import { db } from '../../../utils/db'
import { eventRsvps, events } from '../../../db/schema'
import { eventInputSchema } from '../../../utils/event-validation'
import { and, count, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Event ID is required' })

  const parsed = eventInputSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Invalid event',
    })
  }

  const updated = db.transaction((tx) => {
    const current = tx.select().from(events).where(eq(events.id, id)).get()
    if (!current) throw createError({ statusCode: 404, statusMessage: 'Event not found' })
    const confirmedCount =
      tx
        .select({ total: count() })
        .from(eventRsvps)
        .where(and(eq(eventRsvps.eventId, id), eq(eventRsvps.status, 'confirmed')))
        .get()?.total ?? 0

    if (parsed.data.capacity !== null && parsed.data.capacity < confirmedCount) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Capacity cannot be lower than confirmed RSVPs',
      })
    }
    if (confirmedCount > 0 && parsed.data.registrationType !== 'native') {
      throw createError({
        statusCode: 409,
        statusMessage: 'Registration type cannot change while confirmed RSVPs exist',
      })
    }

    return tx
      .update(events)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning()
      .get()
  })

  if (!updated) throw createError({ statusCode: 404, statusMessage: 'Event not found' })
  return updated
})
