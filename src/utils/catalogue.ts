// The schema uses PostgreSQL integer identities. Reject invalid/overflow routes
// locally so they cannot produce a misleading database request error.
export function isCategoryId(id: string): boolean {
  return /^[1-9]\d*$/.test(id) && Number(id) <= 2147483647;
}

// This cell is presentation data only; it is never counted or sent to Supabase.
export function padGrid<T>(items: T[]): (T | null)[] {
  return items.length % 2 === 1 ? [...items, null] : items;
}
