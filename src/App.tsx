import { useState } from 'react'
import { MarathonView } from './components/MarathonView'
import { StartSetup } from './components/StartSetup'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useToday } from './hooks/useToday'
import { fromISODate, isISODate, marathonDayOn, type ISODate } from './lib/dates'
import { formatDayMonth } from './lib/format'
import { marathon } from './mocks/marathon'

const isStart = (value: unknown): value is ISODate | null => value === null || isISODate(value)
const isDayList = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((n) => Number.isInteger(n))

function App() {
  const today = useToday()
  const [start, setStart] = useLocalStorage<ISODate | null>('weight-marathon:start', null, isStart)
  const [doneList, setDoneList] = useLocalStorage<number[]>(
    'weight-marathon:done-days',
    [],
    isDayList,
  )
  const [isEditingStart, setIsEditingStart] = useState(false)

  // Set зручніший для перевірок, але в сховище кладемо масив: JSON не вміє Set.
  const doneDays = new Set(doneList)

  const toggleDone = (dayNumber: number) => {
    setDoneList((current) =>
      current.includes(dayNumber)
        ? current.filter((n) => n !== dayNumber)
        : [...current, dayNumber].sort((a, b) => a - b),
    )
  }

  return (
    <div className="page">
      <header className="masthead">
        <h1 className="masthead__title">{marathon.title}</h1>
        {start !== null && !isEditingStart && (
          <button
            type="button"
            className="masthead__start"
            aria-label={`Змінити дату старту, зараз ${formatDayMonth(fromISODate(start))}`}
            onClick={() => setIsEditingStart(true)}
          >
            з {formatDayMonth(fromISODate(start))}
          </button>
        )}
      </header>

      {start === null || isEditingStart ? (
        <StartSetup
          today={today}
          durationDays={marathon.durationDays}
          current={start ?? undefined}
          onConfirm={(value) => {
            setStart(value)
            // Відмітки на днях, які з новою датою ще не настали, більше не мають сенсу.
            const todayNumber = marathonDayOn(value, today)
            setDoneList((current) => current.filter((n) => n <= todayNumber))
            setIsEditingStart(false)
          }}
          onCancel={start ? () => setIsEditingStart(false) : undefined}
        />
      ) : (
        // key: коли змінюється дата старту, MarathonView монтується наново
        // і відкриває новий «сьогоднішній» день.
        <MarathonView
          key={start}
          marathon={marathon}
          start={start}
          today={today}
          doneDays={doneDays}
          onToggleDone={toggleDone}
        />
      )}

      <p className="disclaimer">
        Навчальний проєкт, не медична порада. Перед зміною харчування порадься з лікарем.
      </p>
    </div>
  )
}

export default App
