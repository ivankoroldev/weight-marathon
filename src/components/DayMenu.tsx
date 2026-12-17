import type { MarathonDay } from '../types'
import { weekNumber, weekdayName } from '../lib/format'
import { MealBlock } from './MealBlock'

export function DayMenu({ day }: { day: MarathonDay }) {
  return (
    <article className="day" aria-labelledby="day-heading">
      <header className="day__header">
        <h2 id="day-heading" className="day__number">
          <span className="visually-hidden">День </span>
          {day.number}
        </h2>
        <p className="day__meta">
          <span className="day__weekday">{weekdayName(day.number)}</span>
          <span>тиждень {weekNumber(day.number)}</span>
        </p>
      </header>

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
