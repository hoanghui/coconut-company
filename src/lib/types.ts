import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export interface ImageView {
  url: string
  alt: string
  width?: number
  height?: number
}

export interface CompanyView {
  name: string
  fullName: string
  shortTagline: string
  description: string
  founded?: number
  taxId?: string
  hotline: string
  hotlineSecondary?: string
  email: string
  address: string
  factoryAddress?: string
  workingHours?: string
  latitude?: number
  longitude?: number
  social: { facebook?: string; zalo?: string; youtube?: string }
}

export interface SiteContent {
  company: CompanyView
  stats: { value: string; label: string }[]
  processSteps: { title: string; description: string }[]
  testimonials: { name: string; role: string; quote: string }[]
  heroImage?: ImageView
  seo: { title?: string; description?: string; image?: ImageView }
}

export interface CategoryView {
  slug: string
  label: string
}

export interface SeoView {
  title?: string
  description?: string
  image?: ImageView
}

export interface ProductView {
  slug: string
  name: string
  category: CategoryView
  tag?: string
  price: string
  priceValue?: number
  shortDescription: string
  description: string
  specs: { label: string; value: string }[]
  images: ImageView[]
  featured: boolean
  seo: SeoView
  updatedAt: string
}

export interface ArticleView {
  slug: string
  title: string
  excerpt: string
  content: SerializedEditorState
  cover?: ImageView
  category: CategoryView
  publishedAt: string
  seo: SeoView
  updatedAt: string
}
