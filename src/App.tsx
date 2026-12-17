import { useState } from 'react'
import { MarathonView } from './components/MarathonView'
import { StartSetup } from './components/StartSetup'
import { ThemeToggle } from './components/ThemeToggle'
import { useProgress } from './hooks/useProgress'
import { useToday } from './hooks/useToday'
import { fromISODate, marathonDayOn } from './lib/dates'
import { formatDayMonth } from './lib/format'
import { marathon } from './mocks/marathon'

function App() {
  const today = useToday()
  const { progress, source, saveState, update } = useProgress()
  const [isEditingStart, setIsEditingStart] = useState(false)

  const start = progress?.startDate ?? null
  // Set зручніший для перевірок, але зберігаємо масив: JSON не вміє Set.
  const doneDays = new Set<number>(progress?.doneDays)

  const toggleDone = (dayNumber: number) => {
    update((current) => ({
      ...current,
      doneDays: current.doneDays.includes(dayNumber)
        ? current.doneDays.filter((n) => n !== dayNumber)
        : [...current.doneDays, dayNumber].sort((a, b) => a - b),
    }))
  }

  const changeStart = (startDate: string) => {
    // Відмітки на днях, які з новою датою ще не настали, більше не мають сенсу.
    const todayNumber = marathonDayOn(startDate, today)
    update((current) => ({
      ...current,
      startDate,
      doneDays: current.doneDays.filter((n) => n <= todayNumber),
    }))
    setIsEditingStart(false)
  }

  let content
  if (progress === null) {
    content = <p className="loading">Завантажую прогрес…</p>
  } else if (start === null || isEditingStart) {
    content = (
      <StartSetup
        today={today}
        durationDays={marathon.durationDays}
        current={start ?? undefined}
        onConfirm={changeStart}
        onCancel={start ? () => setIsEditingStart(false) : undefined}
      />
    )
  } else {
    content = (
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
    )
  }

  return (
    <div className="page">
      <header className="masthead">
        <h1 className="masthead__title">{marathon.title}</h1>
        <div className="masthead__tools">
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
          <ThemeToggle />
        </div>
      </header>

      {saveState === 'error' && (
        <p className="save-error" role="alert">
          Не вдалося зберегти прогрес. Перевір, що запущено npm run dev, і відміть ще раз.
        </p>
      )}

      {content}

      <footer className="footer">
        {progress !== null && (
          <p>
            {source === 'file'
              ? 'Прогрес зберігається у файлі data/progress.json.'
              : 'Сервера немає, тож прогрес зберігається лише в цьому браузері.'}
          </p>
        )}
        <p>Навчальний проєкт, не медична порада. Перед зміною харчування порадься з лікарем.</p>
      </footer>
    </div>
  )
}

export default App
