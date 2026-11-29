import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PackageSearch, Search } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import ProductCard from '../components/products/ProductCard'
import CategoryFilter from '../components/products/CategoryFilter'
import CtaBanner from '../components/home/CtaBanner'
import { products, type ProductCategory } from '../data/products'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('danh-muc') as ProductCategory | null
  const [query, setQuery] = useState('')

  const active: ProductCategory | 'all' = categoryParam ?? 'all'

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = active === 'all' || p.category === active
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [active, query])

  function handleCategoryChange(value: ProductCategory | 'all') {
    if (value === 'all') {
      searchParams.delete('danh-muc')
    } else {
      searchParams.set('danh-muc', value)
    }
    setSearchParams(searchParams)
  }

  return (
    <>
      <PageHero
        breadcrumb="Sản phẩm"
        eyebrow="Danh mục sản phẩm"
        title="Nguyên liệu xơ dừa & mụn dừa cho mọi mô hình canh tác"
        description="Lọc theo danh mục hoặc tìm kiếm để nhanh chóng tìm ra sản phẩm phù hợp với nhu cầu của bạn."
      />

      <section className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <CategoryFilter active={active} onChange={handleCategoryChange} />

            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brand-900/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full rounded-full border border-brand-100 bg-white py-2.5 pr-4 pl-10 text-sm text-brand-950 outline-none placeholder:text-brand-900/40 focus:border-brand-400"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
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
