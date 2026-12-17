import type { Progress } from '../types'
import { isISODate } from './dates'

/**
 * Звідки береться прогрес:
 * - 'file'    — дев-сервер Vite, файл data/progress.json (див. server/progressApi.ts);
 * - 'browser' — запасний варіант, коли API немає (наприклад, статичний деплой на Vercel).
 */
export type ProgressSource = 'file' | 'browser'

const API_URL = '/api/progress'
const FALLBACK_KEY = 'weight-marathon:progress'

export const EMPTY_PROGRESS: Progress = { startDate: null, doneDays: [], updatedAt: null }

export function isProgress(value: unknown): value is Progress {
  if (typeof value !== 'object' || value === null) return false
  const { startDate, doneDays } = value as Record<string, unknown>
  return (
    (startDate === null || isISODate(startDate)) &&
    Array.isArray(doneDays) &&
    doneDays.every((n) => Number.isInteger(n))
  )
}

export async function loadProgress(
  signal: AbortSignal,
): Promise<{ progress: Progress; source: ProgressSource }> {
  try {
    const response = await fetch(API_URL, { signal, headers: { Accept: 'application/json' } })
    // Статичний хостинг на невідомий шлях часто віддає index.html з кодом 200, тому перевіряємо тип.
    const isJson = response.headers.get('Content-Type')?.includes('application/json')
    if (response.ok && isJson) {
      const data: unknown = await response.json()
      if (isProgress(data)) return { progress: data, source: 'file' }
    }
  } catch (error) {
    if (signal.aborted) throw error
  }
  return { progress: readFallback(), source: 'browser' }
}

export async function saveProgress(progress: Progress, source: ProgressSource): Promise<Progress> {
  if (source === 'browser') {
    const saved = { ...progress, updatedAt: new Date().toISOString() }
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(saved))
    return saved
  }

  const response = await fetch(API_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate: progress.startDate, doneDays: progress.doneDays }),
  })
  if (!response.ok) throw new Error(`Save failed: ${response.status}`)
  const data: unknown = await response.json()
  if (!isProgress(data)) throw new Error('Unexpected response')
  return data
}

function readFallback(): Progress {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : null
    return isProgress(parsed) ? parsed : EMPTY_PROGRESS
  } catch {
    return EMPTY_PROGRESS
  }
}
