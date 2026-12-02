import { z } from 'zod'
import { and, eq } from 'drizzle-orm'
import { db } from '../../../utils/db'
import { eventRsvps, guestRsvpVerification } from '../../../db/schema'
import {
  assertSameOrigin,
  createRsvpToken,
  enforceRsvpRateLimit,
  hashRsvpToken,
} from '../../../utils/rsvp'
import { normalizeRsvpEmail } from '../../../utils/rsvp-policy'
import { rsvpActionUrl, sendRsvpEmail } from '../../../utils/rsvp-email'
import {
  createConfirmedRsvp,
  getConfirmedRsvpCount,
  getNativeRegistrationEvent,
} from '../../../utils/rsvp-service'

const rsvpRequestSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  email: z.string().trim().email().max(254).optional(),
})

export default defineEventHandler(async (event) => {
  assertSameOrigin(event)
  const eventId = getRouterParam(event, 'id')
  if (!eventId) throw createError({ statusCode: 400, statusMessage: 'Event ID is required' })

  const parsed = rsvpRequestSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Invalid RSVP',
    })
  }

  const currentUser = event.context.user
  let name: string
  let email: string
  if (currentUser) {
    if (!currentUser.emailVerified) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Verify your account email before registering',
      })
    }
    name = currentUser.name
    email = normalizeRsvpEmail(currentUser.email)
  } else {
    if (!parsed.data.name || !parsed.data.email) {
      throw createError({ statusCode: 400, statusMessage: 'Name and email are required' })
    }
    name = parsed.data.name
    email = normalizeRsvpEmail(parsed.data.email)
  }

  const eventRecord = getNativeRegistrationEvent(eventId)
  const confirmedCount = getConfirmedRsvpCount(eventId)
  if (eventRecord.capacity !== null && confirmedCount >= eventRecord.capacity) {
    throw createError({ statusCode: 409, statusMessage: 'This event is full' })
  }
  enforceRsvpRateLimit(event, email)

  if (!currentUser) {
    const alreadyConfirmed = db
      .select({ id: eventRsvps.id })
      .from(eventRsvps)
      .where(
        and(
          eq(eventRsvps.eventId, eventId),
          eq(eventRsvps.email, email),
          eq(eventRsvps.status, 'confirmed')
        )
      )
      .get()

    if (alreadyConfirmed) {
      setResponseStatus(event, 202)
      return {
        status: 'verification_required',
        message:
          'If you already have an active RSVP with this address, it remains in place. Otherwise, check your email for a verification link.',
      }
    }

    const token = createRsvpToken()
    const now = new Date()
    const expiresAt = new Date(now.getTime() + 15 * 60 * 1000)
    db.insert(guestRsvpVerification)
      .values({ eventId, name, email, tokenHash: hashRsvpToken(token), expiresAt, createdAt: now })
      .onConflictDoUpdate({
        target: [guestRsvpVerification.eventId, guestRsvpVerification.email],
        set: { name, tokenHash: hashRsvpToken(token), expiresAt, createdAt: now },
      })
      .run()

    const verifyUrl = rsvpActionUrl(
      `/events/rsvp/verify?eventId=${encodeURIComponent(eventId)}&token=${encodeURIComponent(token)}`
    )
    try {
      await sendRsvpEmail({
        to: email,
        subject: `Verify your RSVP for ${eventRecord.title}`,
        heading: 'Confirm your email to finish registering',
        paragraphs: [
          `We received an RSVP request for ${eventRecord.title}.`,
          'This verification link expires in 15 minutes. Your place is not reserved until you verify your email.',
        ],
        action: { label: 'Verify email and RSVP', url: verifyUrl },
      })
    } catch {
      db.delete(guestRsvpVerification)
        .where(eq(guestRsvpVerification.tokenHash, hashRsvpToken(token)))
        .run()
      throw createError({
        statusCode: 503,
        statusMessage: 'We could not send the verification email. Please try again later.',
      })
    }

    setResponseStatus(event, 202)
    return {
      status: 'verification_required',
      message: 'Check your email to verify your address and complete your RSVP.',
    }
  }

  const cancellationToken = createRsvpToken()
  const created = createConfirmedRsvp({
    eventId,
    userId: currentUser.id,
    name,
    email,
    cancellationTokenHash: hashRsvpToken(cancellationToken),
  })
  let emailSent = true
  try {
    await sendRsvpEmail({
      to: email,
      subject: `Your RSVP is confirmed: ${created.event.title}`,
      heading: 'Your place is confirmed',
      paragraphs: [
        `You are registered for ${created.event.title}.`,
        `${created.event.date.toLocaleString()} · ${created.event.location}`,
      ],
      action: {
        label: 'Cancel reservation',
        url: rsvpActionUrl(
          `/events/rsvp/cancel?eventId=${encodeURIComponent(eventId)}&rsvpId=${encodeURIComponent(created.rsvp.id)}&token=${encodeURIComponent(cancellationToken)}`
        ),
      },
    })
  } catch {
    emailSent = false
  }

  return {
    status: 'confirmed',
    emailSent,
    confirmedCount: created.confirmedCount,
    cancellationUrl: emailSent
      ? undefined
      : `/events/rsvp/cancel?eventId=${encodeURIComponent(eventId)}&rsvpId=${encodeURIComponent(created.rsvp.id)}&token=${encodeURIComponent(cancellationToken)}`,
  }
})
