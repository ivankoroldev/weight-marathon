import type { Amount, MealType, Unit } from '../types'

const WEEKDAYS = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П’ятниця', 'Субота', 'Неділя']
export const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']

/** Марафон стартує в понеділок, тому день 1 — понеділок. */
export function weekdayName(dayNumber: number): string {
  return WEEKDAYS[(dayNumber - 1) % 7]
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

const pluralRules = new Intl.PluralRules('uk-UA')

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
