import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { rateLimit } from '@/lib/rate-limit'

describe('rateLimit', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('blocks after the limit and recovers after the window', () => {
    const opts = { limit: 2, windowMs: 1000 }
    expect(rateLimit('a', opts)).toBe(true)
    expect(rateLimit('a', opts)).toBe(true)
    expect(rateLimit('a', opts)).toBe(false)
    vi.advanceTimersByTime(1001)
    expect(rateLimit('a', opts)).toBe(true)
  })
  it('tracks keys independently', () => {
    const opts = { limit: 1, windowMs: 1000 }
    expect(rateLimit('x', opts)).toBe(true)
    expect(rateLimit('y', opts)).toBe(true)
    expect(rateLimit('x', opts)).toBe(false)
  })
})
