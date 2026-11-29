import { describe, expect, it } from 'vitest'
import { leadSchema } from '@/lib/lead-schema'

const valid = { name: 'Nguyễn Văn A', phone: '0912 345 678', message: 'Cần 5 tấn mụn dừa' }

describe('leadSchema', () => {
  it('accepts a valid lead and treats email as optional', () => {
    expect(leadSchema.safeParse(valid).success).toBe(true)
    expect(leadSchema.safeParse({ ...valid, email: '' }).success).toBe(true)
  })
  it.each(['0912345678', '+84 912 345 678', '0909.123.456', '028-3822-1234'])('accepts phone %s', (phone) => {
    expect(leadSchema.safeParse({ ...valid, phone }).success).toBe(true)
  })
  it.each(['123', 'abcdefghij', '', '12345678901234567'])('rejects phone %j', (phone) => {
    const r = leadSchema.safeParse({ ...valid, phone })
    expect(r.success).toBe(false)
  })
  it('rejects bad email, short name and empty message', () => {
    expect(leadSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false)
    expect(leadSchema.safeParse({ ...valid, name: 'A' }).success).toBe(false)
    expect(leadSchema.safeParse({ ...valid, message: '  ' }).success).toBe(false)
  })
  it('trims whitespace', () => {
    const r = leadSchema.parse({ ...valid, name: '  An  ' })
    expect(r.name).toBe('An')
  })
})
