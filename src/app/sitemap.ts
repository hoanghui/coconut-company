import type { MetadataRoute } from 'next'
import { getArticles, getProducts } from '@/lib/data'
import { absoluteUrl } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/gioi-thieu'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/san-pham'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/tin-tuc'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: absoluteUrl('/lien-he'), lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
  ]

  try {
    const [products, articles] = await Promise.all([getProducts({ limit: 1000 }), getArticles({ limit: 1000 })])
    return [
      ...staticPages,
      ...products.map((p) => ({
        url: absoluteUrl(`/san-pham/${p.slug}`),
        lastModified: new Date(p.updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })),
      ...articles.map((a) => ({
        url: absoluteUrl(`/tin-tuc/${a.slug}`),
        lastModified: new Date(a.updatedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ]
  } catch (err) {
    console.error('[sitemap] could not load CMS content, serving static pages only:', err)
    return staticPages
  }
}
