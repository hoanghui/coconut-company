import 'server-only'
import { company, processSteps, stats, testimonials } from '@/data/company'
import { productCategories as rawCategories, products as rawProducts } from '@/data/products'
import { articles as rawArticles } from '@/data/news'
import { slugify } from './slugify'
import type { ArticleView, CategoryView, ProductView, SiteContent } from './types'

/**
 * MOCK DATA LAYER — no CMS, no database, no network.
 * Everything is read from the static files in src/data/*. The function signatures match the
 * old CMS-backed layer, so pages and components did not need to change.
 */

/* ---------- site settings ---------- */

const siteContent: SiteContent = {
  company: { ...company, latitude: 10.2433, longitude: 106.3756 },
  stats,
  processSteps,
  testimonials,
  seo: {},
}

export async function getSiteContent(): Promise<SiteContent> {
  return siteContent
}

/* ---------- products ---------- */

/** "2.200.000đ / tấn" -> 2200000; non-numeric prices ("Liên hệ") -> undefined */
function parsePrice(price: string): number | undefined {
  const m = price.match(/^([\d.]+)\s*đ/)
  if (!m) return undefined
  const n = Number(m[1].replace(/\./g, ''))
  return Number.isFinite(n) && n > 0 ? n : undefined
}

const productCategories: CategoryView[] = rawCategories.map((c) => ({ slug: c.id, label: c.label }))

const products: ProductView[] = rawProducts.map((p, i) => ({
  slug: p.slug,
  name: p.name,
  category: productCategories.find((c) => c.slug === p.category) ?? { slug: p.category, label: 'Khác' },
  tag: p.tag,
  price: p.price,
  priceValue: parsePrice(p.price),
  shortDescription: p.shortDescription,
  description: p.description,
  specs: p.specs,
  images: [],
  featured: i < 6,
  seo: {},
  updatedAt: '2026-11-01T00:00:00.000Z',
}))

export async function getProductCategories(): Promise<CategoryView[]> {
  return productCategories
}

export interface ProductQuery {
  category?: string
  q?: string
  featured?: boolean
  limit?: number
}

export async function getProducts({ category, q, featured, limit = 100 }: ProductQuery = {}): Promise<ProductView[]> {
  const needle = q?.trim().toLowerCase()
  return products
    .filter((p) => !category || p.category.slug === category)
    .filter((p) => !needle || p.name.toLowerCase().includes(needle))
    .filter((p) => !featured || p.featured)
    .slice(0, limit)
}

export async function getProductBySlug(slug: string): Promise<ProductView | null> {
  return products.find((p) => p.slug === slug) ?? null
}

/* ---------- articles ---------- */

const articleCategories: CategoryView[] = Array.from(new Set(rawArticles.map((a) => a.category))).map((label) => ({
  slug: slugify(label),
  label,
}))

const articles: ArticleView[] = rawArticles
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    category: articleCategories.find((c) => c.label === a.category) ?? { slug: slugify(a.category), label: a.category },
    publishedAt: new Date(a.date).toISOString(),
    seo: {},
    updatedAt: new Date(a.date).toISOString(),
  }))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export async function getArticleCategories(): Promise<CategoryView[]> {
  return articleCategories
}

export async function getArticles({ category, limit = 100 }: { category?: string; limit?: number } = {}): Promise<ArticleView[]> {
  return articles.filter((a) => !category || a.category.slug === category).slice(0, limit)
}

export async function getArticleBySlug(slug: string): Promise<ArticleView | null> {
  return articles.find((a) => a.slug === slug) ?? null
}

/* ---------- leads (mock) ---------- */

const leads: Array<Record<string, unknown>> = []

/** Mock: keeps the submission in memory and logs it. Nothing is persisted. */
export async function createLead(data: {
  name: string
  phone: string
  email?: string
  subject?: string
  message: string
  sourcePage?: string
}) {
  leads.push({ ...data, createdAt: new Date().toISOString() })
  console.info('[lead][mock] received:', { name: data.name, phone: data.phone, subject: data.subject })
  return { id: leads.length }
}
