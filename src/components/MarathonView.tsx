import { useEffect, useState } from 'react'
import type { Marathon } from '../types'
import { dateOfMarathonDay, marathonDayOn, type ISODate } from '../lib/dates'
import { formatDayMonth, pluralDays } from '../lib/format'
import { CheckIcon, DayPicker } from './DayPicker'
import { DayMenu } from './DayMenu'
import { ProgressBar } from './ProgressBar'

interface MarathonViewProps {
  marathon: Marathon
  start: ISODate
  today: Date
  doneDays: ReadonlySet<number>
  onToggleDone: (dayNumber: number) => void
}

export function MarathonView({
  marathon,
  start,
  today,
  doneDays,
  onToggleDone,
}: MarathonViewProps) {
  const lastDay = marathon.durationDays
  const todayNumber = marathonDayOn(start, today)
  const clamp = (n: number) => Math.min(Math.max(n, 1), lastDay)

  // Відкриваємо сьогоднішній день. До старту — перший, після фінішу — останній.
  const [selectedDay, setSelectedDay] = useState(() => clamp(todayNumber))
  const day = marathon.days[selectedDay - 1]
  const date = dateOfMarathonDay(start, selectedDay)
  const isDone = doneDays.has(selectedDay)
  const isFuture = selectedDay > todayNumber

  const stepAndReveal = (step: number) => {
    setSelectedDay(clamp(selectedDay + step))
    document.getElementById('day-heading')?.scrollIntoView({ block: 'start' })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target instanceof HTMLInputElement) return
      if (event.key === 'ArrowLeft') setSelectedDay((current) => Math.max(current - 1, 1))
      if (event.key === 'ArrowRight') setSelectedDay((current) => Math.min(current + 1, lastDay))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lastDay])

  return (
    <>
      <ProgressBar done={doneDays.size} elapsed={todayNumber} total={lastDay} />

      <Status
        todayNumber={todayNumber}
        lastDay={lastDay}
        doneCount={doneDays.size}
        startDate={dateOfMarathonDay(start, 1)}
        finishDate={dateOfMarathonDay(start, lastDay)}
        canJumpToToday={todayNumber >= 1 && todayNumber <= lastDay && selectedDay !== todayNumber}
        onJumpToToday={() => setSelectedDay(todayNumber)}
      />

      <DayPicker
        days={marathon.days}
        start={start}
        todayNumber={todayNumber}
        selected={selectedDay}
        doneDays={doneDays}
        onSelect={setSelectedDay}
      />

      {/* key скидає стан рецептів, коли змінюється день */}
      <DayMenu key={day.number} day={day} date={date} today={today} isDone={isDone} />

      <nav className="day-bar" aria-label="День">
        <button
          type="button"
          className="day-bar__step"
          aria-label="Попередній день"
          disabled={selectedDay === 1}
          onClick={() => stepAndReveal(-1)}
        >
          <ChevronIcon direction="left" />
        </button>

        <button
          type="button"
          className="day-bar__done"
          aria-pressed={isDone}
          disabled={isFuture}
          onClick={() => onToggleDone(selectedDay)}
        >
          <span className="day-bar__box" aria-hidden="true">
            {isDone && <CheckIcon />}
          </span>
          {isFuture ? 'Ще попереду' : 'День виконано'}
        </button>

        <button
          type="button"
          className="day-bar__step"
          aria-label="Наступний день"
          disabled={selectedDay === lastDay}
          onClick={() => stepAndReveal(1)}
        >
          <ChevronIcon direction="right" />
        </button>
      </nav>
    </>
  )
}

interface StatusProps {
  todayNumber: number
  lastDay: number
  doneCount: number
  startDate: Date
  finishDate: Date
  canJumpToToday: boolean
  onJumpToToday: () => void
}

function Status({
  todayNumber,
  lastDay,
  doneCount,
  startDate,
  finishDate,
  canJumpToToday,
  onJumpToToday,
}: StatusProps) {
  let text: string
  if (todayNumber < 1) {
    text = `До старту ${pluralDays(1 - todayNumber)}, ${formatDayMonth(startDate)}. Поки можна роздивитися меню.`
  } else if (todayNumber > lastDay) {
    text = `Марафон завершився ${formatDayMonth(finishDate)}. Виконано ${doneCount} з ${lastDay}.`
  } else {
    text = `Сьогодні ${todayNumber}-й день. Виконано ${doneCount} з ${lastDay}.`
  }

  return (
    <div className="status">
      <p className="status__text">{text}</p>
      {canJumpToToday && (
        <button type="button" className="status__today" onClick={onJumpToToday}>
          До сьогодні
        </button>
      )}
    </div>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
