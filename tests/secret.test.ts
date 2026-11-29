import { describe, expect, it } from 'vitest'
import { resolvePayloadSecret } from '@/lib/secret'

describe('resolvePayloadSecret', () => {
  it('prefers an explicit PAYLOAD_SECRET', () => {
    expect(resolvePayloadSecret({ PAYLOAD_SECRET: 'abc', VERCEL_PROJECT_ID: 'prj_1' })).toBe('abc')
  })
  it('derives a stable 64-hex secret from the Vercel project id', () => {
    const a = resolvePayloadSecret({ VERCEL_PROJECT_ID: 'prj_1' })
    expect(a).toMatch(/^[0-9a-f]{64}$/)
    expect(resolvePayloadSecret({ VERCEL_PROJECT_ID: 'prj_1' })).toBe(a)
    expect(resolvePayloadSecret({ VERCEL_PROJECT_ID: 'prj_2' })).not.toBe(a)
  })
  it('never falls back to a constant: throws when nothing is available', () => {
    expect(() => resolvePayloadSecret({})).toThrow(/PAYLOAD_SECRET is not set/)
  })
})
