import { beforeAll, describe, expect, it } from 'vitest'
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  clip,
  organizationJsonLd,
  productJsonLd,
} from '@/lib/seo'
import type { ArticleView, CompanyView, ProductView } from '@/lib/types'

beforeAll(() => {
  process.env.NEXT_PUBLIC_SITE_URL = 'https://example.vn/'
})

const company: CompanyView = {
  name: 'Tiến Phước Tài',
  fullName: 'Công ty TNHH Tiến Phước Tài',
  shortTagline: 'x',
  description: 'mô tả',
  hotline: '0909 123 456',
  email: 'a@b.vn',
  address: 'Bến Tre',
  social: { facebook: 'https://facebook.com/tpt', youtube: '#' },
}

const product: ProductView = {
  slug: 'mun-dua',
  name: 'Mụn dừa',
  category: { slug: 'mun-dua', label: 'Mụn dừa' },
  price: '850.000đ / m³',
  priceValue: 850000,
  shortDescription: 'ngắn',
  description: 'dài',
  specs: [],
  images: [{ url: '/api/media/file/a.jpg', alt: 'ảnh' }],
  featured: false,
  seo: {},
  updatedAt: '2026-01-01T00:00:00.000Z',
}

describe('clip', () => {
  it('keeps short text and clips long text at a word boundary with an ellipsis', () => {
    expect(clip('ngắn gọn')).toBe('ngắn gọn')
    const out = clip('từ '.repeat(100), 50)
    expect(out.length).toBeLessThanOrEqual(50)
    expect(out.endsWith('…')).toBe(true)
  })
})

describe('buildMetadata', () => {
  it('sets canonical, vi_VN locale and absolute og image', () => {
    const m = buildMetadata({ title: 'T', description: 'D', path: '/san-pham', image: { url: '/x.jpg', alt: 'a' } })
    expect(m.alternates?.canonical).toBe('/san-pham')
    expect(m.openGraph).toMatchObject({ locale: 'vi_VN', images: [{ url: 'https://example.vn/x.jpg' }] })
  })
  it('falls back to the generated /og card when there is no photo', () => {
    const m = buildMetadata({ title: 'T', description: 'D', path: '/' })
    expect(m.openGraph).toMatchObject({ images: [{ url: 'https://example.vn/og' }] })
  })
  it('marks noIndex pages', () => {
    expect(buildMetadata({ title: 'T', description: 'D', path: '/', noIndex: true }).robots).toEqual({
      index: false,
      follow: false,
    })
  })
})

describe('JSON-LD', () => {
  it('includes an Offer only when a numeric price exists', () => {
    expect(productJsonLd(product, company).offers).toMatchObject({ price: 850000, priceCurrency: 'VND' })
    expect(productJsonLd({ ...product, priceValue: undefined }, company).offers).toBeUndefined()
  })
  it('uses absolute image URLs and omits empty image lists', () => {
    expect(productJsonLd(product, company).image).toEqual(['https://example.vn/api/media/file/a.jpg'])
    expect(productJsonLd({ ...product, images: [] }, company).image).toBeUndefined()
  })
  it('drops placeholder social links from sameAs', () => {
    expect(organizationJsonLd(company).sameAs).toEqual(['https://facebook.com/tpt'])
  })
  it('numbers breadcrumb items from 1 with absolute URLs', () => {
    const b = breadcrumbJsonLd([
      { name: 'Trang chủ', path: '/' },
      { name: 'Sản phẩm', path: '/san-pham' },
    ])
    expect(b.itemListElement.map((i) => [i.position, i.item])).toEqual([
      [1, 'https://example.vn/'],
      [2, 'https://example.vn/san-pham'],
    ])
  })
  it('builds Article with publisher reference', () => {
    const a = {
      slug: 's',
      title: 'T',
      excerpt: 'E',
      publishedAt: '2026-01-01',
      updatedAt: '2026-01-02',
      category: { slug: 'c', label: 'C' },
      seo: {},
    } as unknown as ArticleView
    const ld = articleJsonLd(a, company)
    expect(ld.mainEntityOfPage).toBe('https://example.vn/tin-tuc/s')
    expect(ld.publisher).toEqual({ '@id': 'https://example.vn/#organization' })
  })
})
