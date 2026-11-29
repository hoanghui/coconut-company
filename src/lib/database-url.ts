/**
 * Picks the database connection string.
 *  - Local dev: falls back to a SQLite file.
 *  - Vercel: a Postgres URL is mandatory (the filesystem is read-only/ephemeral), so a missing
 *    one is a hard error instead of silently using an empty SQLite file.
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

  if (env.VERCEL) {
    throw new Error(
      '[payload] DATABASE_URL is not set. In Vercel: Storage -> create/connect a Neon Postgres database ' +
        'and make sure the variable is enabled for the Preview and Production environments, then redeploy.',
    )
  }
  return 'file:./tien-phuoc-tai.db'
}

export const isPostgresUrl = (url: string) => /^postgres(ql)?:\/\//.test(url)
