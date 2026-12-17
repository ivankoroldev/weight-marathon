import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import path from 'node:path'
import type { Connect, Plugin } from 'vite'

/**
 * Тимчасовий «бекенд» для навчання: Vite-плагін, який віддає і зберігає прогрес
 * у файлі data/progress.json. Працює в `npm run dev` і `npm run preview`.
 * Коли з'явиться справжній бекенд, фронтенд лишиться тим самим: GET і PUT /api/progress.
 */

interface Progress {
  startDate: string | null
  doneDays: number[]
  updatedAt: string | null
}

const EMPTY: Progress = { startDate: null, doneDays: [], updatedAt: null }
const ROUTE = '/api/progress'

function isProgressInput(value: unknown): value is Pick<Progress, 'startDate' | 'doneDays'> {
  if (typeof value !== 'object' || value === null) return false
  const { startDate, doneDays } = value as Record<string, unknown>
  const isDate =
    startDate === null || (typeof startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(startDate))
  const isDays =
    Array.isArray(doneDays) && doneDays.every((n) => Number.isInteger(n) && n >= 1 && n <= 366)
  return isDate && isDays
}

async function readProgress(file: string): Promise<Progress> {
  try {
    const parsed: unknown = JSON.parse(await readFile(file, 'utf8'))
    return isProgressInput(parsed) ? { ...EMPTY, ...parsed } : EMPTY
  } catch {
    // Файлу ще немає або він зламаний: починаємо з порожнього прогресу.
    return EMPTY
  }
}

async function writeProgress(file: string, progress: Progress) {
  await mkdir(path.dirname(file), { recursive: true })
  // Пишемо в тимчасовий файл і перейменовуємо: так файл не лишиться наполовину записаним.
  const temp = `${file}.tmp`
  await writeFile(temp, `${JSON.stringify(progress, null, 2)}\n`)
  await rename(temp, file)
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.setEncoding('utf8')
    req.on('data', (chunk: string) => {
      body += chunk
      if (body.length > 10_000) reject(new Error('Body too large'))
    })
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

function createHandler(file: string): Connect.NextHandleFunction {
  return (req, res, next) => {
    if (req.url !== ROUTE && req.url !== `${ROUTE}/`) return next()

    void (async () => {
      try {
        if (req.method === 'GET') {
          sendJson(res, 200, await readProgress(file))
          return
        }

        if (req.method === 'PUT') {
          let input: unknown
          try {
            input = JSON.parse(await readBody(req))
          } catch {
            sendJson(res, 400, { error: 'Invalid JSON' })
            return
          }
          if (!isProgressInput(input)) {
            sendJson(res, 400, { error: 'Expected { startDate, doneDays }' })
            return
          }
          const progress: Progress = {
            startDate: input.startDate,
            doneDays: [...new Set(input.doneDays)].sort((a, b) => a - b),
            updatedAt: new Date().toISOString(),
          }
          await writeProgress(file, progress)
          sendJson(res, 200, progress)
          return
        }

        res.setHeader('Allow', 'GET, PUT')
        sendJson(res, 405, { error: 'Method not allowed' })
      } catch (error) {
        sendJson(res, 500, { error: error instanceof Error ? error.message : 'Server error' })
      }
    })()
  }
}

export function progressApi(): Plugin {
  let file = ''

  return {
    name: 'weight-marathon:progress-api',
    configResolved(config) {
      file = path.join(config.root, 'data', 'progress.json')
    },
    configureServer(server) {
      server.middlewares.use(createHandler(file))
    },
    configurePreviewServer(server) {
      server.middlewares.use(createHandler(file))
    },
  }
}
