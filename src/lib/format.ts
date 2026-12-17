import type { Amount, MealType, Unit } from '../types'
import { daysBetween, mondayIndex } from './dates'

const pluralRules = new Intl.PluralRules('uk-UA')

const WEEKDAYS = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П’ятниця', 'Субота', 'Неділя']
export const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']

export function weekdayName(date: Date): string {
  return WEEKDAYS[mondayIndex(date)]
}

const dayMonthFormat = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long' })

/** «17 грудня» */
export function formatDayMonth(date: Date): string {
  return dayMonthFormat.format(date)
}

/** «Сьогодні», «Завтра», «Вчора» або назва дня тижня. */
export function relativeDayName(date: Date, today: Date): string {
  const diff = daysBetween(today, date)
  if (diff === 0) return 'Сьогодні'
  if (diff === 1) return 'Завтра'
  if (diff === -1) return 'Вчора'
  return weekdayName(date)
}

/** «1 день», «3 дні», «5 днів» */
export function pluralDays(count: number): string {
  const rule = pluralRules.select(count)
  const word = rule === 'one' ? 'день' : rule === 'few' ? 'дні' : 'днів'
  return `${count} ${word}`
}

export function weekNumber(dayNumber: number): number {
  return Math.ceil(dayNumber / 7)
}

const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'Сніданок',
  snack: 'Перекус',
  lunch: 'Обід',
  dinner: 'Вечеря',
}

export function mealLabel(type: MealType): string {
  return MEAL_LABELS[type]
}

const numberFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 })

// Скорочення (г, мл, шт) не змінюються, а слова — так: 1 скибка, 2 скибки, 5 скибок.
const UNIT_FORMS: Partial<Record<Unit, [one: string, few: string, many: string]>> = {
  скибка: ['скибка', 'скибки', 'скибок'],
  банка: ['банка', 'банки', 'банок'],
}

function unitFor(unit: Unit, value: number): string {
  const forms = UNIT_FORMS[unit]
  if (!forms) return unit
  const rule = pluralRules.select(value)
  return rule === 'one' ? forms[0] : rule === 'few' ? forms[1] : forms[2]
}

export function formatAmount({ value, max, unit }: Amount): string {
  const number = value === 0.5 ? '½' : numberFormat.format(value)
  const range = max ? `${number}–${numberFormat.format(max)}` : number
  return `${range} ${unitFor(unit, max ?? value)}`
}
