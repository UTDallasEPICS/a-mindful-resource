import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import Database from 'better-sqlite3'
import { drizzle, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'
import { initialServices } from './services-seed-data'

interface RawProvider {
  name: string
  credentials?: string
  blurb?: string
  tags?: string[]
  location?: string
  phone?: string
  website?: string
  category?: string
  online?: boolean
}

interface RawDirectory {
  name: string
  desc: string
  url: string
}

interface RawResource {
  name: string
  tags: string[]
  description: string
  who?: string
  cost?: string
  phone?: string
  website?: string
  websiteLabel?: string
  goodFit?: string
}

interface SupabaseProviderRow {
  id: string
  full_name: string
  organization: string | null
  title: string | null
  license_type: string | null
  specialties: string[] | null
  service_area: string | null
  accepting_clients: string | null
  sliding_scale: boolean | null
  website: string | null
  bio: string | null
  phone: string | null
}

interface NormalizedRecord {
  name: string
  phoneNumber: string | null
  URL: string | null
  email: string | null
  description: string
  operatingHours: string
  license_credentials: string
  availability: string
  insuranceAccepted: boolean
  lowCost: boolean
  virtual: boolean
  locations: string[]
  specialty: {
    race: boolean
    gender: boolean
    lgbtq: boolean
    youth: boolean
    adult: boolean
    anxiety: boolean
    trauma: boolean
    couplesCounseling: boolean
  }
}

const SUPABASE_URL = 'https://bgfckzzoaoqygzqqtzwf.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnZmNrenpvYW9xeWd6cXF0endmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0NTY3MzEsImV4cCI6MjA5NDAzMjczMX0.cNHENxkx2eG1S3kxrbRpvWGh-2u2uSTEiSDCxhcNxgo'

// Verified snapshot from live Supabase public_providers in case migration runs offline
const SUPABASE_FALLBACK: SupabaseProviderRow[] = [
  {
    id: '2c4ad317-76b1-4186-bb93-3395cf69a203',
    full_name: 'Charles Gee',
    organization: 'Cardinal Collective, PLLC',
    title: 'Founder, Therapist',
    license_type: 'LPC, LPCC, NCC',
    specialties: [
      'Anxiety',
      'Stress',
      'Depression',
      'Trauma',
      'Family conflict',
      'Relational challenges',
      'Career transitions',
      'Coping skills',
      'Racial identity development',
      "Men's mental health",
      'Queer-affirming therapy',
    ],
    service_area: 'Online',
    accepting_clients: 'Yes — open caseload',
    sliding_scale: true,
    website: 'https://cardinalcollective.org/',
    bio: 'Dual-licensed therapist offering trauma-informed, identity-affirming care for men and queer clients navigating anxiety, life transitions, and family dynamics and relationships.',
    phone: '4692371291',
  },
  {
    id: 'bff50876-07ad-472c-a969-c9c7770c544b',
    full_name: 'Keith Clark',
    organization: 'Revivify Massage Therapy',
    title: 'Licensed Massage Therapist',
    license_type: 'LMT 111749',
    specialties: [
      'Swedish Massage',
      'Deep Tissue Massage',
      'Stretching/ROM',
      'Trigger Pointe Massage Therapy',
      'Myofascial release',
      'Lymphatic drainage',
    ],
    service_area: 'Dallas Metroplex',
    accepting_clients: 'Yes — open caseload',
    sliding_scale: false,
    website: 'https://revivify.booksy.com',
    bio: 'My name is Keith Clark, founder of Revivify Massage Therapy in Dallas, TX and Keith Clark Collection, an aromatherapy wellness brand specializing in skincare, bodycare and home fragrances.',
    phone: '214-315-2959',
  },
  {
    id: '2e2f9cf5-19b5-4c84-8bfb-80a435d63e33',
    full_name: 'Portia L. Hopkins',
    organization: 'Portia On Purpose,LLC',
    title: 'Owner, Lead Therapist',
    license_type: 'LCSW-S',
    specialties: ['Trauma', 'Borderline Personality Disorder', 'adult ADHD/ASD', 'anxiety'],
    service_area: 'Online all of Texas',
    accepting_clients: 'Limited availability',
    sliding_scale: false,
    website: 'https://www.portiaonpurpose.com',
    bio: 'I am the therapist I wish I had, relatable, real, skilled, nonjudgemental and tuned in. I have 25 years of experience as a social worker and 8 years as a psychotherapist.',
    phone: '(469)340-3151',
  },
  {
    id: '4959e9aa-ee93-4d99-b198-5a99eca00568',
    full_name: 'Momentous Institute',
    organization: 'Momentous Institute',
    title: 'Children 0-15 and families',
    license_type: 'Organization',
    specialties: [
      'Child & Youth Mental Health',
      'Family Therapy',
      'Play Therapy',
      'Group Therapy',
      'Psychiatry (current clients)',
      'Parent Education',
      'Sliding Scale',
      'Spanish',
    ],
    service_area: 'Dallas, TX and all of DFW (no ZIP restrictions) · In-person and telehealth (online)',
    accepting_clients: 'Wait times vary; call to inquire',
    sliding_scale: true,
    website: 'https://momentousinstitute.org/',
    bio: 'Momentous Institute offers trauma-informed, culturally responsive mental health care for children ages 0 to 15 and their families across DFW.',
    phone: '214-916-4000',
  },
]

function extractArray<T>(content: string, startMarker: string, endMarker?: string): T[] {
  const startIdx = content.indexOf(startMarker)
  if (startIdx === -1) {
    throw new Error(`Could not find marker: ${startMarker}`)
  }
  const bracketIdx = content.indexOf('[', startIdx)
  const endIdx = endMarker ? content.indexOf(endMarker, bracketIdx) : content.lastIndexOf('];')
  if (endIdx === -1) {
    throw new Error(`Could not find end marker for: ${startMarker}`)
  }
  const arrayStr = content.slice(bracketIdx, endIdx + 1)
  return vm.runInNewContext(`(${arrayStr})`) as T[]
}

export function cleanPhone10(raw?: string | null): string | null {
  if (!raw) return null
  const digits = String(raw).replace(/\D/g, '')
  if (digits.length === 10) return digits
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1)
  return null
}

function normalizeKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function inferSpecialty(textBlob: string) {
  const t = textBlob.toLowerCase()
  return {
    race: /\b(black|brown|bipoc|latinx|latino|hispanic|african american|asian|api|south asian|native|indigenous|immigrant|refugee|cultural|culturally|race|racial|ethnicity|people of color|poc|melanin)\b/.test(
      t
    ),
    gender: /\b(black men|men's|mens|black women|women|mother|maternal|birthing|doula|brother|sister|femme)\b/.test(
      t
    ),
    lgbtq: /\b(lgbtq|lgbtqia|queer|trans|transgender)\b/.test(t),
    youth: /\b(youth|teen|adolescent|child|children|kid|student|school|pediatric|0[- ]to[- ]15|0 to 15|young)\b/.test(
      t
    ),
    adult:
      /\b(adult|adults|veteran|workplace|employee|men|women|parent|elderly|re-entry|reentry)\b/.test(t) ||
      !/\b(only children|teens only)\b/.test(t),
    anxiety: /\b(anxiety|anxious|depression|depressed|stress|mood|bipolar|panic|overthinking|insomnia|adhd)\b/.test(
      t
    ),
    trauma: /\b(trauma|ptsd|emdr|somatic|abuse|violence|sexual assault|crisis|suicide|grief|survivor)\b/.test(
      t
    ),
    couplesCounseling: /\b(couple|couples|marriage|marital|family|families|relational|relationship|co-parenting)\b/.test(
      t
    ),
  }
}

export function inferInsuranceAccepted(textBlob: string): boolean {
  const t = textBlob.toLowerCase()
  if (/\b(does not bill insurance|insurance is not billed|no insurance needed|without insurance)\b/.test(t)) {
    return false
  }
  return /\b(accepts?(?:\s+most)?\s+insurance|insurance[- ](?:accepting|accepted|friendly)|take your insurance|insurance:\s*[a-z]|medicaid|medicare|bcbs|cigna|united|aetna)\b/.test(
    t
  )
}

function inferAvailability(accepting?: string | null): string {
  if (!accepting) return 'yes'
  const a = accepting.toLowerCase()
  if (a.includes('waitlist') || a.includes('wait times')) return 'waitlist only'
  if (a.includes('limited')) return 'limited avail'
  if (a.includes('no') && !a.includes('no zip')) return 'not at this time'
  return 'yes'
}

function inferOperatingHours(textBlob: string): string {
  const t = textBlob.toLowerCase()
  if (/\b24\/7\b/.test(t)) return '24/7'
  return 'Call for hours'
}

function splitLocations(rawLocation?: string | null, isOnline?: boolean): string[] {
  if (!rawLocation || !rawLocation.trim()) {
    return [isOnline ? 'Online' : 'Dallas, TX']
  }
  return [rawLocation.trim()]
}

async function fetchSupabaseProviders(): Promise<SupabaseProviderRow[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/public_providers?select=*`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) {
      console.warn(`[migrate] Supabase returned ${res.status}; using snapshot fallback.`)
      return SUPABASE_FALLBACK
    }
    const rows = (await res.json()) as SupabaseProviderRow[]
    return Array.isArray(rows) && rows.length > 0 ? rows : SUPABASE_FALLBACK
  } catch (err) {
    console.warn(
      `[migrate] Could not reach Supabase (${err instanceof Error ? err.message : err}); using snapshot fallback.`
    )
    return SUPABASE_FALLBACK
  }
}

function mergeRecords(existing: NormalizedRecord, incoming: NormalizedRecord): NormalizedRecord {
  return {
    name: existing.name,
    phoneNumber: existing.phoneNumber ?? incoming.phoneNumber,
    URL: existing.URL ?? incoming.URL,
    email: existing.email ?? incoming.email,
    description:
      incoming.description.length > existing.description.length
        ? incoming.description
        : existing.description,
    operatingHours:
      existing.operatingHours !== 'Call for hours'
        ? existing.operatingHours
        : incoming.operatingHours,
    license_credentials:
      existing.license_credentials !== 'Organization'
        ? existing.license_credentials
        : incoming.license_credentials,
    availability:
      existing.availability !== 'yes' ? existing.availability : incoming.availability,
    insuranceAccepted: existing.insuranceAccepted || incoming.insuranceAccepted,
    lowCost: existing.lowCost || incoming.lowCost,
    virtual: existing.virtual || incoming.virtual,
    locations: Array.from(new Set([...existing.locations, ...incoming.locations])),
    specialty: {
      race: existing.specialty.race || incoming.specialty.race,
      gender: existing.specialty.gender || incoming.specialty.gender,
      lgbtq: existing.specialty.lgbtq || incoming.specialty.lgbtq,
      youth: existing.specialty.youth || incoming.specialty.youth,
      adult: existing.specialty.adult || incoming.specialty.adult,
      anxiety: existing.specialty.anxiety || incoming.specialty.anxiety,
      trauma: existing.specialty.trauma || incoming.specialty.trauma,
      couplesCounseling:
        existing.specialty.couplesCounseling || incoming.specialty.couplesCounseling,
    },
  }
}

export async function buildMigratedResources(rootDir = process.cwd()): Promise<NormalizedRecord[]> {
  const clientRoot = path.join(rootDir, 'a-mindful-resource-inc', 'a-mindful-resource-inc')
  const providersPath = path.join(clientRoot, 'src', 'routes', 'providers.tsx')
  const directoryPath = path.join(clientRoot, 'src', 'lib', 'resource-directory.ts')

  if (!fs.existsSync(providersPath) || !fs.existsSync(directoryPath)) {
    return initialServices
  }

  const providersContent = fs.readFileSync(providersPath, 'utf8')
  const directoryContent = fs.readFileSync(directoryPath, 'utf8')

  const rawProviders = extractArray<RawProvider>(
    providersContent,
    'const providers: Provider[] = [',
    '];\n\nconst directories = ['
  )
  const rawDirectories = extractArray<RawDirectory>(
    providersContent,
    'const directories = [',
    '];\n\nconst categories = ['
  )
  const rawResources = extractArray<RawResource>(
    directoryContent,
    'export const resources: Resource[] = ['
  )
  const supabaseProviders = await fetchSupabaseProviders()

  const merged = new Map<string, NormalizedRecord>()

  const upsert = (rec: NormalizedRecord) => {
    const key = normalizeKey(rec.name)
    const prev = merged.get(key)
    merged.set(key, prev ? mergeRecords(prev, rec) : rec)
  }

  // 1. Migrate curated providers & clinics from providers.tsx
  for (const p of rawProviders) {
    const blob = [p.name, p.credentials, p.blurb, p.category, ...(p.tags ?? []), p.location].join(
      ' '
    )
    const phone10 = cleanPhone10(p.phone)
    let desc = p.blurb?.trim() || 'Mental health provider in the A Mindful Resource directory.'
    if (p.phone && !phone10 && !desc.includes(p.phone)) {
      desc = `${desc} (Contact: ${p.phone})`
    }
    const isVirtual = Boolean(p.online || /online|telehealth|virtual/i.test(blob))

    upsert({
      name: p.name.trim(),
      phoneNumber: phone10,
      URL: p.website?.trim() || null,
      email: null,
      description: desc,
      operatingHours: inferOperatingHours(blob),
      license_credentials: p.credentials?.trim() || p.category || 'Provider',
      availability: 'yes',
      insuranceAccepted: inferInsuranceAccepted(blob),
      lowCost: /sliding scale|low[- ]cost|free/i.test(blob),
      virtual: isVirtual,
      locations: splitLocations(p.location, isVirtual),
      specialty: inferSpecialty(blob),
    })
  }

  // 2. Migrate mental health & clinic resources from resource-directory.ts
  for (const r of rawResources) {
    const blob = [r.name, r.description, r.who, r.cost, r.goodFit, ...(r.tags ?? [])].join(' ')
    const phone10 = cleanPhone10(r.phone)
    let desc = r.description.trim()
    if (r.goodFit && !desc.includes(r.goodFit)) {
      desc = `${desc} Good fit: ${r.goodFit}`
    }
    if (r.phone && !phone10 && !desc.includes(r.phone)) {
      desc = `${desc} (Contact: ${r.phone})`
    }

    const isVirtual = /online|telehealth|virtual|app|text|hotline|helpline|lifeline|directory/i.test(
      blob
    )
    const locMatch = r.description.match(/\b(Dallas|Oak Cliff|Fort Worth|DFW|West Dallas|South Dallas|North Texas|Texas)\b/i)
    const inferredLocation = locMatch ? `${locMatch[1]}, TX` : isVirtual ? 'Online' : 'Dallas, TX'

    upsert({
      name: r.name.trim(),
      phoneNumber: phone10,
      URL: r.website?.trim() || null,
      email: null,
      description: desc,
      operatingHours: inferOperatingHours(blob),
      license_credentials: r.tags.includes('Crisis Support')
        ? 'Crisis Support'
        : r.tags.includes('Therapy & Counseling')
          ? 'Therapy & Counseling'
          : 'Community Resource',
      availability: 'yes',
      insuranceAccepted: inferInsuranceAccepted(blob),
      lowCost: /free|gratis|sliding|low[- ]cost|voucher|scholarship|\$30/i.test(r.cost ?? blob),
      virtual: isVirtual,
      locations: [inferredLocation],
      specialty: inferSpecialty(blob),
    })
  }

  // 3. Migrate online directories from providers.tsx
  for (const d of rawDirectories) {
    const blob = `${d.name} ${d.desc}`
    upsert({
      name: d.name.trim(),
      phoneNumber: null,
      URL: d.url.trim(),
      email: null,
      description: d.desc.trim(),
      operatingHours: '24/7 (Online Directory)',
      license_credentials: 'Online Directory',
      availability: 'yes',
      insuranceAccepted: inferInsuranceAccepted(blob),
      lowCost: /free/i.test(blob),
      virtual: true,
      locations: ['Online'],
      specialty: inferSpecialty(blob),
    })
  }

  // 4. Migrate live Supabase public_providers
  for (const sp of supabaseProviders) {
    const displayName =
      sp.organization && sp.organization !== sp.full_name
        ? `${sp.full_name} (${sp.organization})`
        : sp.full_name
    const blob = [
      displayName,
      sp.title,
      sp.license_type,
      sp.bio,
      sp.service_area,
      ...(sp.specialties ?? []),
    ].join(' ')
    const phone10 = cleanPhone10(sp.phone)
    const isVirtual = /online|telehealth|virtual/i.test(sp.service_area ?? '')

    upsert({
      name: displayName.trim(),
      phoneNumber: phone10,
      URL: sp.website?.trim() || null,
      email: null,
      description: sp.bio?.trim() || 'Listed provider in the A Mindful Resource directory.',
      operatingHours: inferOperatingHours(blob),
      license_credentials:
        [sp.license_type, sp.title].filter(Boolean).join(', ') || 'Organization',
      availability: inferAvailability(sp.accepting_clients),
      insuranceAccepted: inferInsuranceAccepted(blob),
      lowCost: Boolean(sp.sliding_scale || /sliding scale|free/i.test(blob)),
      virtual: isVirtual,
      locations: splitLocations(sp.service_area, isVirtual),
      specialty: inferSpecialty(blob),
    })
  }

  return Array.from(merged.values())
}

export function seedServicesRecords(
  sqlite: Database.Database,
  db: BetterSQLite3Database<typeof schema>,
  records: NormalizedRecord[]
) {
  const existingRows = db.select({ name: schema.services.name }).from(schema.services).all()
  const existingKeys = new Set(existingRows.map((r) => normalizeKey(r.name)))

  let insertedServices = 0
  let insertedLocations = 0
  let insertedSpecialties = 0
  let skippedExisting = 0

  const insertTx = sqlite.transaction(() => {
    for (const rec of records) {
      if (existingKeys.has(normalizeKey(rec.name))) {
        skippedExisting++
        continue
      }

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
      insertedServices++

      for (const loc of rec.locations) {
        db.insert(schema.location)
          .values({
            id: crypto.randomUUID(),
            serviceId,
            location: loc,
          })
          .run()
        insertedLocations++
      }

      db.insert(schema.specialty)
        .values({
          id: crypto.randomUUID(),
          serviceId,
          ...rec.specialty,
        })
        .run()
      insertedSpecialties++

      existingKeys.add(normalizeKey(rec.name))
    }
  })

  insertTx()

  return {
    totalSourceRecords: records.length,
    insertedServices,
    insertedLocations,
    insertedSpecialties,
    skippedExisting,
  }
}

export async function runResourceMigration(dbPath?: string) {
  const connectionString =
    dbPath ?? (process.env.DATABASE_URL || 'file:./dev.db').replace('file:', '')
  const sqlite = new Database(connectionString)
  sqlite.pragma('foreign_keys = ON')
  const db = drizzle(sqlite, { schema })

  try {
    const records = await buildMigratedResources()
    return seedServicesRecords(sqlite, db, records)
  } finally {
    sqlite.close()
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join('server', 'db', 'migrate-resources.ts'))

if (isDirectRun) {
  console.log('Starting mental health resources migration...')
  runResourceMigration()
    .then((summary) => {
      console.log('Migration complete:', summary)
    })
    .catch((err) => {
      console.error('Migration failed:', err)
      process.exit(1)
    })
}
