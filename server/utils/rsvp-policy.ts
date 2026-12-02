export function hasRsvpCapacity(capacity: number | null, confirmedCount: number) {
  return capacity === null || confirmedCount < capacity
}

export function normalizeRsvpEmail(email: string) {
  return email.trim().toLowerCase()
}
