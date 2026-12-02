import { db } from '../../../utils/db'
import { events } from '../../../db/schema'
import { eventInputSchema } from '../../../utils/event-validation'
import { eq } from 'drizzle-orm'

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

  const [updated] = await db
    .update(events)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(events.id, id))
    .returning()

  if (!updated) throw createError({ statusCode: 404, statusMessage: 'Event not found' })
  return updated
})