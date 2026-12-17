import { useId, useState } from 'react'
import { addDays, fromISODate, nextMonday, toISODate, type ISODate } from '../lib/dates'
import { formatDayMonth, pluralDays, weekdayName } from '../lib/format'

interface StartSetupProps {
  today: Date
  durationDays: number
  /** Поточна дата старту, якщо людина її змінює. */
  current?: ISODate
  onConfirm: (start: ISODate) => void
  onCancel?: () => void
}

interface Preset {
  label: string
  date: ISODate
}

function presetsFor(today: Date): Preset[] {
  const tomorrow = addDays(today, 1)
  const monday = nextMonday(today)
  const presets: Preset[] = [
    { label: 'Сьогодні', date: toISODate(today) },
    { label: 'Завтра', date: toISODate(tomorrow) },
  ]
  // У неділю «завтра» і «понеділок» — той самий день, другу кнопку не показуємо.
  if (toISODate(monday) !== toISODate(tomorrow)) {
    presets.push({ label: 'З понеділка', date: toISODate(monday) })
  }
  return presets
}

export function StartSetup({ today, durationDays, current, onConfirm, onCancel }: StartSetupProps) {
  const [start, setStart] = useState<ISODate>(current ?? toISODate(today))
  const dateInputId = useId()
  const presets = presetsFor(today)
  const startDate = fromISODate(start)
  const finishDate = addDays(startDate, durationDays - 1)

  return (
    <form
      className="setup"
      onSubmit={(event) => {
        event.preventDefault()
        onConfirm(start)
      }}
    >
      <h2 className="setup__question">Коли починаєш?</h2>
      <p className="setup__lead">
        Меню розписане на {pluralDays(durationDays)}. Від дати старту рахуємо, який сьогодні день, а
        ти відмічаєш пройдені.
      </p>

      <fieldset className="setup__presets">
        <legend className="visually-hidden">Швидкий вибір</legend>
        {presets.map((preset) => {
          const date = fromISODate(preset.date)
          return (
            <label key={preset.date} className="setup__preset">
              <input
                type="radio"
                name="start-preset"
                value={preset.date}
                checked={start === preset.date}
                onChange={() => setStart(preset.date)}
              />
              <span className="setup__preset-label">{preset.label}</span>
              <span className="setup__preset-date">
                {weekdayName(date)}, {formatDayMonth(date)}
              </span>
            </label>
          )
        })}
      </fieldset>

      <div className="setup__custom">
        <label htmlFor={dateInputId}>Або інша дата</label>
        <input
          id={dateInputId}
          type="date"
          required
          value={start}
          onChange={(event) => event.target.value && setStart(event.target.value)}
        />
        <p className="setup__hint">Уже почав раніше? Вибери дату в минулому.</p>
      </div>

      <p className="setup__summary" aria-live="polite">
        {formatDayMonth(startDate)} – {formatDayMonth(finishDate)}
      </p>

      <div className="setup__actions">
        {onCancel && (
          <button type="button" className="button" onClick={onCancel}>
            Скасувати
          </button>
        )}
        <button type="submit" className="button button--primary">
          {current ? 'Зберегти' : 'Почати марафон'}
        </button>
      </div>
    </form>
  )
}
