const relativeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 60 * 60 * 24 * 365],
  ['month', 60 * 60 * 24 * 30],
  ['week', 60 * 60 * 24 * 7],
  ['day', 60 * 60 * 24],
  ['hour', 60 * 60],
  ['minute', 60],
]

const DURATION_UNITS = [
  ['day', 60 * 60 * 24],
  ['hour', 60 * 60],
  ['minute', 60],
] as const

/** "3 hours ago", "yesterday", "just now". */
export function formatRelativeTime(isoDate: string, now: Date = new Date()): string {
  const seconds = Math.round((new Date(isoDate).getTime() - now.getTime()) / 1000)

  for (const [unit, unitSeconds] of UNITS) {
    if (Math.abs(seconds) >= unitSeconds) {
      return relativeFormatter.format(Math.round(seconds / unitSeconds), unit)
    }
  }

  return 'just now'
}

/** How long ago something started: "3 days", "5 hours", "less than a minute". */
export function formatDuration(isoDate: string, now: Date = new Date()): string {
  const seconds = (now.getTime() - new Date(isoDate).getTime()) / 1000

  for (const [unit, unitSeconds] of DURATION_UNITS) {
    if (seconds >= unitSeconds) {
      return new Intl.NumberFormat('en', { style: 'unit', unit, unitDisplay: 'long' }).format(
        Math.floor(seconds / unitSeconds),
      )
    }
  }

  return 'less than a minute'
}

/** "20 Dec 2026, 21:15" in the user's locale. */
export function formatDateTime(isoDate: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(isoDate),
  )
}
