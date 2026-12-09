<script setup lang="ts">
  const route = useRoute()
  const state = ref<'ready' | 'cancelling' | 'cancelled' | 'failed'>('ready')
  const message = ref(
    'Cancel this reservation? The released spot will become available to another attendee.'
  )
  const eventId = computed(() => String(route.query.eventId ?? ''))
  const rsvpId = computed(() => String(route.query.rsvpId ?? ''))
  const token = computed(() => String(route.query.token ?? ''))

  useHead({
    title: 'Cancel RSVP | A Mindful Resource',
    meta: [{ name: 'referrer', content: 'no-referrer' }],
  })

  async function cancelReservation() {
    if (!eventId.value || !rsvpId.value || !token.value) {
      state.value = 'failed'
      message.value = 'This cancellation link is incomplete.'
      return
    }

    state.value = 'cancelling'
    try {
      const result = await $fetch<{ emailSent: boolean }>(
        `/api/events/${encodeURIComponent(eventId.value)}/rsvp/cancel`,
        { method: 'POST', body: { rsvpId: rsvpId.value, token: token.value } }
      )
      state.value = 'cancelled'
      message.value = result.emailSent
        ? 'Your reservation has been cancelled. A cancellation email has been sent.'
        : 'Your reservation has been cancelled. We could not send the cancellation email.'
    } catch {
      state.value = 'failed'
      message.value =
        'This cancellation link is invalid or the reservation has already been cancelled.'
    }
  }
</script>

<template>
  <UContainer class="py-16">
    <section class="mx-auto max-w-xl border-y border-line py-8" aria-live="polite">
      <p class="text-sm font-semibold tracking-widest text-gold-deep uppercase">Event RSVP</p>
      <h1 class="mt-2 font-serif text-3xl font-bold text-forest-deep">
        {{
          state === 'cancelled'
            ? 'Reservation cancelled'
            : state === 'failed'
              ? 'Could not cancel'
              : 'Cancel reservation'
        }}
      </h1>
      <p class="mt-4 leading-relaxed text-ink-muted">{{ message }}</p>
      <UButton
        v-if="state === 'ready' || state === 'cancelling'"
        class="mt-6"
        :loading="state === 'cancelling'"
        @click="cancelReservation"
      >
        Confirm cancellation
      </UButton>
      <UButton v-else to="/events" color="neutral" variant="outline" class="mt-6"
        >Return to Events</UButton
      >
    </section>
  </UContainer>
</template>
