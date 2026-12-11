import { db } from '~~/server/utils/db'
import { location, resources, services, specialty } from '~~/server/db/schema'

interface ResourceRow {
  id: string | number
  name?: string | null
  category?: string | null
  description?: string | null
  audience?: string | null
  cost?: string | null
  goodFit?: string | null
  good_fit?: string | null
  phoneNumber?: string | null
  phone_number?: string | null
  website?: string | null
  city?: string | null
  zipCode?: string | null
  zip_code?: string | null
}

type ServiceRow = typeof services.$inferSelect
type LocationRow = typeof location.$inferSelect
type SpecialtyRow = typeof specialty.$inferSelect

const CONCERN_ALIAS_GROUPS: Array<{ match: string; keywords: string[]; showAll?: boolean }> = [
  {
    match: 'not sure yet',
    keywords: [],
    showAll: true,
  },
  {
    match: 'overwhelmed',
    keywords: [
      'therapy',
      'therapist',
      'counseling',
      'counselor',
      'talk',
      'support',
      'peer',
      'helpline',
    ],
  },
  {
    match: 'anxiety',
    keywords: ['anxiety', 'stress', 'panic', 'worry', 'overwhelm', 'therapy', 'counseling'],
  },
  {
    match: 'depression',
    keywords: ['depression', 'depressed', 'low mood', 'mood', 'sad', 'therapy', 'counseling'],
  },
  {
    match: 'grief',
    keywords: ['grief', 'loss', 'bereavement', 'mourning', 'support', 'therapy'],
  },
  {
    match: 'family',
    keywords: [
      'family',
      'marriage',
      'relationship',
      'relationships',
      'couple',
      'couples',
      'therapy',
    ],
  },
  {
    match: 'parenting',
    keywords: ['parenting', 'parent', 'child', 'children', 'youth', 'teen', 'family'],
  },
  {
    match: 'trauma',
    keywords: ['trauma', 'ptsd', 'past experiences', 'abuse', 'healing', 'therapy'],
  },
  {
    match: 'substance',
    keywords: ['substance', 'addiction', 'recovery', 'sober', 'alcohol', 'drug', 'sobriety'],
  },
  {
    match: 'faith',
    keywords: ['faith', 'spiritual', 'church', 'christian', 'pastoral', 'counseling'],
  },
]

const CARE_TYPE_ALIASES: Record<string, string[]> = {
  virtual: ['virtual', 'online', 'telehealth', 'video', 'remote', 'phone', 'text'],
  'in person': [
    'in person',
    'in-person',
    'local',
    'dallas',
    'fort worth',
    'dfw',
    'barbershop',
    'center',
  ],
  'support group': ['support group', 'group', 'community', 'peer', 'circle', 'meetings'],
  therapy: ['therapy', 'therapist', 'counseling', 'counselor'],
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).trim()).filter(Boolean)
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return []
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed)
        if (Array.isArray(parsed)) {
          return parsed.map((v) => String(v).trim()).filter(Boolean)
        }
      } catch {
        // Fall through to delimiter split
      }
    }
    return trimmed
      .split('||')
      .map((part) => part.trim())
      .filter(Boolean)
  }
  return []
}

function expandConcernKeywords(concernLabel: string): { keywords: string[]; showAll: boolean } {
  const lower = concernLabel.trim().toLowerCase()
  for (const group of CONCERN_ALIAS_GROUPS) {
    if (lower.includes(group.match)) {
      return {
        keywords: group.keywords,
        showAll: Boolean(group.showAll),
      }
    }
  }
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 2)
  return {
    keywords: [lower, ...tokens],
    showAll: false,
  }
}

function formatPhone10(digits: string | null | undefined): string | null {
  if (!digits) return null
  const clean = digits.replace(/\D/g, '')
  if (clean.length === 10) {
    return `(${clean.slice(0, 3)}) ${clean.slice(3, 6)}-${clean.slice(6)}`
  }
  return digits.trim() || null
}

function extractZipCodes(locations: string[]): string[] {
  const zips: string[] = []
  for (const loc of locations) {
    const matches = loc.match(/\b\d{5}\b/g)
    if (matches) {
      for (const z of matches) {
        if (!zips.includes(z)) zips.push(z)
      }
    }
  }
  return zips
}

function buildServiceCostLabel(row: ServiceRow): string {
  if (row.insuranceAccepted && row.lowCost) {
    return 'Accepts insurance · Low-cost / sliding scale'
  }
  if (row.insuranceAccepted) {
    return 'Accepts insurance'
  }
  if (row.lowCost) {
    return 'Low-cost / sliding scale'
  }
  return 'Contact for pricing'
}

function buildServiceAudience(spec: SpecialtyRow | undefined, row: ServiceRow): string {
  const parts: string[] = []
  if (spec?.youth) parts.push('Youth & teens')
  if (spec?.adult) parts.push('Adults')
  if (spec?.couplesCounseling) parts.push('Couples')
  if (spec?.lgbtq) parts.push('LGBTQ+')
  if (spec?.race) parts.push('Culturally responsive / BIPOC')
  if (spec?.gender) parts.push('Gender-specific support')
  if (parts.length === 0) {
    parts.push('Individuals & families')
  }
  if (row.virtual) {
    parts.push('Telehealth / Online')
  }
  return parts.join(' · ')
}

function buildServiceGoodFit(
  spec: SpecialtyRow | undefined,
  row: ServiceRow,
  locations: string[]
): string {
  const needs: string[] = []
  if (spec?.anxiety) needs.push('anxiety or stress support')
  if (spec?.trauma) needs.push('trauma recovery')
  if (spec?.couplesCounseling) needs.push('couples or relationship counseling')
  if (spec?.lgbtq) needs.push('LGBTQ+ affirming care')
  if (spec?.youth) needs.push('youth or family support')
  if (spec?.race) needs.push('culturally responsive care')
  if (spec?.gender) needs.push('gender-specific support')

  const formatParts: string[] = []
  if (row.virtual) {
    formatParts.push('virtual/online sessions')
  }
  const physicalLocations = locations.filter((l) => !/^online/i.test(l.trim()))
  if (physicalLocations.length > 0) {
    formatParts.push(`in-person care (${physicalLocations[0]})`)
  }

  const allParts = [...needs, ...formatParts]
  if (allParts.length === 0) {
    return 'You are looking for mental health or wellness support.'
  }
  return `You are looking for ${allParts.join(', ')}.`
}

function buildSpecialtyKeywords(spec: SpecialtyRow | undefined): string[] {
  if (!spec) return []
  const keywords: string[] = []
  if (spec.anxiety) keywords.push('anxiety', 'stress')
  if (spec.trauma) keywords.push('trauma')
  if (spec.couplesCounseling) keywords.push('couples counseling', 'couples', 'relationship')
  if (spec.lgbtq) keywords.push('lgbtq', 'lgbtq+', 'queer')
  if (spec.youth) keywords.push('youth', 'teen', 'child', 'children')
  if (spec.adult) keywords.push('adult', 'adults')
  if (spec.race) keywords.push('race', 'bipoc', 'culturally responsive')
  if (spec.gender) keywords.push('gender')
  return keywords
}

function normalizeService(
  row: ServiceRow,
  serviceLocations: string[],
  spec: SpecialtyRow | undefined
) {
  const phoneNumber = formatPhone10(row.phoneNumber)
  const website = row.URL ?? null
  const cost = buildServiceCostLabel(row)
  const audience = buildServiceAudience(spec, row)
  const goodFit = buildServiceGoodFit(spec, row, serviceLocations)
  const category = row.license_credentials?.trim() || 'Support Service'
  const zipCodes = extractZipCodes(serviceLocations)
  const physicalCity =
    serviceLocations.find((l) => !/^online/i.test(l.trim())) ?? serviceLocations[0] ?? null
  const specialtyKeywords = buildSpecialtyKeywords(spec)
  const careKeywords = row.virtual ? ['virtual', 'online', 'telehealth'] : ['in person', 'local']

  return {
    id: String(row.id),
    name: row.name,
    category,
    description: row.description,
    audience,
    cost,
    goodFit,
    phoneNumber,
    website,
    city: physicalCity,
    zipCode: zipCodes[0] ?? null,
    _zipCodes: zipCodes,
    _titleLower: row.name.toLowerCase(),
    _descLower: row.description.toLowerCase(),
    _costLower: cost.toLowerCase(),
    _hasPhone: Boolean(phoneNumber && phoneNumber.trim().length > 0),
    _hasWebsite: Boolean(website && website.trim().length > 0),
    _secondaryLower: [
      category,
      audience,
      cost,
      goodFit,
      row.operatingHours ?? '',
      ...serviceLocations,
      ...zipCodes,
      ...specialtyKeywords,
      ...careKeywords,
    ]
      .join(' ')
      .toLowerCase(),
  }
}

function normalizeResource(row: ResourceRow) {
  const phoneNumber = row.phoneNumber ?? row.phone_number ?? null
  const goodFit = row.goodFit ?? row.good_fit ?? ''
  const zipCode = row.zipCode ?? row.zip_code ?? null
  const website = row.website ?? null
  const cost = row.cost ?? ''

  return {
    id: String(row.id),
    name: row.name ?? '',
    category: row.category ?? '',
    description: row.description ?? '',
    audience: row.audience ?? '',
    cost,
    goodFit,
    phoneNumber,
    website,
    city: row.city ?? null,
    zipCode,
    _zipCodes: zipCode ? [zipCode] : [],
    _titleLower: String(row.name ?? '').toLowerCase(),
    _descLower: String(row.description ?? '').toLowerCase(),
    _costLower: cost.toLowerCase(),
    _hasPhone: Boolean(phoneNumber && phoneNumber.trim().length > 0),
    _hasWebsite: Boolean(website && website.trim().length > 0),
    _secondaryLower: [
      row.category ?? '',
      row.audience ?? '',
      cost,
      goodFit,
      row.city ?? '',
      zipCode ?? '',
    ]
      .join(' ')
      .toLowerCase(),
  }
}

export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const q = String(query.q ?? '')
    .trim()
    .toLowerCase()
  const zip = String(query.zip ?? '')
    .trim()
    .toLowerCase()
  const specialtyFilter = String(query.specialty ?? '').trim()
  const costFilter = String(query.cost ?? '')
    .trim()
    .toLowerCase()
  const contactFilter = String(query.contact ?? '')
    .trim()
    .toLowerCase()
  const careType = String(query.careType ?? '')
    .trim()
    .toLowerCase()
  const selectedConcerns = toStringArray(query.concerns)

  const parsedPage = Number.parseInt(String(query.page ?? '1'), 10)
  const parsedPerPage = Number.parseInt(String(query.perPage ?? '6'), 10)

  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1
  const perPage =
    Number.isFinite(parsedPerPage) && parsedPerPage > 0 ? Math.min(parsedPerPage, 100) : 6

  const normalized: Array<ReturnType<typeof normalizeService>> = []
  const seenNames = new Set<string>()

  try {
    const [serviceRows, locationRows, specialtyRows] = await Promise.all([
      db.select().from(services) as Promise<ServiceRow[]>,
      db.select().from(location) as Promise<LocationRow[]>,
      db.select().from(specialty) as Promise<SpecialtyRow[]>,
    ])

    const locationsByService = new Map<string, string[]>()
    for (const loc of locationRows) {
      const list = locationsByService.get(loc.serviceId) ?? []
      list.push(loc.location)
      locationsByService.set(loc.serviceId, list)
    }

    const specialtyByService = new Map<string, SpecialtyRow>()
    for (const spec of specialtyRows) {
      specialtyByService.set(spec.serviceId, spec)
    }

    for (const svc of serviceRows) {
      const item = normalizeService(
        svc,
        locationsByService.get(svc.id) ?? [],
        specialtyByService.get(svc.id)
      )
      normalized.push(item)
      seenNames.add(item._titleLower.trim())
    }
  } catch {
    // services table may not exist in minimal test databases
  }

  try {
    const rawRows = (await db.select().from(resources)) as ResourceRow[]
    for (const row of rawRows) {
      const item = normalizeResource(row)
      const key = item._titleLower.trim()
      if (!seenNames.has(key)) {
        normalized.push(item)
        seenNames.add(key)
      }
    }
  } catch {
    // resources table may not be migrated if services migration was run standalone
  }

  const expandedConcerns = selectedConcerns.map(expandConcernKeywords)
  const hasUnsureOption = expandedConcerns.some((c) => c.showAll)
  const activeConcernGroups = expandedConcerns.filter((c) => !c.showAll && c.keywords.length > 0)

  const scored = normalized
    .map((item) => {
      let score = 0

      if (q) {
        const inTitle = item._titleLower.includes(q)
        const inDesc = item._descLower.includes(q)
        const inSecondary = item._secondaryLower.includes(q)

        if (!inTitle && !inDesc && !inSecondary) {
          return null
        }

        if (inTitle) score += 10
        if (inDesc) score += 6
        if (inSecondary) score += 2
      }

      if (zip) {
        // Resources without a ZIP are national or online, so they stay in the
        // results; local ones must match the ZIP prefix the user typed.
        if (item._zipCodes.length > 0) {
          const matchesZip = item._zipCodes.some((z) => z.toLowerCase().startsWith(zip))
          if (!matchesZip) {
            return null
          }
          score += 4
        }
      }

      if (
        specialtyFilter &&
        specialtyFilter.toLowerCase() !== 'any specialty' &&
        specialtyFilter.toLowerCase() !== 'any'
      ) {
        const target = specialtyFilter.toLowerCase()
        const inTitle = item._titleLower.includes(target)
        const inDesc = item._descLower.includes(target)
        const inSecondary = item._secondaryLower.includes(target)

        if (!inTitle && !inDesc && !inSecondary) {
          return null
        }

        if (inTitle) score += 6
        if (inDesc) score += 5
        if (inSecondary) score += 2
      }

      if (costFilter && costFilter !== 'any' && costFilter !== 'any cost') {
        const isFreeCost =
          item._costLower.includes('free') ||
          item._costLower.includes('no one turned away') ||
          item._costLower.includes('no cost')
        const isLowCostOrSliding =
          item._costLower.includes('sliding') ||
          item._costLower.includes('low-cost') ||
          item._costLower.includes('low cost') ||
          item._costLower.includes('affordable') ||
          item._costLower.includes('medicaid') ||
          item._costLower.includes('insurance') ||
          item._costLower.includes('varies')
        const matchesInsurance =
          item._costLower.includes('insurance') ||
          item._costLower.includes('medicaid') ||
          item._descLower.includes('insurance') ||
          item._descLower.includes('medicaid')

        if (costFilter === 'free') {
          if (
            !isFreeCost &&
            !item._descLower.includes('free') &&
            !item._titleLower.includes('free')
          ) {
            return null
          }
          score += 4
        } else if (
          costFilter === 'low-cost/sliding scale' ||
          costFilter === 'low-cost' ||
          costFilter === 'sliding scale'
        ) {
          if (!isLowCostOrSliding && !isFreeCost && !item._descLower.includes('sliding')) {
            return null
          }
          score += 4
        } else if (costFilter === 'accepts insurance') {
          if (!matchesInsurance) {
            return null
          }
          score += 4
        } else {
          const matchesCustomCost =
            item._costLower.includes(costFilter) ||
            item._descLower.includes(costFilter) ||
            item._titleLower.includes(costFilter)
          if (!matchesCustomCost) {
            return null
          }
          score += 3
        }
      }

      if (contactFilter && contactFilter !== 'any' && contactFilter !== 'any contact') {
        if (contactFilter === 'phone') {
          if (!item._hasPhone) {
            return null
          }
          score += 3
        } else if (contactFilter === 'website') {
          if (!item._hasWebsite) {
            return null
          }
          score += 3
        }
      }

      if (careType && careType !== 'any care type' && careType !== 'any') {
        const matchedAliasKey = Object.keys(CARE_TYPE_ALIASES).find((k) => careType.includes(k))
        const matchedAliases: string[] = matchedAliasKey
          ? (CARE_TYPE_ALIASES[matchedAliasKey] ?? [])
          : []
        const terms: string[] = [careType, ...matchedAliases]

        const inTitle = terms.some((t) => item._titleLower.includes(t))
        const inDesc = terms.some((t) => item._descLower.includes(t))
        const inSecondary = terms.some((t) => item._secondaryLower.includes(t))

        if (!inTitle && !inDesc && !inSecondary) {
          return null
        }

        if (inTitle) score += 5
        if (inDesc) score += 4
        if (inSecondary) score += 2
      }

      if (activeConcernGroups.length > 0) {
        let matchedAnyConcern = false

        for (const group of activeConcernGroups) {
          const hitTitle = group.keywords.some((kw) => item._titleLower.includes(kw))
          const hitDesc = group.keywords.some((kw) => item._descLower.includes(kw))
          const hitSecondary = group.keywords.some((kw) => item._secondaryLower.includes(kw))

          if (hitTitle || hitDesc || hitSecondary) {
            matchedAnyConcern = true
            if (hitTitle) score += 6
            if (hitDesc) score += 5
            if (hitSecondary) score += 2
          }
        }

        if (!matchedAnyConcern && !hasUnsureOption) {
          return null
        }
      }

      return { item, score }
    })
    .filter(
      (entry): entry is { item: (typeof normalized)[number]; score: number } => entry !== null
    )
    .sort((a, b) => b.score - a.score)

  const total = scored.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const safePage = Math.min(page, totalPages)
  const startIndex = (safePage - 1) * perPage

  const items = scored.slice(startIndex, startIndex + perPage).map(({ item }) => {
    const {
      _zipCodes,
      _titleLower,
      _descLower,
      _costLower,
      _hasPhone,
      _hasWebsite,
      _secondaryLower,
      ...publicItem
    } = item
    return publicItem
  })

  return {
    items,
    total,
    page: safePage,
    perPage,
  }
})
