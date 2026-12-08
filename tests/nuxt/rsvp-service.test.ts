// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createHash } from 'node:crypto'
import * as schemaModule from '../../server/db/schema'

type DatabaseModule = typeof import('../../server/utils/db')
type ServiceModule = typeof import('../../server/utils/rsvp-service')

let databaseModule: DatabaseModule
let service: ServiceModule

beforeAll(async () => {
  process.env.DATABASE_URL = 'file::memory:'
  databaseModule = await import('../../server/utils/db')
  service = await import('../../server/utils/rsvp-service')
  databaseModule.db.$client.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE user (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      emailVerified INTEGER NOT NULL DEFAULT 0,
      image TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      createdAt INTEGER NOT NULL,
      updatedAt INTEGER NOT NULL
    );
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
      userId TEXT REFERENCES user(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmed',
      cancellationTokenHash TEXT,
      createdAt INTEGER NOT NULL,
      updatedAt INTEGER NOT NULL
    );
    CREATE UNIQUE INDEX event_rsvps_active_email_unique
      ON event_rsvps(eventId, email) WHERE status = 'confirmed';
    CREATE TABLE guest_rsvp_verification (
      id TEXT PRIMARY KEY NOT NULL,
      eventId TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      tokenHash TEXT NOT NULL UNIQUE,
      expiresAt INTEGER NOT NULL,
      createdAt INTEGER NOT NULL,
      UNIQUE(eventId, email)
    );
  `)
})

afterAll(() => {
  databaseModule?.db.$client.close()
})

function addEvent(id: string, capacity: number | null) {
  const now = new Date()
  databaseModule.db
    .insert(schemaModule.events)
    .values({
      id,
      title: `Event ${id}`,
      date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      location: 'Dallas',
      status: 'Published',
      registrationType: 'native',
      capacity,
      createdAt: now,
      updatedAt: now,
    })
    .run()
}

function hashRsvpToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

describe('native RSVP service', () => {
  it('enforces event capacity and prevents duplicate confirmed RSVPs', () => {
    addEvent('capacity-one', 1)
    const first = service.createConfirmedRsvp({
      eventId: 'capacity-one',
      userId: null,
      name: 'Taylor Guest',
      email: 'taylor@example.org',
      cancellationTokenHash: hashRsvpToken('first-cancel-token'),
    })

    expect(() =>
      service.createConfirmedRsvp({
        eventId: 'capacity-one',
        userId: null,
        name: 'Taylor Guest',
        email: 'taylor@example.org',
        cancellationTokenHash: hashRsvpToken('duplicate-token'),
      })
    ).toThrow('An active RSVP already exists')
    expect(() =>
      service.createConfirmedRsvp({
        eventId: 'capacity-one',
        userId: null,
        name: 'Jordan Guest',
        email: 'jordan@example.org',
        cancellationTokenHash: hashRsvpToken('second-cancel-token'),
      })
    ).toThrow('This event is full')

    const cancelled = service.cancelRsvp({
      eventId: 'capacity-one',
      rsvpId: first.rsvp.id,
      token: 'first-cancel-token',
    })
    expect(cancelled.status).toBe('cancelled')
    expect(
      service.createConfirmedRsvp({
        eventId: 'capacity-one',
        userId: null,
        name: 'Taylor Guest',
        email: 'taylor@example.org',
        cancellationTokenHash: hashRsvpToken('replacement-cancel-token'),
      }).confirmedCount
    ).toBe(1)
  })

  it('serializes competing requests for the last available spot', async () => {
    addEvent('simultaneous-one', 1)
    const attempts = await Promise.allSettled([
      Promise.resolve().then(() =>
        service.createConfirmedRsvp({
          eventId: 'simultaneous-one',
          userId: null,
          name: 'First Guest',
          email: 'first@example.org',
          cancellationTokenHash: hashRsvpToken('first-token'),
        })
      ),
      Promise.resolve().then(() =>
        service.createConfirmedRsvp({
          eventId: 'simultaneous-one',
          userId: null,
          name: 'Second Guest',
          email: 'second@example.org',
          cancellationTokenHash: hashRsvpToken('second-token'),
        })
      ),
    ])

    expect(attempts.filter((attempt) => attempt.status === 'fulfilled')).toHaveLength(1)
    expect(attempts.filter((attempt) => attempt.status === 'rejected')).toHaveLength(1)
  })

  it('accepts a guest verification token once and then rejects replay', () => {
    addEvent('guest-verification', null)
    const tokenHash = hashRsvpToken('guest-verification-token')
    const now = new Date()
    databaseModule.db
      .insert(schemaModule.guestRsvpVerification)
      .values({
        id: 'guest-challenge',
        eventId: 'guest-verification',
        name: 'Casey Guest',
        email: 'casey@example.org',
        tokenHash,
        expiresAt: new Date(Date.now() + 60_000),
        createdAt: now,
      })
      .run()

    const result = service.confirmGuestRsvp({
      eventId: 'guest-verification',
      tokenHash,
      cancellationTokenHash: hashRsvpToken('guest-cancel-token'),
    })
    expect(result.rsvp.email).toBe('casey@example.org')
    expect(() =>
      service.confirmGuestRsvp({
        eventId: 'guest-verification',
        tokenHash,
        cancellationTokenHash: hashRsvpToken('another-cancel-token'),
      })
    ).toThrow('invalid or expired')
  })

  it('does not allow cancellation using a different guest token', () => {
    addEvent('cancel-authorization', null)
    const created = service.createConfirmedRsvp({
      eventId: 'cancel-authorization',
      userId: null,
      name: 'Morgan Guest',
      email: 'morgan@example.org',
      cancellationTokenHash: hashRsvpToken('valid-token'),
    })

    expect(() =>
      service.cancelRsvp({
        eventId: 'cancel-authorization',
        rsvpId: created.rsvp.id,
        token: 'not-the-token',
      })
    ).toThrow('not authorized')
  })

  it('associates authenticated reservations with the session user and permits owner cancellation', () => {
    addEvent('account-rsvp', null)
    const now = new Date()
    databaseModule.db
      .insert(schemaModule.user)
      .values({
        id: 'rsvp-user',
        name: 'Signed In User',
        email: 'signed-in@example.org',
        emailVerified: true,
        role: 'user',
        createdAt: now,
        updatedAt: now,
      })
      .run()
    const created = service.createConfirmedRsvp({
      eventId: 'account-rsvp',
      userId: 'rsvp-user',
      name: 'Signed In User',
      email: 'signed-in@example.org',
      cancellationTokenHash: hashRsvpToken('account-cancel-token'),
    })
    expect(created.rsvp.userId).toBe('rsvp-user')

    expect(() =>
      service.cancelRsvp({
        eventId: 'account-rsvp',
        rsvpId: created.rsvp.id,
        userId: 'another-user',
      })
    ).toThrow('not authorized')
    expect(
      service.cancelRsvp({
        eventId: 'account-rsvp',
        rsvpId: created.rsvp.id,
        userId: 'rsvp-user',
      }).status
    ).toBe('cancelled')
  })
})
