/**
 * Creates/updates the Postgres tables ONCE, before `next build` fans out into parallel workers.
 *
 * Payload only auto-pushes its schema when NODE_ENV !== 'production', and `next build` runs with
 * NODE_ENV=production, so on Vercel the tables would never be created. This script runs as its own
 * process in non-production mode, then exits. It is a no-op for local SQLite (dev server pushes itself).
 *
 * For schema changes that rename or drop columns, switch to real migrations
 * (`payload migrate:create` + `payload migrate`) — push may prompt and cannot run unattended.
 */
import 'dotenv/config'

async function main() {
  // Next's typings mark NODE_ENV read-only; assign through a plain record.
  ;(process.env as Record<string, string | undefined>).NODE_ENV = 'development'

  const { isPostgresUrl, resolveDatabaseUrl } = await import('../src/lib/database-url')

  // Prefer Neon's direct (non-pooled) connection for DDL when the integration provides one.
  if (process.env.DATABASE_URL_UNPOOLED) process.env.DATABASE_URL = process.env.DATABASE_URL_UNPOOLED

  const url = resolveDatabaseUrl()
  if (!isPostgresUrl(url)) {
    console.log('[db-init] SQLite database — skipping (the dev server manages its own schema).')
    return
  }

  console.log('[db-init] Syncing Postgres schema…')
  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  const { totalDocs } = await payload.count({ collection: 'users' })
  console.log(`[db-init] Schema ready (${totalDocs} user${totalDocs === 1 ? '' : 's'}).`)
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('[db-init] failed:', err)
    process.exit(1)
  })
