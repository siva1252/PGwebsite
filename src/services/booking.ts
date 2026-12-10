/**
 * Date helpers for stay bookings and site visits. Dates travel as
 * `YYYY-MM-DD` strings (what `<input type="date">` uses) in local time.
 */

export type BookingMode = 'stay' | 'visit'

/** What the hero bar or a room card hands to the booking form. */
export type BookingPrefill = {
  mode: BookingMode
  roomId?: string
  checkIn?: string
  checkOut?: string
  /** Changes on every request so the same values can be applied twice. */
  nonce: number
}

/** Visit slots offered each day, as 24-hour start times. */
export const VISIT_SLOTS = [10, 11, 12, 14, 15, 16, 17, 18] as const

export const slotLabel = (hour: number) => {
  const suffix = hour >= 12 ? 'PM' : 'AM'
  const twelve = hour % 12 === 0 ? 12 : hour % 12
  return `${twelve}:00 ${suffix}`
}

const pad = (value: number) => String(value).padStart(2, '0')

export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const parseIsoDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const todayIso = () => toIsoDate(new Date())

export const addDays = (value: string, days: number) => {
  const date = parseIsoDate(value)
  date.setDate(date.getDate() + days)
  return toIsoDate(date)
}

/** "12 Dec 2026" */
export const formatDate = (value: string) =>
  parseIsoDate(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/** "3 months 5 days", "1 month", "12 days" — how long a stay runs. */
export function stayLength(checkIn: string, checkOut: string) {
  const start = parseIsoDate(checkIn)
  const end = parseIsoDate(checkOut)
  if (end <= start) return null

  let months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth()
  const anchor = new Date(start)
  anchor.setMonth(start.getMonth() + months)
  if (anchor > end) {
    months -= 1
    anchor.setMonth(start.getMonth() + months)
  }
  const days = Math.round((end.getTime() - anchor.getTime()) / 86_400_000)

  const parts = []
  if (months) parts.push(`${months} month${months === 1 ? '' : 's'}`)
  if (days) parts.push(`${days} day${days === 1 ? '' : 's'}`)
  return parts.join(' ')
}

/** A slot is past when the visit is today and its hour has already started. */
export const isSlotPast = (date: string, hour: number) =>
  date === todayIso() && new Date().getHours() >= hour
