import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Тема — це налаштування пристрою, а не прогрес, тому вона лишається в localStorage.
const STORAGE_KEY = 'weight-marathon:theme'
const darkQuery = '(prefers-color-scheme: dark)'

function readSaved(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

/**
 * Початкову тему вже поставив скрипт в index.html (атрибут data-theme на <html>),
 * тут ми її лише читаємо і перемикаємо.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Поки людина сама не вибрала тему, слідуємо за системою (наприклад, нічний режим телефона).
  useEffect(() => {
    const query = window.matchMedia(darkQuery)
    const onChange = () => {
      if (readSaved() === null) setTheme(query.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Без сховища тема просто не запам'ятається.
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
