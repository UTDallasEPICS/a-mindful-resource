import { db } from '../../utils/db'
import { villageMember } from '../../db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  // /api/village is a public prefix (status and apply must work for visitors),
  // so the directory enforces its own access: approved members and admins only.
  const user = event.context.user
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  const isAdmin = (user as unknown as { role?: string }).role === 'admin'
  if (!isAdmin) {
    const self = await db.query.villageMember.findFirst({
      where: eq(villageMember.userId, user.id),
      columns: { applicationStatus: true },
    })
    if (self?.applicationStatus !== 'approved') {
      throw createError({ statusCode: 403, statusMessage: 'Village members only' })
    }
  }

  const members = await db.query.villageMember.findMany({
    where: eq(villageMember.applicationStatus, 'approved'),
    with: {
      user: {
        columns: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
      roles: {
        columns: {
          role: true,
        },
      },
    },
  })

  return members.map((m) => ({
    userId: m.userId,
    name: m.user.name,
    email: m.user.email,
    phoneNumber: m.phoneNumber,
    hasImage: m.user.image != null,
    credentials: m.credentials,
    organization: m.organization,
    city: m.city,
    preferredContactMethod: m.preferredContactMethod,
    website: m.website,
    availability: m.availability,
    roles: m.roles.map((r) => r.role),
  }))
})
