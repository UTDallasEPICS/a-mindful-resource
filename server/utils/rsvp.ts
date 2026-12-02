import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { lt, sql } from 'drizzle-orm'
import type { H3Event } from 'h3'
import { eventRsvpRateLimit } from '../db/schema'
import { db } from './db'

const RATE_WINDOW_SECONDS = 10 * 60

export function createRsvpToken() {
  return randomBytes(32).toString('base64url')
}

export function hashRsvpToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

export function matchesRsvpToken(token: string, expectedHash: string) {
  const actual = Buffer.from(hashRsvpToken(token), 'hex')
  const expected = Buffer.from(expectedHash, 'hex')
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function assertSameOrigin(event: H3Event) {
  const origin = getRequestHeader(event, 'origin')
  const host = getRequestHeader(event, 'host')

  if (!origin || !host) {
    throw createError({ statusCode: 403, statusMessage: 'Request origin could not be verified' })
  }

  try {
    if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
      throw createError({ statusCode: 403, statusMessage: 'Cross-origin request rejected' })
    }
  } catch (error) {
    if (isError(error) && 'statusCode' in error) throw error
    throw createError({ statusCode: 403, statusMessage: 'Request origin could not be verified' })
  }
}

export function enforceRsvpRateLimit(event: H3Event, email: string) {
  const ipAddress = event.node.req.socket.remoteAddress ?? 'unknown'
  const dimensions = [
    { key: `ip:${ipAddress}`, limit: 10 },
    { key: `email:${email}`, limit: 3 },
  ]
  const nowSeconds = Math.floor(Date.now() / 1000)
  const windowStart = nowSeconds - RATE_WINDOW_SECONDS
  db.delete(eventRsvpRateLimit)
    .where(lt(eventRsvpRateLimit.windowStartedAt, new Date((nowSeconds - 24 * 60 * 60) * 1000)))
    .run()

  for (const dimension of dimensions) {
    const keyHash = hashRsvpToken(dimension.key)
    const result = db
      .insert(eventRsvpRateLimit)
      .values({ keyHash, windowStartedAt: new Date(nowSeconds * 1000), attempts: 1 })
      .onConflictDoUpdate({
        target: eventRsvpRateLimit.keyHash,
        set: {
          windowStartedAt: sql`CASE WHEN ${eventRsvpRateLimit.windowStartedAt} < ${windowStart} THEN ${nowSeconds} ELSE ${eventRsvpRateLimit.windowStartedAt} END`,
          attempts: sql`CASE WHEN ${eventRsvpRateLimit.windowStartedAt} < ${windowStart} THEN 1 ELSE ${eventRsvpRateLimit.attempts} + 1 END`,
        },
      })
      .returning({ attempts: eventRsvpRateLimit.attempts })
      .get()

    if (result && result.attempts > dimension.limit) {
      throw createError({ statusCode: 429, statusMessage: 'Too many registration attempts' })
    }
  }
}
