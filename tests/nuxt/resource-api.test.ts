// @vitest-environment node
import fs from 'node:fs'
import path from 'node:path'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as schema from '../../server/db/schema'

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

describe('GET /api/resource', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.resetModules()
  })

  it('populates resources from services, location, and specialty even when resources table is absent', async () => {
    const { sqlite, db } = createInMemoryServicesDb()

    db.insert(schema.services)
      .values([
        {
          id: 'svc-1',
          name: 'Tony Hunt',
          phoneNumber: '4698094584',
          URL: 'https://tonyhunt.example.com',
          description: 'Counseling for anxiety and trauma.',
          license_credentials: 'LPC, MA',
          insuranceAccepted: true,
          lowCost: false,
          virtual: true,
        },
        {
          id: 'svc-2',
          name: 'Reinesha Jarman',
          phoneNumber: '4698741540',
          URL: null,
          description: 'In-person therapy in Dallas.',
          license_credentials: 'LCSW',
          insuranceAccepted: false,
          lowCost: true,
          virtual: false,
        },
      ])
      .run()

    db.insert(schema.location)
      .values([
        { id: 'loc-1', serviceId: 'svc-1', location: 'Online (Dallas-based)' },
        { id: 'loc-2', serviceId: 'svc-2', location: 'Dallas, TX 75208' },
      ])
      .run()

    db.insert(schema.specialty)
      .values([
        { id: 'spec-1', serviceId: 'svc-1', anxiety: true, trauma: true, adult: true },
        { id: 'spec-2', serviceId: 'svc-2', race: true, lgbtq: true, adult: true },
      ])
      .run()

    vi.doMock('~~/server/utils/db', () => ({ db }))
    let currentQuery: Record<string, string> = {}
    vi.stubGlobal('defineEventHandler', (fn: (event: unknown) => unknown) => fn)
    vi.stubGlobal('getQuery', () => currentQuery)

    const { default: handler } = await import('../../server/api/resource/index.get')

    const allRes = (await handler({} as never)) as {
      items: Array<{ name: string; phoneNumber: string | null; zipCode: string | null }>
      total: number
    }
    expect(allRes.total).toBe(2)
    expect(allRes.items.map((i) => i.name).sort()).toEqual(['Reinesha Jarman', 'Tony Hunt'])
    const tony = allRes.items.find((i) => i.name === 'Tony Hunt')!
    expect(tony.phoneNumber).toBe('(469) 809-4584')
    const reinesha = allRes.items.find((i) => i.name === 'Reinesha Jarman')!
    expect(reinesha.zipCode).toBe('75208')

    // Filter by specialty
    currentQuery = { specialty: 'LGBTQ+' }
    const lgbtqRes = (await handler({} as never)) as { items: Array<{ name: string }>; total: number }
    expect(lgbtqRes.total).toBe(1)
    expect(lgbtqRes.items[0]?.name).toBe('Reinesha Jarman')

    // Filter by cost
    currentQuery = { cost: 'accepts insurance' }
    const insRes = (await handler({} as never)) as { items: Array<{ name: string }>; total: number }
    expect(insRes.total).toBe(1)
    expect(insRes.items[0]?.name).toBe('Tony Hunt')

    // Filter by ZIP (local match ranks first; online/no-ZIP stays available)
    currentQuery = { zip: '75208' }
    const zipRes = (await handler({} as never)) as { items: Array<{ name: string }>; total: number }
    expect(zipRes.total).toBe(2)
    expect(zipRes.items[0]?.name).toBe('Reinesha Jarman')

    // Non-matching ZIP excludes local-only service with different ZIP
    currentQuery = { zip: '99999' }
    const nonMatchingZipRes = (await handler({} as never)) as {
      items: Array<{ name: string }>
      total: number
    }
    expect(nonMatchingZipRes.total).toBe(1)
    expect(nonMatchingZipRes.items[0]?.name).toBe('Tony Hunt')

    sqlite.close()
  })
})
