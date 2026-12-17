import type { CSSProperties } from 'react'
import type { MarathonDay } from '../types'
import { dateOfMarathonDay, mondayIndex, type ISODate } from '../lib/dates'
import { WEEKDAYS_SHORT, formatDayMonth, weekdayName } from '../lib/format'

interface DayPickerProps {
  days: MarathonDay[]
  start: ISODate
  todayNumber: number
  selected: number
  doneDays: ReadonlySet<number>
  onSelect: (dayNumber: number) => void
}

/**
 * Календар марафону. Стовпці — справжні дні тижня, тому перший день
 * зсувається у стовпець того дня тижня, коли людина стартувала.
 */
export function DayPicker({
  days,
  start,
  todayNumber,
  selected,
  doneDays,
  onSelect,
}: DayPickerProps) {
  const firstColumn = mondayIndex(dateOfMarathonDay(start, 1)) + 1

  return (
    <nav className="day-picker" aria-label="Дні марафону">
      {WEEKDAYS_SHORT.map((weekday) => (
        <span key={weekday} className="day-picker__weekday" aria-hidden="true">
          {weekday}
        </span>
      ))}

      {days.map((day, index) => {
        const date = dateOfMarathonDay(start, day.number)
        const isEmpty = day.meals.length === 0
        const isDone = doneDays.has(day.number)
        const isToday = day.number === todayNumber
        const style: CSSProperties | undefined =
          index === 0 ? { gridColumnStart: firstColumn } : undefined

        const details = [
          `${weekdayName(date).toLowerCase()} ${formatDayMonth(date)}`,
          isToday && 'сьогодні',
          isDone && 'виконано',
          isEmpty && 'меню немає',
          day.added && 'меню додане',
        ].filter(Boolean)

        return (
          <button
            key={day.number}
            type="button"
            className="day-picker__day"
            style={style}
            data-empty={isEmpty || undefined}
            data-added={day.added || undefined}
            data-done={isDone || undefined}
            data-today={isToday || undefined}
            data-past={day.number < todayNumber || undefined}
            aria-current={day.number === selected ? 'date' : undefined}
            aria-label={`День ${day.number}, ${details.join(', ')}`}
            onClick={() => onSelect(day.number)}
          >
            {day.number}
            {isDone && <CheckIcon className="day-picker__check" />}
          </button>
        )
      })}
    </nav>
  )
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
