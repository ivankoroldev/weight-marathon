import { useEffect, useState } from 'react'
import { DayMenu } from './components/DayMenu'
import { DayPicker } from './components/DayPicker'
import { marathon } from './mocks/marathon'

const lastDay = marathon.durationDays

function App() {
  const [selectedDay, setSelectedDay] = useState(1)
  // Обчислюємо під час рендеру, а не тримаємо в окремому стані: це похідне значення.
  const day = marathon.days[selectedDay - 1]

  const goTo = (dayNumber: number) => {
    setSelectedDay(Math.min(Math.max(dayNumber, 1), lastDay))
  }

  const stepAndReveal = (step: number) => {
    goTo(selectedDay + step)
    document.getElementById('day-heading')?.scrollIntoView({ block: 'start' })
  }

  // Ефект тут доречний: підписка на подію браузера поза React.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowLeft') setSelectedDay((current) => Math.max(current - 1, 1))
      if (event.key === 'ArrowRight') setSelectedDay((current) => Math.min(current + 1, lastDay))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="page">
      <header className="masthead">
        <h1 className="masthead__title">{marathon.title}</h1>
        <p className="masthead__length">{marathon.durationDays} днів</p>
      </header>

      <DayPicker days={marathon.days} selected={selectedDay} onSelect={goTo} />

      {/* key скидає стан рецептів, коли змінюється день */}
      <DayMenu key={day.number} day={day} />

      <nav className="pager" aria-label="Перемикання днів">
        <button type="button" disabled={selectedDay === 1} onClick={() => stepAndReveal(-1)}>
          Попередній день
        </button>
        <button type="button" disabled={selectedDay === lastDay} onClick={() => stepAndReveal(1)}>
          Наступний день
        </button>
      </nav>

      <p className="disclaimer">
        Навчальний проєкт, не медична порада. Перед зміною харчування порадься з лікарем.
      </p>
    </div>
  )
}

export default App
