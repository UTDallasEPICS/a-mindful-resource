// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { eq } from 'drizzle-orm'
import { eventRsvps, events } from '../../server/db/schema'
import { eventInputSchema } from '../../server/utils/event-validation'
import { hasRsvpCapacity, normalizeRsvpEmail } from '../../server/utils/rsvp-policy'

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
      expect(parsed.data.registrationType).toBe('native')
      expect(parsed.data.capacity).toBeNull()
      expect(parsed.data.date).toEqual(new Date('2026-12-10T18:30:00.000Z'))
    }
  })

  it('requires a URL for external registration and preserves the external mode', () => {
    const invalid = eventInputSchema.safeParse({
      title: 'Workshop',
      category: 'Community',
      date: '2026-12-10T18:30:00.000Z',
      location: 'Dallas',
      status: 'Published',
      registrationType: 'external',
    })
    expect(invalid.success).toBe(false)

    const valid = eventInputSchema.safeParse({
      title: 'Workshop',
      category: 'Community',
      date: '2026-12-10T18:30:00.000Z',
      location: 'Dallas',
      status: 'Published',
      registrationType: 'external',
      registrationUrl: 'https://example.org/register',
    })
    expect(valid.success).toBe(true)
    if (valid.success) expect(valid.data.registrationUrl).toBe('https://example.org/register')
  })

  it('enforces finite capacity and allows unlimited events', () => {
    expect(hasRsvpCapacity(2, 1)).toBe(true)
    expect(hasRsvpCapacity(2, 2)).toBe(false)
    expect(hasRsvpCapacity(null, 500)).toBe(true)
  })

  it('normalizes email addresses before they are used as RSVP keys', () => {
    expect(normalizeRsvpEmail('  Taylor.Guest@Example.ORG ')).toBe('taylor.guest@example.org')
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
        registrationType TEXT NOT NULL DEFAULT 'native',
        capacity INTEGER,
        registrationUrl TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL,
        CHECK (capacity IS NULL OR capacity > 0)
      );
      CREATE TABLE event_rsvps (
        id TEXT PRIMARY KEY NOT NULL,
        eventId TEXT NOT NULL REFERENCES events(id) ON DELETE RESTRICT,
        userId TEXT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'confirmed',
        cancellationTokenHash TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL
      );
      CREATE UNIQUE INDEX event_rsvps_active_email_unique
        ON event_rsvps(eventId, email) WHERE status = 'confirmed';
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

  it('blocks duplicate active signups and permits re-registration after cancellation', () => {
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
        registrationType TEXT NOT NULL DEFAULT 'native',
        capacity INTEGER,
        registrationUrl TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL,
        CHECK (capacity IS NULL OR capacity > 0)
      );
      CREATE TABLE event_rsvps (
        id TEXT PRIMARY KEY NOT NULL,
        eventId TEXT NOT NULL REFERENCES events(id) ON DELETE RESTRICT,
        userId TEXT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'confirmed',
        cancellationTokenHash TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL
      );
      CREATE UNIQUE INDEX event_rsvps_active_email_unique
        ON event_rsvps(eventId, email) WHERE status = 'confirmed';
    `)

    const testDb = drizzle(sqlite)
    const now = new Date()
    testDb
      .insert(events)
      .values({
        id: 'event-rsvp',
        title: 'Circle',
        date: new Date('2026-12-10T18:30:00.000Z'),
        location: 'Dallas',
        status: 'Published',
        capacity: 1,
        createdAt: now,
        updatedAt: now,
      })
      .run()

    const firstRsvp = {
      id: 'rsvp-first',
      eventId: 'event-rsvp',
      name: 'Taylor Guest',
      email: 'taylor@example.org',
      status: 'confirmed' as const,
      createdAt: now,
      updatedAt: now,
    }
    testDb.insert(eventRsvps).values(firstRsvp).run()
    expect(() =>
      testDb
        .insert(eventRsvps)
        .values({ ...firstRsvp, id: 'rsvp-duplicate' })
        .run()
    ).toThrow()

    testDb
      .update(eventRsvps)
      .set({ status: 'cancelled' })
      .where(eq(eventRsvps.id, firstRsvp.id))
      .run()
    testDb
      .insert(eventRsvps)
      .values({ ...firstRsvp, id: 'rsvp-again', status: 'confirmed' })
      .run()

    const rows = testDb.select().from(eventRsvps).where(eq(eventRsvps.eventId, 'event-rsvp')).all()
    expect(rows).toHaveLength(2)
    expect(rows.filter((row) => row.status === 'confirmed')).toHaveLength(1)
    expect(rows.filter((row) => row.status === 'cancelled')).toHaveLength(1)
  })
})
