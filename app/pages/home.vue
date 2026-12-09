<template>
  <div class="home-page">
    <section class="block overflow-hidden bg-forest text-mist" aria-labelledby="hero-title">
      <div
        class="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-24 lg:grid-cols-2 lg:items-center lg:gap-12"
      >
        <div class="order-1 flex flex-col items-center text-center lg:order-1">
          <p class="text-xs font-semibold tracking-widest text-gold-light uppercase">
            Start with where you are. Not a diagnosis.
          </p>
          <h1
            id="hero-title"
            class="mt-4 text-4xl leading-tight text-paper sm:text-5xl lg:text-6xl"
          >
            Not therapy first.<br />Trust first.
          </h1>
          <p class="mx-auto mt-5 max-w-lg text-base leading-relaxed sm:text-lg">
            Dallas's front door to mental wellness. Built for us, by us. Free, no-judgment support
            that meets you before the crisis.
          </p>
          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <UButton
              to="/programs"
              color="neutral"
              variant="outline"
              size="xl"
              class="justify-center bg-transparent! text-paper! ring-mist-muted! hover:bg-forest-deep!"
            >
              Explore programs
            </UButton>
          </div>
        </div>

        <div
          class="hero-photo-box order-2 h-72 w-full max-w-lg overflow-hidden rounded-2xl bg-forest-deep sm:h-80 lg:order-2 lg:ml-auto lg:h-96 lg:justify-self-end"
        >
          <img
            src="/images/carefest/carefest_sep26_229.jpg"
            alt="Community members at Care Fest 2026"
            class="h-full w-full rounded-2xl object-cover"
            fetchpriority="high"
          />
        </div>
      </div>

      <div class="hero-crisis-bar block bg-red-700 px-4 py-2 text-xs font-semibold text-white">
        <div class="flex items-center justify-center gap-1.5 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span>In crisis?</span>
          <a href="tel:988" class="font-bold underline hover:text-red-100">Call or text 988</a>
          <span class="mx-1">|</span>
          <a href="sms:741741?body=HOME" class="font-bold underline hover:text-red-100"
            >Text HOME to 741741</a
          >
        </div>
      </div>
    </section>

    <section
      class="stats-band block border-b border-line bg-cream-light"
      aria-label="Why this matters"
    >
      <dl
        class="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:grid-cols-2 sm:px-6 sm:py-20 lg:grid-cols-4"
      >
        <div v-for="s in stats" :key="s.label" class="stat-item">
          <dt class="font-serif text-4xl text-forest">{{ s.value }}</dt>
          <dd class="mt-2 text-sm leading-relaxed text-ink-muted">{{ s.label }}</dd>
        </div>
      </dl>
    </section>

    <section aria-labelledby="why-title">
      <div
        class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <p class="text-xs font-semibold tracking-widest text-gold-deep uppercase">Why we exist</p>
          <h2 id="why-title" class="mt-2 text-3xl text-forest-deep sm:text-4xl">
            The system wasn't built for us. So we built our own.
          </h2>
          <p class="mt-4 leading-relaxed text-ink-muted">
            Texas ranks near the bottom for access to mental health care. We offer a front door
            built on trusted relationships, community connection, education and navigation, so help
            starts before a crisis does.
          </p>
          <UButton to="/programs" color="primary" variant="outline" class="mt-6">
            See the movement
          </UButton>
        </div>

        <div
          class="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl bg-sage-light text-xs font-semibold tracking-widest text-forest-deep uppercase sm:h-80"
        >
          <img
            src="/images/carefest/carefest_sep26_091.jpg"
            alt="Community members at Care Fest 2026"
            class="h-full w-full rounded-2xl object-cover"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>

    <section
      id="programs"
      class="scroll-mt-4 border-y border-line bg-cream-light"
      aria-labelledby="programs-title"
    >
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p class="text-xs font-semibold tracking-widest text-gold-deep uppercase">Programs</p>
        <h2 id="programs-title" class="mt-2 text-3xl text-forest-deep sm:text-4xl">
          One ecosystem. Built around trust.
        </h2>

        <ul class="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          <li v-for="p in programs" :key="p.title" class="flex">
            <article
              class="program-card relative flex w-full overflow-hidden rounded-2xl transition focus-within:ring-2 focus-within:ring-forest hover:shadow-md motion-reduce:transition-none sm:flex-col"
            >
              <div
                v-if="p.image"
                class="w-28 shrink-0 bg-sage-light sm:h-36 sm:w-full"
                aria-hidden="true"
              >
                <img :src="p.image" alt="" loading="lazy" class="h-full w-full object-cover" />
              </div>
              <div class="flex flex-1 flex-col p-5 sm:p-6">
                <h3 class="text-base leading-snug text-forest-deep sm:text-lg">{{ p.title }}</h3>
                <p class="mt-2 text-sm leading-relaxed text-ink-muted">{{ p.text }}</p>
                <NuxtLink
                  :to="p.to"
                  class="mt-auto pt-4 text-sm font-semibold text-forest outline-none after:absolute after:inset-0"
                >
                  {{ p.cta }} &rarr;<span class="sr-only"> about {{ p.title }}</span>
                </NuxtLink>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="tools-title">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p class="text-xs font-semibold tracking-widest text-gold-deep uppercase">Wellness tools</p>
        <h2 id="tools-title" class="mt-2 text-3xl text-forest-deep sm:text-4xl">
          How are you feeling right now?
        </h2>
        <p class="mt-3 max-w-xl text-ink-muted">
          Pick what feels closest and we'll point you to a tool that helps.
        </p>

        <ul class="mt-6 flex flex-wrap gap-2 sm:gap-3">
          <li v-for="m in moods" :key="m">
            <NuxtLink
              to="/resource"
              class="inline-flex min-h-11 items-center rounded-full border border-line bg-cream-light px-5 py-2 text-sm font-semibold text-forest-deep transition outline-none hover:border-forest hover:bg-sage-light focus-visible:ring-2 focus-visible:ring-forest motion-reduce:transition-none"
            >
              {{ m }}
            </NuxtLink>
          </li>
        </ul>

        <UButton to="/resource" color="primary" size="lg" class="mt-8"
          >Explore wellness tools</UButton
        >
      </div>
    </section>

    <section class="border-y border-line bg-cream-light" aria-labelledby="events-title">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-xs font-semibold tracking-widest text-gold-deep uppercase">Events</p>
            <h2 id="events-title" class="mt-2 text-3xl text-forest-deep sm:text-4xl">
              Where we show up
            </h2>
          </div>
          <UButton to="/events" color="primary" variant="outline">View all events</UButton>
        </div>

        <div
          class="events-empty mt-8 rounded-2xl border border-line bg-paper px-6 py-12 text-center"
        >
          <p class="font-serif text-xl text-forest-deep">No events for now</p>
          <p class="mt-2 text-sm text-ink-muted">
            Check back later for upcoming community gatherings and sessions.
          </p>
        </div>
      </div>
    </section>

    <section class="block bg-forest text-mist" aria-labelledby="impact-title">
      <div class="impact-inner mx-auto max-w-6xl px-4 sm:px-6">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-widest text-gold-light uppercase">Real impact</p>
          <h2 id="impact-title" class="mt-2 text-3xl text-paper sm:text-4xl lg:text-5xl">
            Real people. Real change.
          </h2>
        </div>

        <ul class="impact-grid grid grid-cols-1 gap-6 sm:grid-cols-3">
          <li v-for="i in impact" :key="i.label" class="impact-card">
            <span class="block text-xs font-semibold tracking-widest text-gold-light uppercase">
              {{ i.tag }}
            </span>
            <p class="mt-3 font-serif text-3xl text-gold-light sm:text-4xl">
              {{ i.value }}
            </p>
            <p class="mt-2 text-sm leading-relaxed text-mist">{{ i.label }}</p>
          </li>
        </ul>

        <figure
          class="mt-8 max-w-2xl rounded-xl border-l-4 border-gold bg-forest-deep/60 px-6 py-5"
        >
          <blockquote class="font-serif text-lg leading-relaxed text-paper italic sm:text-xl">
            "A space to breathe, talk and grow."
          </blockquote>
          <figcaption class="mt-2 text-xs font-semibold tracking-wider text-gold-light uppercase">
            Community member, Bro Chill™
          </figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  interface Program {
    title: string
    text: string
    cta: string
    to: string
    image?: string
  }

  const stats = [
    { value: '48th', label: 'Texas rank in access to mental health care (Mental Health America)' },
    { value: '1 in 2', label: 'people worldwide may develop a mental health disorder by age 75' },
    {
      value: '49.3%',
      label: 'Texas youth ages 12-17 with major depression who received no services last year',
    },
    {
      value: '~6 in 10',
      label: 'Black U.S. adults with mental illness who received no treatment (NAMI)',
    },
  ]

  const programs: Program[] = [
    {
      title: 'Bro Chill™',
      text: 'A peer-led wellness experience for Black and Brown men.',
      cta: 'Join the circle',
      to: '/programs',
    },
    {
      title: 'Bro RISE™',
      text: 'Youth leadership and emotional wellness.',
      cta: 'Learn more',
      to: '/programs',
    },
    {
      title: 'Real Talk. Real Skills.™',
      text: 'Emotional first aid for youth and the staff who support them.',
      cta: 'Bring to campus',
      to: '/programs',
    },
    {
      title: 'The Village First™',
      text: 'Adult emotional first aid training for those who support youth.',
      cta: 'Train the village',
      to: '/village',
    },
    {
      title: 'Care Connections™',
      text: 'Trust-first navigation to culturally aligned care.',
      cta: 'Talk to a navigator',
      to: '/programs',
    },
    {
      title: 'Care Before Crisis™ Training',
      text: 'For organizations, schools and faith communities.',
      cta: 'Book a training',
      to: '/programs',
    },
    {
      title: 'Wellness on Wheels',
      text: 'A mobile wellness unit that comes to your neighborhood.',
      cta: 'See where we roll',
      to: '/programs',
    },
    {
      title: 'Unapologetic™',
      text: 'Mental health resources for LGBTQ+ people.',
      cta: 'Explore resources',
      to: '/resource',
    },
  ]

  const moods = [
    'Overwhelmed',
    'Stressed',
    'Feel alone',
    'Need someone to talk to',
    "Not okay but don't know why",
    'Need help right now',
  ]

  const impact = [
    { tag: 'Community Reach', value: '3,000+', label: 'individuals reached since founding' },
    { tag: 'Direct Action', value: '180+', label: 'help-seeking actions' },
    { tag: 'Care Access', value: '70+', label: 'care navigation pathways' },
  ]
</script>
