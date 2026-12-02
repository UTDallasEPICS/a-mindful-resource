import { and, count, eq } from 'drizzle-orm'
import { db } from './db'
import { eventRsvps, events, guestRsvpVerification } from '../db/schema'
import { matchesRsvpToken } from './rsvp'
import { hasRsvpCapacity } from './rsvp-policy'

export function getNativeRegistrationEvent(eventId: string) {
  const record = db.select().from(events).where(eq(events.id, eventId)).get()

  if (!record || record.status !== 'Published') {
    throw createError({ statusCode: 404, statusMessage: 'Event not found' })
  }
  if (record.registrationType !== 'native') {
    throw createError({
      statusCode: 409,
      statusMessage: 'This event does not use native registration',
    })
  }
  if (record.date.getTime() <= Date.now()) {
    throw createError({ statusCode: 409, statusMessage: 'Registration is closed for this event' })
  }

  return record
}

export function getConfirmedRsvpCount(eventId: string) {
  return (
    db
      .select({ total: count() })
      .from(eventRsvps)
      .where(and(eq(eventRsvps.eventId, eventId), eq(eventRsvps.status, 'confirmed')))
      .get()?.total ?? 0
  )
}

export function createConfirmedRsvp(input: {
  eventId: string
  userId: string | null
  name: string
  email: string
  cancellationTokenHash: string
}) {
  return db.transaction((tx) => {
    const record = tx.select().from(events).where(eq(events.id, input.eventId)).get()

    if (!record || record.status !== 'Published') {
      throw createError({ statusCode: 404, statusMessage: 'Event not found' })
    }
    if (record.registrationType !== 'native') {
      throw createError({
        statusCode: 409,
        statusMessage: 'This event does not use native registration',
      })
    }
    if (record.date.getTime() <= Date.now()) {
      throw createError({ statusCode: 409, statusMessage: 'Registration is closed for this event' })
    }

    const duplicate = tx
      .select({ id: eventRsvps.id })
      .from(eventRsvps)
      .where(
        and(
          eq(eventRsvps.eventId, input.eventId),
          eq(eventRsvps.email, input.email),
          eq(eventRsvps.status, 'confirmed')
        )
      )
      .get()
    if (duplicate) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An active RSVP already exists for this email',
      })
    }

    const confirmedCount =
      tx
        .select({ total: count() })
        .from(eventRsvps)
        .where(and(eq(eventRsvps.eventId, input.eventId), eq(eventRsvps.status, 'confirmed')))
        .get()?.total ?? 0

    if (!hasRsvpCapacity(record.capacity, confirmedCount)) {
      throw createError({ statusCode: 409, statusMessage: 'This event is full' })
    }

    const created = tx
      .insert(eventRsvps)
      .values({ ...input, status: 'confirmed' })
      .onConflictDoNothing()
      .returning()
      .get()

    if (!created) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An active RSVP already exists for this email',
      })
    }

    return { rsvp: created, event: record, confirmedCount: confirmedCount + 1 }
  })
}

export function confirmGuestRsvp(input: {
  eventId: string
  tokenHash: string
  cancellationTokenHash: string
}) {
  return db.transaction((tx) => {
    const challenge = tx
      .select()
      .from(guestRsvpVerification)
      .where(
        and(
          eq(guestRsvpVerification.eventId, input.eventId),
          eq(guestRsvpVerification.tokenHash, input.tokenHash)
        )
      )
      .get()

    if (!challenge || challenge.expiresAt.getTime() <= Date.now()) {
      throw createError({
        statusCode: 400,
        statusMessage: 'This verification link is invalid or expired',
      })
    }

    const record = tx.select().from(events).where(eq(events.id, input.eventId)).get()
    if (!record || record.status !== 'Published') {
      throw createError({ statusCode: 404, statusMessage: 'Event not found' })
    }
    if (record.registrationType !== 'native') {
      throw createError({
        statusCode: 409,
        statusMessage: 'This event does not use native registration',
      })
    }
    if (record.date.getTime() <= Date.now()) {
      throw createError({ statusCode: 409, statusMessage: 'Registration is closed for this event' })
    }

    const duplicate = tx
      .select({ id: eventRsvps.id })
      .from(eventRsvps)
      .where(
        and(
          eq(eventRsvps.eventId, input.eventId),
          eq(eventRsvps.email, challenge.email),
          eq(eventRsvps.status, 'confirmed')
        )
      )
      .get()
    if (duplicate) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An active RSVP already exists for this email',
      })
    }

    const confirmedCount =
      tx
        .select({ total: count() })
        .from(eventRsvps)
        .where(and(eq(eventRsvps.eventId, input.eventId), eq(eventRsvps.status, 'confirmed')))
        .get()?.total ?? 0
    if (!hasRsvpCapacity(record.capacity, confirmedCount)) {
      throw createError({ statusCode: 409, statusMessage: 'This event is full' })
    }

    const created = tx
      .insert(eventRsvps)
      .values({
        eventId: input.eventId,
        userId: null,
        name: challenge.name,
        email: challenge.email,
        status: 'confirmed',
        cancellationTokenHash: input.cancellationTokenHash,
      })
      .onConflictDoNothing()
      .returning()
      .get()
    if (!created) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An active RSVP already exists for this email',
      })
    }

    tx.delete(guestRsvpVerification).where(eq(guestRsvpVerification.id, challenge.id)).run()
    return { rsvp: created, event: record, confirmedCount: confirmedCount + 1 }
  })
}

export function cancelRsvp(input: {
  eventId: string
  rsvpId: string
  userId?: string
  token?: string
}) {
  return db.transaction((tx) => {
    const record = tx
      .select()
      .from(eventRsvps)
      .where(and(eq(eventRsvps.id, input.rsvpId), eq(eventRsvps.eventId, input.eventId)))
      .get()

    if (!record) throw createError({ statusCode: 404, statusMessage: 'Reservation not found' })
    if (record.status === 'cancelled') {
      throw createError({ statusCode: 409, statusMessage: 'This reservation is already cancelled' })
    }

    const ownsReservation = Boolean(input.userId && record.userId === input.userId)
    const hasValidToken = Boolean(
      input.token &&
      record.cancellationTokenHash &&
      matchesRsvpToken(input.token, record.cancellationTokenHash)
    )

    if (!ownsReservation && !hasValidToken) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Reservation cancellation is not authorized',
      })
    }

    const cancelled = tx
      .update(eventRsvps)
      .set({ status: 'cancelled', cancellationTokenHash: null, updatedAt: new Date() })
      .where(eq(eventRsvps.id, record.id))
      .returning()
      .get()

    return cancelled!
  })
}

export function adminCancelRsvp(eventId: string, rsvpId: string) {
  return db.transaction((tx) => {
    const record = tx
      .select()
      .from(eventRsvps)
      .where(and(eq(eventRsvps.id, rsvpId), eq(eventRsvps.eventId, eventId)))
      .get()

    if (!record) throw createError({ statusCode: 404, statusMessage: 'Reservation not found' })
    if (record.status === 'cancelled') return record

    const cancelled = tx
      .update(eventRsvps)
      .set({ status: 'cancelled', cancellationTokenHash: null, updatedAt: new Date() })
      .where(eq(eventRsvps.id, rsvpId))
      .returning()
      .get()
    return cancelled!
  })
}
