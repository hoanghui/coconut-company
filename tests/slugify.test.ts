import { describe, expect, it } from 'vitest'
import { slugify } from '@/lib/slugify'

describe('slugify', () => {
  it('strips Vietnamese diacritics and the đ letter', () => {
    expect(slugify('Mụn dừa đã xử lý chát, mặn')).toBe('mun-dua-da-xu-ly-chat-man')
    expect(slugify('Đồng Nai')).toBe('dong-nai')
  })
  it('collapses punctuation and trims dashes', () => {
    expect(slugify('  --Xơ dừa / ép kiện!!  ')).toBe('xo-dua-ep-kien')
  })
  it('returns empty string for symbol-only input', () => {
    expect(slugify('***')).toBe('')
  })
})
