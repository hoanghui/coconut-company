import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Boxes,
  CheckCircle2,
  Layers,
  Leaf,
  MessageCircle,
  PhoneCall,
  Ribbon,
  Sprout,
  Waves,
} from 'lucide-react'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import CmsImage from '@/components/ui/CmsImage'
import Button from '@/components/ui/Button'
import JsonLd from '@/components/ui/JsonLd'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductCard from '@/components/products/ProductCard'
import ProductGallery from '@/components/products/ProductGallery'
import { getProductBySlug, getProducts, getSiteContent } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata, productJsonLd } from '@/lib/seo'

export const revalidate = 300

const categoryIcons: Record<string, typeof Sprout> = {
  'xo-dua': Sprout,
  'mun-dua': Layers,
  'gia-the': Boxes,
  'trong-lan': Leaf,
  'phu-kien': Ribbon,
}

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  try {
    const products = await getProducts({ limit: 500 })
    return products.map((p) => ({ slug: p.slug }))
  } catch (err) {
    // No DB at build time (fresh clone / CI): fall back to on-demand rendering.
    console.warn('[products] generateStaticParams skipped:', (err as Error).message)
    return []
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Không tìm thấy sản phẩm', robots: { index: false } }
  return buildMetadata({
    title: product.seo.title || product.name,
    description: product.seo.description || product.shortDescription,
    path: `/san-pham/${product.slug}`,
    image: product.seo.image ?? product.images[0],
  })
}

export default async function ProductDetail({ params }: { params: Params }) {
  const { slug } = await params
  const [product, { company }] = await Promise.all([getProductBySlug(slug), getSiteContent()])
  if (!product) notFound()

  const Icon = categoryIcons[product.category.slug] ?? Waves
  const sameCategory = await getProducts({ category: product.category.slug, limit: 4 })
  const related = sameCategory.filter((p) => p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product, company),
          breadcrumbJsonLd([
            { name: 'Trang chủ', path: '/' },
            { name: 'Sản phẩm', path: '/san-pham' },
            { name: product.name, path: `/san-pham/${product.slug}` },
          ]),
        ]}
      />
      <section className="border-b border-brand-100 bg-white py-6">
        <Container>
          <Link
            href="/san-pham"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại danh sách sản phẩm
          </Link>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <ProductGallery
            images={product.images}
            name={product.name}
            fallback={
              <CmsImage seed={product.slug} icon={Icon} className="aspect-[4/3] rounded-3xl shadow-lift" />
            }
          />

          <div>
            <div className="flex items-center gap-2">
              <Badge tone="brand">{product.category.label}</Badge>
              {product.tag && <Badge>{product.tag}</Badge>}
            </div>

            <h1 className="mt-4 text-balance font-display text-3xl font-semibold text-brand-950 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-clay-600">
              {product.price}
            </p>

            <p className="mt-5 text-balance leading-relaxed text-brand-900/75">
              {product.description}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-brand-100 bg-white p-4"
                >
                  <dt className="text-xs font-medium tracking-wide text-brand-900/50 uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-brand-950">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-brand-100 pt-8 text-sm text-brand-900/70">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-600" />
                Kiểm định chất lượng từng lô hàng
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-600" />
                Hỗ trợ giao hàng số lượng lớn
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                to={`/lien-he?san-pham=${encodeURIComponent(product.name)}`}
                variant="primary"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                Yêu cầu báo giá
              </Button>
              <a
                href={`tel:${company.hotline.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-600/30 px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                <PhoneCall className="h-4 w-4" /> {company.hotline}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-brand-50/50 py-16 lg:py-20">
          <Container>
            <SectionHeading eyebrow="Có thể bạn quan tâm" title="Sản phẩm liên quan" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
