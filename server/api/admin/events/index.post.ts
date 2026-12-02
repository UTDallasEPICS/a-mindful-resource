import { db } from '../../../utils/db'
import { events } from '../../../db/schema'
import { eventInputSchema } from '../../../utils/event-validation'

export default defineEventHandler(async (event) => {
  if (event.context.user?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
  }

  const parsed = eventInputSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Invalid event',
    })
  }

  const now = new Date()
  const [created] = await db
    .insert(events)
    .values({ ...parsed.data, createdAt: now, updatedAt: now })
    .returning()

  return created
})
