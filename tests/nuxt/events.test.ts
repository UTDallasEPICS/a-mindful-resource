// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { eq } from 'drizzle-orm'
import { events } from '../../server/db/schema'
import { eventInputSchema } from '../../server/utils/event-validation'

describe('native events', () => {
  let sqlite: Database.Database | undefined

  afterEach(() => {
    sqlite?.close()
    sqlite = undefined
  })

  it('validates event input and normalizes optional values', () => {
    const parsed = eventInputSchema.safeParse({
      title: 'Community Circle',
      category: 'Bro Chill',
      description: '',
      date: '2026-12-10T18:30:00.000Z',
      location: 'West Dallas Multipurpose Center',
      status: 'Published',
      registrationUrl: '',
    })

    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.description).toBeNull()
      expect(parsed.data.registrationUrl).toBeNull()
      expect(parsed.data.date).toEqual(new Date('2026-12-10T18:30:00.000Z'))
    }
  })

  it('supports creating, updating, and deleting persisted events', () => {
    sqlite = new Database(':memory:')
    sqlite.exec(`
      CREATE TABLE events (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'Community',
        description TEXT,
        date INTEGER NOT NULL,
        location TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Draft',
        registrationUrl TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL
      );
    `)

    const testDb = drizzle(sqlite)
    const now = new Date()
    testDb
      .insert(events)
      .values({
        id: 'event-1',
        title: 'Community Circle',
        category: 'Bro Chill',
        date: new Date('2026-12-10T18:30:00.000Z'),
        location: 'West Dallas',
        status: 'Draft',
        createdAt: now,
        updatedAt: now,
      })
      .run()

    testDb
      .update(events)
      .set({ status: 'Published', title: 'Updated Circle', updatedAt: new Date() })
      .where(eq(events.id, 'event-1'))
      .run()
    expect(testDb.select().from(events).where(eq(events.id, 'event-1')).get()?.status).toBe(
      'Published'
    )

    testDb.delete(events).where(eq(events.id, 'event-1')).run()
    expect(testDb.select().from(events).where(eq(events.id, 'event-1')).get()).toBeUndefined()
  })
})
