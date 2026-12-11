// @vitest-environment node
import fs from 'node:fs'
import path from 'node:path'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { eq } from 'drizzle-orm'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as schema from '../../server/db/schema'
import {
  buildMigratedResources,
  cleanPhone10,
  inferInsuranceAccepted,
  seedServicesRecords,
} from '../../server/db/migrate-resources'
import { initialServices } from '../../server/db/services-seed-data'
import {
  buildVerificationEmailHtml,
  DEFAULT_NOREPLY_EMAIL,
  getVerificationFromAddress,
} from '../../server/utils/email'

function createInMemoryServicesDb() {
  const sqlite = new Database(':memory:')
  sqlite.pragma('foreign_keys = ON')
  const migrationSql = fs.readFileSync(
    path.join(process.cwd(), 'drizzle', '0006_services_and_resources.sql'),
    'utf8'
  )
  sqlite.exec(migrationSql)
  const db = drizzle(sqlite, { schema })
  return { sqlite, db }
}

describe('services, location, and specialty schema & migration', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('enforces 10-digit phone check constraint and cascade delete on child tables', () => {
    const { sqlite, db } = createInMemoryServicesDb()

    const validId = 'svc-valid-1'
    db.insert(schema.services)
      .values({
        id: validId,
        name: 'Test Clinic',
        phoneNumber: '2145550199',
        description: 'Culturally responsive clinic',
        operatingHours: 'Mon-Fri 9am-5pm',
        license_credentials: 'Clinic',
        availability: 'yes',
        insuranceAccepted: true,
        lowCost: true,
        virtual: false,
      })
      .run()

    db.insert(schema.location)
      .values({
        id: 'loc-1',
        serviceId: validId,
        location: 'Dallas, TX 75208',
      })
      .run()

    db.insert(schema.specialty)
      .values({
        id: 'spec-1',
        serviceId: validId,
        race: true,
        anxiety: true,
        trauma: true,
      })
      .run()

    // Nullable phone is allowed for online-only directories
    db.insert(schema.services)
      .values({
        id: 'svc-null-phone',
        name: 'Online Directory',
        phoneNumber: null,
        description: 'Web-only directory',
      })
      .run()

    // Invalid non-10-digit phone violates CHECK constraint
    expect(() =>
      db
        .insert(schema.services)
        .values({
          id: 'svc-bad-phone',
          name: 'Bad Phone Clinic',
          phoneNumber: '988',
          description: 'Invalid short phone in phoneNumber column',
        })
        .run()
    ).toThrow()

    // Cascade delete removes location and specialty rows
    db.delete(schema.services).where(eq(schema.services.id, validId)).run()
    expect(
      db.select().from(schema.location).where(eq(schema.location.serviceId, validId)).all()
    ).toHaveLength(0)
    expect(
      db.select().from(schema.specialty).where(eq(schema.specialty.serviceId, validId)).all()
    ).toHaveLength(0)

    sqlite.close()
  })

  it('normalizes 10-digit phone numbers and ignores short codes', () => {
    expect(cleanPhone10('(469) 809-4584')).toBe('4698094584')
    expect(cleanPhone10('1-800-662-4357')).toBe('8006624357')
    expect(cleanPhone10('988')).toBeNull()
    expect(cleanPhone10('741741')).toBeNull()
    expect(cleanPhone10(undefined)).toBeNull()
  })

  it('accurately detects insurance acceptance without false positives on negations', () => {
    expect(inferInsuranceAccepted('Sliding scale — accepts Medicaid and most insurance')).toBe(true)
    expect(inferInsuranceAccepted('Insurance: BCBS, Cigna, United, Aetna')).toBe(true)
    expect(inferInsuranceAccepted('Does not bill insurance. Sliding scale available.')).toBe(false)
    expect(inferInsuranceAccepted('Up to 8 free therapy sessions — no insurance needed')).toBe(false)
  })

  it('seeds all initialServices idempotently into services, location, and specialty without legacy folder', async () => {
    const fallbackRecords = await buildMigratedResources(path.join(process.cwd(), 'non-existent-dir'))
    expect(fallbackRecords).toHaveLength(initialServices.length)
    expect(initialServices.length).toBeGreaterThan(200)

    const { sqlite, db } = createInMemoryServicesDb()

    const first = seedServicesRecords(sqlite, db, initialServices)
    expect(first.insertedServices).toBe(initialServices.length)
    expect(first.insertedSpecialties).toBe(initialServices.length)
    expect(first.insertedLocations).toBeGreaterThanOrEqual(initialServices.length)
    expect(first.skippedExisting).toBe(0)

    const second = seedServicesRecords(sqlite, db, initialServices)
    expect(second.insertedServices).toBe(0)
    expect(second.skippedExisting).toBe(initialServices.length)

    sqlite.close()
  })

  const hasLegacyClientCode = fs.existsSync(
    path.join(process.cwd(), 'a-mindful-resource-inc', 'a-mindful-resource-inc', 'src', 'routes', 'providers.tsx')
  )

  it.skipIf(!hasLegacyClientCode)(
    'parses and inserts migrated mental health clinics and resources into the new schema',
    async () => {
      // Avoid live network dependency during baseline Vitest runs
      vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline test mode'))

      const records = await buildMigratedResources()
      expect(records.length).toBeGreaterThan(200)

      const byName = new Map(records.map((r) => [r.name, r]))
      expect(byName.has('Dallas Behavioral Healthcare Hospital')).toBe(true)
      expect(byName.has('Metrocare Services')).toBe(true)
      expect(byName.has('Momentous Institute')).toBe(true)
      expect(byName.has('Parkland Behavioral Health')).toBe(true)

      const metrocare = byName.get('Metrocare Services')!
      expect(metrocare.phoneNumber).toBe('2147431200')
      expect(metrocare.lowCost).toBe(true)
      expect(metrocare.insuranceAccepted).toBe(true)

      const momentous = byName.get('Momentous Institute')!
      expect(momentous.insuranceAccepted).toBe(false)
      expect(momentous.specialty.race).toBe(true)

    const { sqlite, db } = createInMemoryServicesDb()

    sqlite.transaction(() => {
      for (const rec of records) {
        const serviceId = crypto.randomUUID()
        db.insert(schema.services)
          .values({
            id: serviceId,
            name: rec.name,
            phoneNumber: rec.phoneNumber,
            URL: rec.URL,
            email: rec.email,
            description: rec.description,
            operatingHours: rec.operatingHours,
            license_credentials: rec.license_credentials,
            availability: rec.availability,
            insuranceAccepted: rec.insuranceAccepted,
            lowCost: rec.lowCost,
            virtual: rec.virtual,
          })
          .run()

        for (const loc of rec.locations) {
          db.insert(schema.location)
            .values({
              id: crypto.randomUUID(),
              serviceId,
              location: loc,
            })
            .run()
        }

        db.insert(schema.specialty)
          .values({
            id: crypto.randomUUID(),
            serviceId,
            ...rec.specialty,
          })
          .run()
      }
    })()

    const totalServices = db.select().from(schema.services).all()
    const totalLocations = db.select().from(schema.location).all()
    const totalSpecialties = db.select().from(schema.specialty).all()

      expect(totalServices).toHaveLength(records.length)
      expect(totalLocations.length).toBeGreaterThanOrEqual(records.length)
      expect(totalSpecialties).toHaveLength(records.length)

      sqlite.close()
    }
  )
})

describe('email verification sender configuration', () => {
  it('defaults to the verified noreply.amindfulresource.org sender', () => {
    expect(DEFAULT_NOREPLY_EMAIL).toBe('noreply@noreply.amindfulresource.org')
    expect(getVerificationFromAddress()).toBe(
      '"A Mindful Resource" <noreply@noreply.amindfulresource.org>'
    )
    expect(getVerificationFromAddress('')).toBe(
      '"A Mindful Resource" <noreply@noreply.amindfulresource.org>'
    )
    expect(getVerificationFromAddress('noreply@noreply.amindfulresource.org')).toBe(
      '"A Mindful Resource" <noreply@noreply.amindfulresource.org>'
    )
  })

  it('builds verification HTML containing verification link and branding', () => {
    const html = buildVerificationEmailHtml('Mateo', 'https://example.com/verify?token=abc')
    expect(html).toContain('Hello Mateo')
    expect(html).toContain('https://example.com/verify?token=abc')
    expect(html).toContain('A Mindful Resource Inc.')
  })
})
