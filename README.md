# Weight Marathon

A web app for a weight-loss marathon: participants get a daily menu, log their results and track progress.
A Telegram bot sends reminders, and AI estimates calories and suggests dish swaps.

> Learning pet project: a 24-week path from Vue to React and fullstack. See [LEARNING.md](LEARNING.md).
> Not medical advice.

## MVP features

- Sign up and sign in
- A marathon of N days, each day with a menu: breakfast, lunch, dinner, snack; every dish has kcal and macros
- Daily log: weight, waist, mood, note, whether the menu was followed
- Progress page: weight chart, current streak, % of completed days
- Admin panel: create a marathon and its menu

## Later

- Telegram bot: account linking, morning menu, evening reminder, log weight from chat
- AI: calorie estimate from text or photo, dish swaps with the same calories, weekly shopping list

## Tech stack

TypeScript · React (Vite → Next.js) · Tailwind + shadcn/ui · TanStack Query · React Hook Form + Zod ·
Recharts · PostgreSQL (Neon) + Drizzle · Better Auth · grammY · Vercel AI SDK · Vitest + Playwright · Vercel

## Run locally

```bash
nvm use        # Node from .nvmrc
npm install
npm run dev    # http://localhost:5173
```

| Script              | What it does                   |
| ------------------- | ------------------------------ |
| `npm run dev`       | Dev server with hot reload     |
| `npm run build`     | Type check + production build  |
| `npm run typecheck` | Type check only                |
| `npm run lint`      | Lint (oxlint)                  |
| `npm run format`    | Format all files with Prettier |
| `npm run preview`   | Serve the production build     |

## Status

Stage 0 — TypeScript and repository setup.
