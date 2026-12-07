<script setup lang="ts">
  useHead({
    title: 'A Mindful Resource | Care Before Crisis',
    meta: [
      {
        name: 'description',
        content:
          'A Dallas-based nonprofit building trusted, culturally aligned pathways to mental wellness through community programs, outreach, and care navigation.',
      },
    ],
  })

  const pathways = [
    {
      title: 'Find a program',
      description: 'Explore peer circles, youth programs, community outreach, and care navigation.',
      to: '/programs',
      icon: 'i-lucide-heart-handshake',
    },
    {
      title: 'Join a gathering',
      description: 'See upcoming community events and Bro Chill circles.',
      to: '/events',
      icon: 'i-lucide-calendar-heart',
    },
    {
      title: 'Meet the organization',
      description: 'Learn about our story and the people building this work.',
      to: '/about',
      icon: 'i-lucide-users-round',
    },
  ]
</script>

<template>
  <div>
    <section class="bg-forest text-paper">
      <UContainer class="grid items-center gap-10 py-10 md:grid-cols-2 md:gap-14 md:py-14">
        <div class="py-4 md:py-10">
          <p class="text-sm font-semibold tracking-widest text-gold-light uppercase">
            Care Before Crisis
          </p>
          <h1 class="mt-4 max-w-2xl font-serif text-4xl leading-tight font-bold sm:text-5xl">
            Trust comes before therapy.
          </h1>
          <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">
            A Mindful Resource builds trusted, culturally aligned pathways to mental wellness for
            people and communities too often left to navigate care alone.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <UButton
              to="/programs"
              color="secondary"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
            >
              Explore programs
            </UButton>
            <UButton to="/about" color="neutral" variant="outline" size="lg"> Our story </UButton>
          </div>
          <p class="mt-6 text-sm text-mist-muted">
            Dallas, Texas · Community-rooted mental wellness
          </p>
        </div>

        <div class="relative mx-auto w-full max-w-md md:max-w-none">
          <NuxtImg
            src="/images/dominique-johnson-headshot.jpeg"
            alt="Dominique Johnson, founder of A Mindful Resource"
            width="600"
            height="600"
            sizes="100vw md:50vw lg:600px"
            format="webp"
            class="aspect-4/5 w-full rounded-lg object-cover object-top"
          />
          <div class="absolute right-0 bottom-0 left-0 rounded-b-lg bg-forest-deep/90 px-5 py-4">
            <p class="font-serif text-lg font-semibold">A community-first approach to care.</p>
            <p class="mt-1 text-sm text-mist">Built by and for the communities we serve.</p>
          </div>
        </div>
      </UContainer>
    </section>

    <section class="bg-cream px-6 py-14 md:py-16">
      <UContainer>
        <div class="max-w-2xl">
          <p class="text-sm font-semibold tracking-widest text-gold-deep uppercase">
            Take a next step
          </p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-forest-deep">
            Connection opens a path forward.
          </h2>
          <p class="mt-3 leading-relaxed text-ink-muted">
            Find a way to connect, learn, or get support through A Mindful Resource.
          </p>
        </div>

        <div class="mt-8 grid gap-8 border-y border-line py-7 md:grid-cols-3 md:gap-10">
          <NuxtLink v-for="pathway in pathways" :key="pathway.to" :to="pathway.to" class="group">
            <UIcon :name="pathway.icon" class="size-7 text-forest" />
            <h3 class="mt-4 flex items-center gap-2 font-serif text-xl font-bold text-forest-deep">
              {{ pathway.title }}
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">{{ pathway.description }}</p>
          </NuxtLink>
        </div>

        <div
          class="mt-10 flex flex-col gap-5 border-l-4 border-gold-deep pl-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 class="font-serif text-xl font-bold text-forest-deep">
              Looking for immediate emotional support?
            </h2>
            <p class="mt-1 text-sm text-ink-muted">
              Call or text the 988 Suicide & Crisis Lifeline, any time.
            </p>
          </div>
          <UButton to="tel:988" color="primary" icon="i-lucide-phone">Call 988</UButton>
        </div>
      </UContainer>
    </section>
  </div>
</template>
