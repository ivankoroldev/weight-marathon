/**
 * Дати марафону зберігаємо рядком 'YYYY-MM-DD' у локальному часі людини.
 * Так немає зсуву через часові пояси, який дає new Date('2026-12-17') (це UTC).
 */
export type ISODate = string

const DAY_MS = 24 * 60 * 60 * 1000

export function toISODate(date: Date): ISODate {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromISODate(value: ISODate): Date {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isISODate(value: unknown): value is ISODate {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/** Різниця в календарних днях. Через UTC, щоб перехід на літній час не з'їв годину. */
export function daysBetween(from: Date, to: Date): number {
  const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())
  const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.round((b - a) / DAY_MS)
}

/** Номер дня марафону для дати: 1 у день старту, 0 і менше до старту. */
export function marathonDayOn(start: ISODate, date: Date): number {
  return daysBetween(fromISODate(start), date) + 1
}

export function dateOfMarathonDay(start: ISODate, dayNumber: number): Date {
  return addDays(fromISODate(start), dayNumber - 1)
}

/** 0 — понеділок, 6 — неділя. У JS getDay() починає з неділі. */
export function mondayIndex(date: Date): number {
  return (date.getDay() + 6) % 7
}

export function nextMonday(from: Date): Date {
  const shift = 7 - mondayIndex(from)
  return addDays(from, shift)
}
