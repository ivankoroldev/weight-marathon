import type { MarathonDay } from '../types'
import { WEEKDAYS_SHORT, weekdayName } from '../lib/format'

interface DayPickerProps {
  days: MarathonDay[]
  selected: number
  onSelect: (dayNumber: number) => void
}

/** Сітка 7 × N: марафон іде тижнями з понеділка, тож стовпці — дні тижня. */
export function DayPicker({ days, selected, onSelect }: DayPickerProps) {
  return (
    <nav className="day-picker" aria-label="Дні марафону">
      {WEEKDAYS_SHORT.map((weekday) => (
        <span key={weekday} className="day-picker__weekday" aria-hidden="true">
          {weekday}
        </span>
      ))}

      {days.map((day) => {
        const isEmpty = day.meals.length === 0
        const isSelected = day.number === selected

        return (
          <button
            key={day.number}
            type="button"
            className="day-picker__day"
            data-empty={isEmpty || undefined}
            aria-current={isSelected ? 'date' : undefined}
            aria-label={`День ${day.number}, ${weekdayName(day.number)}${isEmpty ? ', меню немає' : ''}`}
            onClick={() => onSelect(day.number)}
          >
            {day.number}
          </button>
        )
      })}
    </nav>
  )
}
