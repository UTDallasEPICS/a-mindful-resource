<script setup lang="ts">
  interface EventRecord {
    id: string
    title: string
    category: string
    description: string | null
    date: string | Date
    location: string
    status: 'Draft' | 'Published'
    registrationUrl: string | null
  }

  interface EventForm {
    title: string
    category: string
    description: string
    date: string
    location: string
    status: 'Draft' | 'Published'
    registrationUrl: string
  }

  const toast = useToast()
  const {
    data: events,
    pending,
    error,
    refresh,
  } = await useFetch<EventRecord[]>('/api/admin/events')
  const saving = ref(false)
  const editingId = ref<string | null>(null)
  const form = reactive<EventForm>(emptyForm())

  function emptyForm(): EventForm {
    return {
      title: '',
      category: 'Community',
      description: '',
      date: '',
      location: '',
      status: 'Draft',
      registrationUrl: '',
    }
  }

  function dateInputValue(value: string | Date) {
    const date = new Date(value)
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    return localDate.toISOString().slice(0, 16)
  }

  function displayDate(value: string | Date) {
    return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  }

  function editEvent(record: EventRecord) {
    editingId.value = record.id
    Object.assign(form, {
      title: record.title,
      category: record.category,
      description: record.description ?? '',
      date: dateInputValue(record.date),
      location: record.location,
      status: record.status,
      registrationUrl: record.registrationUrl ?? '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    editingId.value = null
    Object.assign(form, emptyForm())
  }

  async function saveEvent() {
    saving.value = true
    try {
      await $fetch(editingId.value ? `/api/admin/events/${editingId.value}` : '/api/admin/events', {
        method: editingId.value ? 'PUT' : 'POST',
        body: { ...form, date: new Date(form.date).toISOString() },
      })
      toast.add({ title: editingId.value ? 'Event updated' : 'Event created', color: 'success' })
      resetForm()
      await refresh()
    } catch (err: unknown) {
      toast.add({
        title: 'Could not save event',
        description: err instanceof Error ? err.message : 'Please try again.',
        color: 'error',
      })
    } finally {
      saving.value = false
    }
  }

  async function deleteEvent(record: EventRecord) {
    if (!window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return

    try {
      await $fetch(`/api/admin/events/${record.id}`, { method: 'DELETE' })
      if (editingId.value === record.id) resetForm()
      toast.add({ title: 'Event deleted', color: 'success' })
      await refresh()
    } catch (err: unknown) {
      toast.add({
        title: 'Could not delete event',
        description: err instanceof Error ? err.message : 'Please try again.',
        color: 'error',
      })
    }
  }
</script>

<template>
  <div class="space-y-8">
    <section class="border-b border-line pb-6">
      <h2 class="font-serif text-2xl font-bold text-forest-deep">Events</h2>
      <p class="mt-1 text-sm text-ink-muted">
        Create and manage events shown on the public website.
      </p>
    </section>

    <form
      class="grid gap-4 rounded-lg border border-line bg-cream-light p-5 md:grid-cols-2"
      @submit.prevent="saveEvent"
    >
      <h3 class="font-semibold text-forest-deep md:col-span-2">
        {{ editingId ? 'Edit event' : 'Create event' }}
      </h3>

      <UFormField label="Title" required>
        <UInput v-model="form.title" required maxlength="200" class="w-full" />
      </UFormField>
      <UFormField label="Category" required>
        <UInput v-model="form.category" required maxlength="80" class="w-full" />
      </UFormField>
      <UFormField label="Date and time" required>
        <UInput v-model="form.date" type="datetime-local" required class="w-full" />
      </UFormField>
      <UFormField label="Location" required>
        <UInput v-model="form.location" required maxlength="300" class="w-full" />
      </UFormField>
      <UFormField label="Registration link" class="md:col-span-2">
        <UInput
          v-model="form.registrationUrl"
          type="url"
          placeholder="https://..."
          class="w-full"
        />
      </UFormField>
      <UFormField label="Description" class="md:col-span-2">
        <UTextarea v-model="form.description" :rows="4" maxlength="5000" class="w-full" />
      </UFormField>
      <UFormField label="Visibility">
        <select
          v-model="form.status"
          class="w-full rounded-md border border-line bg-cream px-3 py-2 text-sm text-ink"
        >
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>
      </UFormField>
      <div class="flex items-end gap-2">
        <UButton type="submit" :loading="saving" :disabled="!form.date">
          {{ editingId ? 'Save changes' : 'Create event' }}
        </UButton>
        <UButton
          v-if="editingId"
          type="button"
          color="neutral"
          variant="outline"
          @click="resetForm"
        >
          Cancel
        </UButton>
      </div>
    </form>

    <section>
      <div class="mb-4 flex items-center justify-between">
        <h3 class="font-semibold text-forest-deep">All events</h3>
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-refresh-cw"
          :loading="pending"
          @click="refresh()"
        >
          Refresh
        </UButton>
      </div>

      <p v-if="error" class="py-6 text-sm text-error">Events could not be loaded.</p>
      <p v-else-if="pending && !events" class="py-6 text-sm text-ink-muted">Loading events...</p>
      <p v-else-if="!events?.length" class="py-6 text-sm text-ink-muted">No events yet.</p>

      <ul v-else class="divide-y divide-line border-y border-line">
        <li
          v-for="record in events"
          :key="record.id"
          class="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h4 class="font-semibold text-forest-deep">{{ record.title }}</h4>
              <UBadge
                :color="record.status === 'Published' ? 'success' : 'neutral'"
                variant="subtle"
              >
                {{ record.status }}
              </UBadge>
              <span class="text-xs text-ink-muted">{{ record.category }}</span>
            </div>
            <p class="mt-1 text-sm text-ink-muted">
              {{ displayDate(record.date) }} · {{ record.location }}
            </p>
          </div>
          <div class="flex shrink-0 gap-2">
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-pencil"
              aria-label="Edit event"
              @click="editEvent(record)"
            />
            <UButton
              color="error"
              variant="outline"
              icon="i-lucide-trash-2"
              aria-label="Delete event"
              @click="deleteEvent(record)"
            />
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
