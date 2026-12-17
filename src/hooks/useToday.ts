import { useEffect, useState } from 'react'
import { toISODate } from '../lib/dates'

/**
 * Сьогоднішня дата, яка оновлюється, коли людина повертається у вкладку.
 * На телефоні сторінка може висіти відкритою кілька днів, і «сьогодні» має зсунутися.
 */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date())

  useEffect(() => {
    const refresh = () => {
      const now = new Date()
      // Оновлюємо стан лише коли змінився календарний день, щоб не рендерити зайве.
      setToday((current) => (toISODate(current) === toISODate(now) ? current : now))
    }
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    const timer = window.setInterval(refresh, 60_000)
    return () => {
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      window.clearInterval(timer)
    }
  }, [])

  return today
}
