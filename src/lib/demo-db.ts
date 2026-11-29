import fs from 'fs'
import path from 'path'

/** Vercel's filesystem is read-only except /tmp, so the bundled demo DB is copied there on cold start. */
export const DEMO_DB_PATH = '/tmp/tien-phuoc-tai-demo.db'

export function prepareDemoDb(): void {
  if (fs.existsSync(DEMO_DB_PATH)) return

  const source = path.join(process.cwd(), 'data', 'demo.db')
  if (!fs.existsSync(source)) {
    throw new Error(`[payload] Bundled demo database not found at ${source}. Set DATABASE_URL to a Postgres URL instead.`)
  }

  // Copy to a unique temp name, then rename: atomic, so parallel build workers never read a half-written file.
  const tmp = `${DEMO_DB_PATH}.${process.pid}.tmp`
  fs.copyFileSync(source, tmp)
  fs.renameSync(tmp, DEMO_DB_PATH)
}
