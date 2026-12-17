import { useEffect, useRef, useState } from 'react'
import type { Progress } from '../types'
import { loadProgress, saveProgress, type ProgressSource } from '../lib/progressApi'

type SaveState = 'idle' | 'saving' | 'error'

/**
 * Прогрес марафону: завантажується з API один раз, а зберігається після кожної зміни.
 *
 * Оновлення «оптимістичне»: інтерфейс змінюється одразу, а запит іде у фоні.
 * Якщо збереження не вдалося, показуємо помилку, але відмітку не відкочуємо —
 * для тестового файлу цього досить; з бекендом тут з'явиться повтор запиту.
 */
export function useProgress() {
  const [progress, setProgress] = useState<Progress | null>(null)
  const [source, setSource] = useState<ProgressSource>('file')
  const [saveState, setSaveState] = useState<SaveState>('idle')
  // Черга збережень: кожен PUT чекає попередній, щоб старіші дані не перезаписали новіші.
  const queue = useRef<Promise<unknown>>(Promise.resolve())

  // Завантаження — це синхронізація із зовнішньою системою, тому ефект.
  // AbortController скасовує запит, якщо компонент зник (і в StrictMode, де ефект запускається двічі).
  useEffect(() => {
    const controller = new AbortController()
    loadProgress(controller.signal)
      .then((result) => {
        setProgress(result.progress)
        setSource(result.source)
      })
      .catch(() => {
        // Скасований запит: нічого не робимо.
      })
    return () => controller.abort()
  }, [])

  // Збереження — наслідок дії людини, тому воно в обробнику, а не в ефекті.
  const update = (change: (current: Progress) => Progress) => {
    if (!progress) return
    const next = change(progress)
    setProgress(next)
    setSaveState('saving')

    queue.current = queue.current
      .then(() => saveProgress(next, source))
      .then(() => setSaveState('idle'))
      .catch(() => setSaveState('error'))
  }

  return { progress, source, saveState, update }
}
