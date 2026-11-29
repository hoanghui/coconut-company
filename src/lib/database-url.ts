import { DEMO_DB_PATH } from './demo-db'

/**
 * Picks the database connection string.
 *  - A Postgres URL (DATABASE_URL / POSTGRES_URL / Marketplace-prefixed) always wins.
 *  - Local dev: SQLite file next to the project.
 *  - Vercel without a database: the bundled, pre-seeded demo SQLite copied to /tmp (see demo-db.ts).
 *    Demo only — /tmp is ephemeral and per-instance, so edits and leads do not persist.
 */
const NOT_POOLED = /(UNPOOLED|NON_POOLING|PRISMA|NO_SSL)/

export function resolveDatabaseUrl(env: Record<string, string | undefined> = process.env): string {
  const direct = env.DATABASE_URL || env.POSTGRES_URL
  if (direct) return direct

  // Vercel Marketplace integrations can prefix names (e.g. STORAGE_DATABASE_URL).
  const prefixed = Object.keys(env).find(
    (key) =>
      /(DATABASE|POSTGRES)_URL$/.test(key) && !NOT_POOLED.test(key) && /^postgres(ql)?:\/\//.test(env[key] ?? ''),
  )
  if (prefixed) return env[prefixed] as string

  if (env.VERCEL) return `file:${DEMO_DB_PATH}`
  return 'file:./tien-phuoc-tai.db'
}

export const isPostgresUrl = (url: string) => /^postgres(ql)?:\/\//.test(url)
