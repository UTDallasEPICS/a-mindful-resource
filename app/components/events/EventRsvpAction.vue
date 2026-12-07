<script setup lang="ts">
  import { authClient } from '../../utils/auth-client'

  interface EventRsvpInfo {
    id: string
    title: string
    registrationType: 'native' | 'external' | 'none'
    registrationUrl: string | null
    capacity: number | null
    confirmedCount: number
    remainingCapacity: number | null
    full: boolean
    registrationOpen?: boolean
  }

  const props = defineProps<{ event: EventRsvpInfo }>()
  const session = authClient.useSession()
  const signedInUser = computed(
    () =>
      session.value?.data?.user as
        { id: string; name: string; email: string; emailVerified: boolean } | undefined
  )
  const isOpen = ref(false)
  const submitting = ref(false)
  const message = ref('')
  const errorMessage = ref('')
  const cancellationUrl = ref('')
  const confirmedCount = ref(props.event.confirmedCount)
  const attendee = reactive({ name: '', email: '' })

  watch(
    signedInUser,
    (user) => {
      attendee.name = user?.name ?? ''
      attendee.email = user?.email ?? ''
    },
    { immediate: true }
  )

  const closed = computed(() => props.event.registrationOpen === false)
  const remainingCapacity = computed(() =>
    props.event.capacity === null ? null : Math.max(props.event.capacity - confirmedCount.value, 0)
  )
  const full = computed(() => remainingCapacity.value === 0)
  const rsvpDisabled = computed(() => submitting.value || closed.value || full.value)

  watch(isOpen, (open) => {
    if (open) {
      message.value = ''
      errorMessage.value = ''
      cancellationUrl.value = ''
    }
  })

  async function submitRsvp() {
    errorMessage.value = ''
    message.value = ''
    submitting.value = true
    try {
      const result = await $fetch<{
        status: string
        message?: string
        emailSent?: boolean
        confirmedCount?: number
        cancellationUrl?: string
      }>(`/api/events/${props.event.id}/rsvp`, {
        method: 'POST',
        body: signedInUser.value ? {} : { name: attendee.name, email: attendee.email },
      })
      if (result.confirmedCount !== undefined) confirmedCount.value = result.confirmedCount
      cancellationUrl.value = result.cancellationUrl ?? ''
      message.value =
        result.message ??
        (result.status === 'confirmed'
          ? result.emailSent
            ? 'Your RSVP is confirmed. Check your email for event details and cancellation options.'
            : 'Your RSVP is confirmed, but we could not send the confirmation email. Use the cancellation button here if you need to cancel.'
          : 'Check your email for a verification link. Your spot is not reserved until you verify your email.')
    } catch (error: unknown) {
      const status =
        typeof error === 'object' && error !== null && 'statusCode' in error
          ? Number(error.statusCode)
          : typeof error === 'object' && error !== null && 'status' in error
            ? Number(error.status)
            : null
      errorMessage.value =
        status === 503
          ? 'We could not send the verification email right now. Please try again later.'
          : 'We could not submit your RSVP. Please try again.'
    } finally {
      submitting.value = false
    }
  }
</script>

<template>
  <div v-if="event.registrationType === 'external' && event.registrationUrl">
    <UButton
      :to="event.registrationUrl"
      target="_blank"
      rel="noopener noreferrer"
      color="neutral"
      variant="outline"
    >
      Register
    </UButton>
  </div>

  <div v-else-if="event.registrationType === 'native'" class="space-y-2">
    <p v-if="closed" class="text-sm text-ink-muted" role="status">Registration is closed.</p>
    <p v-else-if="full" class="text-sm text-ink-muted" role="status">This event is full.</p>
    <p v-else-if="event.capacity !== null" class="text-xs text-ink-muted">
      {{ remainingCapacity }} {{ remainingCapacity === 1 ? 'spot' : 'spots' }} remaining
    </p>
    <UButton :disabled="rsvpDisabled" @click="isOpen = true">RSVP</UButton>

    <UModal v-model:open="isOpen">
      <template #content>
        <section class="space-y-5 bg-cream-light p-6" aria-labelledby="rsvp-title">
          <div>
            <h2 id="rsvp-title" class="font-serif text-2xl font-bold text-forest-deep">
              RSVP for {{ event.title }}
            </h2>
            <p class="mt-2 text-sm text-ink-muted">
              {{
                signedInUser
                  ? 'Your verified account email will be used.'
                  : 'Verify your email to confirm your place.'
              }}
            </p>
          </div>

          <form v-if="!message" class="space-y-4" @submit.prevent="submitRsvp">
            <template v-if="!signedInUser">
              <UFormField label="Full name" required>
                <UInput
                  v-model="attendee.name"
                  autocomplete="name"
                  required
                  maxlength="120"
                  class="w-full"
                />
              </UFormField>
              <UFormField label="Email address" required>
                <UInput
                  v-model="attendee.email"
                  type="email"
                  autocomplete="email"
                  required
                  maxlength="254"
                  class="w-full"
                />
              </UFormField>
            </template>
            <p v-else-if="!signedInUser.emailVerified" class="text-sm text-error" role="alert">
              Verify your account email before registering.
            </p>
            <p v-else class="text-sm text-ink">
              {{ signedInUser.name }} · {{ signedInUser.email }}
            </p>

            <p v-if="errorMessage" class="text-sm text-error" role="alert">{{ errorMessage }}</p>
            <div class="flex justify-end gap-2">
              <UButton type="button" color="neutral" variant="outline" @click="isOpen = false"
                >Close</UButton
              >
              <UButton
                type="submit"
                :loading="submitting"
                :disabled="!signedInUser?.emailVerified && !!signedInUser"
              >
                {{ signedInUser ? 'Confirm RSVP' : 'Continue' }}
              </UButton>
            </div>
          </form>

          <div v-else class="space-y-5" role="status" aria-live="polite">
            <p class="text-sm leading-relaxed text-forest-deep">{{ message }}</p>
            <div class="flex justify-end">
              <UButton
                v-if="cancellationUrl"
                :to="cancellationUrl"
                color="neutral"
                variant="outline"
              >
                Cancel reservation
              </UButton>
              <UButton @click="isOpen = false">Done</UButton>
            </div>
          </div>
        </section>
      </template>
    </UModal>
  </div>
</template>
