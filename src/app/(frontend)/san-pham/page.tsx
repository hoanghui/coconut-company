import type { Metadata } from 'next'
import { PackageSearch, Search } from 'lucide-react'
import Container from '@/components/ui/Container'
import PageHero from '@/components/ui/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import ProductCard from '@/components/products/ProductCard'
import CategoryFilter from '@/components/products/CategoryFilter'
import CtaBanner from '@/components/home/CtaBanner'
import TiltCard from '@/components/ui/TiltCard'
import { getProductCategories, getProducts } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams
  const filtered = Boolean(first(sp['danh-muc']) || first(sp.q))
  return buildMetadata({
    title: 'Sản phẩm xơ dừa, mụn dừa, giá thể',
    description:
      'Danh mục xơ dừa nguyên liệu, mụn dừa đã xử lý chát mặn, giá thể phối trộn và phụ kiện xơ dừa — đạt chuẩn xuất khẩu, giá tốt cho nhà vườn.',
    path: '/san-pham',
    // Filtered/search URLs are thin duplicates of the main list: keep them out of the index.
    noIndex: filtered,
  })
}

export default async function Products({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const category = first(sp['danh-muc']) ?? ''
  const q = (first(sp.q) ?? '').slice(0, 80)

  const [categories, products] = await Promise.all([
    getProductCategories(),
    getProducts({ category: category || undefined, q }),
  ])
  const active = categories.some((c) => c.slug === category) ? category : 'all'

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Trang chủ', path: '/' }, { name: 'Sản phẩm', path: '/san-pham' }])} />
      <PageHero
        breadcrumb="Sản phẩm"
        eyebrow="Danh mục sản phẩm"
        title="Nguyên liệu xơ dừa & mụn dừa cho mọi mô hình canh tác"
        description="Lọc theo danh mục hoặc tìm kiếm để nhanh chóng tìm ra sản phẩm phù hợp với nhu cầu của bạn."
      />

      <section className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <CategoryFilter active={active} categories={categories} />

            <form action="/san-pham" role="search" className="relative w-full lg:max-w-xs">
              {active !== 'all' && <input type="hidden" name="danh-muc" value={active} />}
              <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brand-900/40" aria-hidden />
              <input
                name="q"
                defaultValue={q}
                aria-label="Tìm kiếm sản phẩm"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full rounded-full border border-brand-100 bg-white py-2.5 pr-4 pl-10 text-sm text-brand-950 outline-none placeholder:text-brand-900/40 focus:border-brand-400"
              />
            </form>
          </div>

          {products.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <TiltCard key={product.slug}>
                  <ProductCard product={product} />
                </TiltCard>
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center gap-3 py-16 text-center text-brand-900/60">
              <PackageSearch className="h-10 w-10 text-brand-300" />
              <p>Không tìm thấy sản phẩm phù hợp.</p>
            </div>
          )}
        </Container>
      </section>

      <CtaBanner />
    </>
  )
}
