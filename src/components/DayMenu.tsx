import type { MarathonDay } from '../types'
import { formatDayMonth, relativeDayName, weekNumber } from '../lib/format'
import { MealBlock } from './MealBlock'

interface DayMenuProps {
  day: MarathonDay
  date: Date
  today: Date
  isDone: boolean
}

export function DayMenu({ day, date, today, isDone }: DayMenuProps) {
  return (
    <article className="day" aria-labelledby="day-heading" data-done={isDone || undefined}>
      <header className="day__header">
        <h2 id="day-heading" className="day__number">
          <span className="visually-hidden">День </span>
          {day.number}
        </h2>
        <p className="day__meta">
          <span className="day__weekday">{relativeDayName(date, today)}</span>
          <span>{formatDayMonth(date)}</span>
          <span>{isDone ? 'виконано' : `тиждень ${weekNumber(day.number)}`}</span>
        </p>
      </header>

      {day.added && (
        <p className="added-note">
          Цього дня у скриншотах немає. Меню складене за зразком сусідніх днів.
        </p>
      )}

      {day.meals.length === 0 ? (
        <p className="day__empty">
          Меню на цей день у скриншотах не збереглося. Візьми будь-який схожий день цього тижня.
        </p>
      ) : (
        day.meals.map((meal, index) => <MealBlock key={`${meal.type}-${index}`} meal={meal} />)
      )}
    </article>
  )
}
