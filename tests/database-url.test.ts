import { describe, expect, it } from 'vitest'
import { isPostgresUrl, resolveDatabaseUrl } from '@/lib/database-url'

const pg = 'postgres://u:p@host.neon.tech/db?sslmode=require'

describe('resolveDatabaseUrl', () => {
  it('prefers DATABASE_URL, then POSTGRES_URL', () => {
    expect(resolveDatabaseUrl({ DATABASE_URL: pg, POSTGRES_URL: 'postgres://other' })).toBe(pg)
    expect(resolveDatabaseUrl({ POSTGRES_URL: pg })).toBe(pg)
  })
  it('finds a prefixed Marketplace variable but skips unpooled/non-pooling ones', () => {
    const env = {
      STORAGE_DATABASE_URL_UNPOOLED: 'postgres://direct',
      STORAGE_POSTGRES_URL_NON_POOLING: 'postgres://direct2',
      STORAGE_DATABASE_URL: pg,
    }
    expect(resolveDatabaseUrl(env)).toBe(pg)
  })
  it('falls back to a SQLite file locally', () => {
    expect(resolveDatabaseUrl({})).toBe('file:./tien-phuoc-tai.db')
  })
  it('refuses to fall back to SQLite on Vercel', () => {
    expect(() => resolveDatabaseUrl({ VERCEL: '1' })).toThrow(/DATABASE_URL is not set/)
  })
  it('detects postgres URLs', () => {
    expect(isPostgresUrl(pg)).toBe(true)
    expect(isPostgresUrl('postgresql://x')).toBe(true)
    expect(isPostgresUrl('file:./a.db')).toBe(false)
  })
})
