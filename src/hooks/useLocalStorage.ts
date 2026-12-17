import { useEffect, useState } from 'react'

/**
 * useState, який переживає перезавантаження сторінки.
 * У Vue це був би ref + watch, що пише в localStorage; тут — useState + useEffect.
 * `isValid` захищає від зламаних або старих даних у сховищі.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
) {
  // Функція в useState виконується лише на першому рендері (ліниве початкове значення).
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return initialValue
      const parsed: unknown = JSON.parse(raw)
      return isValid(parsed) ? parsed : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Приватний режим або переповнене сховище: просто не зберігаємо.
    }
  }, [key, value])

  return [value, setValue] as const
}
