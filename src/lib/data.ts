import 'server-only'
import { cache } from 'react'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { company as defaultCompany, stats, processSteps, testimonials } from '@/data/company'
import type {
  Article,
  ArticleCategory,
  Lead,
  Media,
  Product,
  ProductCategory,
  SiteSetting,
} from '@/payload-types'
import type {
  ArticleView,
  CategoryView,
  ImageView,
  ProductView,
  SeoView,
  SiteContent,
} from './types'

const getClient = cache(() => getPayload({ config }))

/* ---------- mappers ---------- */

function toImage(value: unknown): ImageView | undefined {
  const m = value as Media | number | null | undefined
  if (!m || typeof m !== 'object' || !m.url) return undefined
  return { url: m.url, alt: m.alt, width: m.width ?? undefined, height: m.height ?? undefined }
}

function toCategory(value: unknown): CategoryView {
  const c = value as ProductCategory | ArticleCategory | number
  if (typeof c === 'object' && c) return { slug: c.slug, label: c.label }
  return { slug: 'khac', label: 'Khác' }
}

function toSeo(seo: Product['seo'] | Article['seo']): SeoView {
  return {
    title: seo?.title ?? undefined,
    description: seo?.description ?? undefined,
    image: toImage(seo?.image),
  }
}

function toProduct(p: Product): ProductView {
  return {
    slug: p.slug,
    name: p.name,
    category: toCategory(p.category),
    tag: p.tag ?? undefined,
    price: p.price,
    priceValue: p.priceValue ?? undefined,
    shortDescription: p.shortDescription,
    description: p.description,
    specs: (p.specs ?? []).map((s) => ({ label: s.label, value: s.value })),
    images: (p.gallery ?? []).map((g) => toImage(g.image)).filter((i): i is ImageView => !!i),
    featured: Boolean(p.featured),
    seo: toSeo(p.seo),
    updatedAt: p.updatedAt,
  }
}

function toArticle(a: Article): ArticleView {
  return {
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content as unknown as ArticleView['content'],
    cover: toImage(a.cover),
    category: toCategory(a.category),
    publishedAt: a.publishedAt ?? a.createdAt,
    seo: toSeo(a.seo),
    updatedAt: a.updatedAt,
  }
}

/* ---------- site settings ---------- */

const defaults: SiteContent = {
  company: { ...defaultCompany },
  stats,
  processSteps,
  testimonials,
  seo: {},
}

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  try {
    const payload = await getClient()
    const s = (await payload.findGlobal({ slug: 'site-settings', depth: 1 })) as SiteSetting
    if (!s?.name) return defaults
    return {
      company: {
        name: s.name,
        fullName: s.fullName,
        shortTagline: s.shortTagline,
        description: s.description,
        founded: s.founded ?? undefined,
        taxId: s.taxId ?? undefined,
        hotline: s.hotline,
        hotlineSecondary: s.hotlineSecondary ?? undefined,
        email: s.email,
        address: s.address,
        factoryAddress: s.factoryAddress ?? undefined,
        workingHours: s.workingHours ?? undefined,
        latitude: s.latitude ?? undefined,
        longitude: s.longitude ?? undefined,
        social: {
          facebook: s.social?.facebook ?? undefined,
          zalo: s.social?.zalo ?? undefined,
          youtube: s.social?.youtube ?? undefined,
        },
      },
      stats: s.stats?.length ? s.stats.map(({ value, label }) => ({ value, label })) : defaults.stats,
      processSteps: s.processSteps?.length
        ? s.processSteps.map(({ title, description }) => ({ title, description }))
        : defaults.processSteps,
      testimonials: s.testimonials?.length
        ? s.testimonials.map(({ name, role, quote }) => ({ name, role, quote }))
        : defaults.testimonials,
      heroImage: toImage(s.heroImage),
      seo: {
        title: s.seoTitle ?? undefined,
        description: s.seoDescription ?? undefined,
        image: toImage(s.seoImage),
      },
    }
  } catch (err) {
    // Settings feed every page; never take the whole site down because they failed to load.
    console.error('[data] getSiteContent failed, using built-in defaults:', err)
    return defaults
  }
})

/* ---------- products ---------- */

export const getProductCategories = cache(async (): Promise<CategoryView[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'product-categories',
    sort: 'order',
    limit: 100,
    pagination: false,
  })
  return res.docs.map((c) => ({ slug: c.slug, label: c.label }))
})

export interface ProductQuery {
  category?: string
  q?: string
  featured?: boolean
  limit?: number
}

export const getProducts = cache(
  async ({ category, q, featured, limit = 100 }: ProductQuery = {}): Promise<ProductView[]> => {
    const payload = await getClient()
    const and: Where[] = []
    if (category) and.push({ 'category.slug': { equals: category } })
    if (q?.trim()) and.push({ name: { like: q.trim() } })
    if (featured) and.push({ featured: { equals: true } })
    const res = await payload.find({
      collection: 'products',
      where: and.length ? { and } : undefined,
      sort: '-createdAt',
      limit,
      depth: 2,
    })
    return res.docs.map(toProduct)
  },
)

export const getProductBySlug = cache(async (slug: string): Promise<ProductView | null> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ? toProduct(res.docs[0]) : null
})

/* ---------- articles ---------- */

export const getArticleCategories = cache(async (): Promise<CategoryView[]> => {
  const payload = await getClient()
  const res = await payload.find({ collection: 'article-categories', limit: 100, pagination: false })
  return res.docs.map((c) => ({ slug: c.slug, label: c.label }))
})

export const getArticles = cache(
  async ({ category, limit = 100 }: { category?: string; limit?: number } = {}): Promise<ArticleView[]> => {
    const payload = await getClient()
    const res = await payload.find({
      collection: 'articles',
      where: category ? { 'category.slug': { equals: category } } : undefined,
      sort: '-publishedAt',
      limit,
      depth: 2,
    })
    return res.docs.map(toArticle)
  },
)

export const getArticleBySlug = cache(async (slug: string): Promise<ArticleView | null> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ? toArticle(res.docs[0]) : null
})

/* ---------- leads ---------- */

export async function createLead(data: {
  name: string
  phone: string
  email?: string
  subject?: string
  message: string
  sourcePage?: string
}) {
  const payload = await getClient()
  const lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'> = { ...data, status: 'new' }
  // Local API bypasses collection access (public create is closed on REST).
  return payload.create({ collection: 'leads', data: lead, overrideAccess: true })
}
