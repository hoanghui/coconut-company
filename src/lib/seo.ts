import type { Metadata } from 'next'
import type { ArticleView, CompanyView, ImageView, ProductView } from './types'

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (vercel) return `https://${vercel}`
  return 'http://localhost:3000'
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return `${siteUrl()}${path.startsWith('/') ? path : `/${path}`}`
}

/** Trim to a Google-friendly snippet length without cutting mid-word. */
export function clip(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 80 ? cut.lastIndexOf(' ') : cut.length)}…`
}

interface PageMetaInput {
  title: string
  description: string
  path: string
  image?: ImageView
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  noIndex,
}: PageMetaInput): Metadata {
  const desc = clip(description)
  // Pages without a photo share the generated brand card at /og.
  const images = image
    ? [{ url: absoluteUrl(image.url), alt: image.alt }]
    : [{ url: absoluteUrl('/og'), width: 1200, height: 630, alt: title }]
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description: desc,
      url: path,
      type,
      locale: 'vi_VN',
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description: desc, images: images.map((i) => i.url) },
  }
}

/* ---------- JSON-LD builders (pure; unit-tested) ---------- */

export function organizationJsonLd(company: CompanyView, logoUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${siteUrl()}/#organization`,
    name: company.name,
    legalName: company.fullName,
    description: company.description,
    url: siteUrl(),
    logo: logoUrl ? absoluteUrl(logoUrl) : undefined,
    telephone: company.hotline,
    email: company.email,
    foundingDate: company.founded ? String(company.founded) : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressCountry: 'VN',
    },
    geo:
      company.latitude != null && company.longitude != null
        ? { '@type': 'GeoCoordinates', latitude: company.latitude, longitude: company.longitude }
        : undefined,
    openingHours: company.workingHours,
    sameAs: Object.values(company.social).filter((v): v is string => Boolean(v) && v !== '#'),
  }
}

export function websiteJsonLd(company: CompanyView) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl()}/#website`,
    url: siteUrl(),
    name: company.name,
    inLanguage: 'vi-VN',
    publisher: { '@id': `${siteUrl()}/#organization` },
  }
}

export function productJsonLd(product: ProductView, company: CompanyView) {
  const url = absoluteUrl(`/san-pham/${product.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    category: product.category.label,
    url,
    image: product.images.length ? product.images.map((i) => absoluteUrl(i.url)) : undefined,
    brand: { '@type': 'Brand', name: company.name },
    // Only advertise a machine-readable price when one was entered; "liên hệ" prices stay out of offers.
    offers:
      product.priceValue != null
        ? {
            '@type': 'Offer',
            priceCurrency: 'VND',
            price: product.priceValue,
            availability: 'https://schema.org/InStock',
            url,
            seller: { '@id': `${siteUrl()}/#organization` },
          }
        : undefined,
  }
}

export function articleJsonLd(article: ArticleView, company: CompanyView) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.cover ? [absoluteUrl(article.cover.url)] : undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: absoluteUrl(`/tin-tuc/${article.slug}`),
    author: { '@type': 'Organization', name: company.name },
    publisher: { '@id': `${siteUrl()}/#organization` },
    inLanguage: 'vi-VN',
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
