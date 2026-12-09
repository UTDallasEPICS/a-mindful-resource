<script setup lang="ts">
  const route = useRoute()
  const state = ref<'ready' | 'verifying' | 'confirmed' | 'failed'>('ready')
  const message = ref('')
  const cancellationToken = ref('')
  const rsvpId = ref('')
  const eventId = computed(() => String(route.query.eventId ?? ''))
  const token = computed(() => String(route.query.token ?? ''))

  useHead({
    title: 'Verify RSVP | A Mindful Resource',
    meta: [{ name: 'referrer', content: 'no-referrer' }],
  })

  async function verifyEmail() {
    if (!eventId.value || !token.value) {
      state.value = 'failed'
      message.value = 'This verification link is incomplete.'
      return
    }

    state.value = 'verifying'
    try {
      const result = await $fetch<{
        emailSent: boolean
        cancellationToken?: string
        rsvpId?: string
      }>(`/api/events/${encodeURIComponent(eventId.value)}/rsvp/verify`, {
        method: 'POST',
        body: { token: token.value },
      })
      state.value = 'confirmed'
      message.value = result.emailSent
        ? 'Your email is verified and your RSVP is confirmed. A confirmation email includes your event details and cancellation link.'
        : 'Your RSVP is confirmed, but we could not send the confirmation email.'
      cancellationToken.value = result.cancellationToken ?? ''
      rsvpId.value = result.rsvpId ?? ''
    } catch {
      state.value = 'failed'
      message.value =
        'This verification link is invalid, expired, or the event can no longer accept registrations.'
    }
  }
</script>

<template>
  <UContainer class="py-16">
    <section class="mx-auto max-w-xl border-y border-line py-8" aria-live="polite">
      <p class="text-sm font-semibold tracking-widest text-gold-deep uppercase">Event RSVP</p>
      <h1 class="mt-2 font-serif text-3xl font-bold text-forest-deep">
        {{
          state === 'confirmed'
            ? 'You’re registered'
            : state === 'failed'
              ? 'Verification unavailable'
              : 'Confirm your email'
        }}
      </h1>
      <p class="mt-4 leading-relaxed text-ink-muted">
        {{
          state === 'verifying'
            ? 'Verifying your email and reserving your place…'
            : state === 'ready'
              ? 'Continue to verify your email and complete your RSVP.'
              : message
        }}
      </p>
      <UButton
        v-if="state === 'ready' || state === 'verifying'"
        class="mt-6"
        :loading="state === 'verifying'"
        @click="verifyEmail"
      >
        Verify email and RSVP
      </UButton>
      <UButton
        v-if="state === 'confirmed' && cancellationToken"
        :to="`/events/rsvp/cancel?eventId=${encodeURIComponent(eventId)}&rsvpId=${encodeURIComponent(rsvpId)}&token=${encodeURIComponent(cancellationToken)}`"
        class="mt-6"
      >
        Cancel reservation
      </UButton>
      <UButton
        v-else-if="state === 'confirmed'"
        to="/events"
        color="neutral"
        variant="outline"
        class="mt-6"
      >
        Return to Events
      </UButton>
      <UButton
        v-else-if="state === 'failed'"
        to="/events"
        color="neutral"
        variant="outline"
        class="mt-6"
      >
        Return to Events
      </UButton>
    </section>
  </UContainer>
</template>
