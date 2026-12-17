import type { CSSProperties } from 'react'

interface ProgressBarProps {
  done: number
  /** Скільки днів уже минуло, включно з сьогодні. */
  elapsed: number
  total: number
}

/**
 * Дві смуги в одній доріжці: огіркова — виконані дні, тьмяна під нею — дні, що вже минули.
 * Різниця між ними показує пропущені дні, не соромлячи за них.
 */
export function ProgressBar({ done, elapsed, total }: ProgressBarProps) {
  const share = (n: number) => `${(Math.min(Math.max(n, 0), total) / total) * 100}%`

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="Виконані дні"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`Виконано ${done} з ${total}`}
    >
      <span className="progress__elapsed" style={{ '--share': share(elapsed) } as CSSProperties} />
      <span className="progress__done" style={{ '--share': share(done) } as CSSProperties} />
    </div>
  )
}
