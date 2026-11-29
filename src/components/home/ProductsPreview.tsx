import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import ProductCard from '../products/ProductCard'
import TiltCard from '../ui/TiltCard'
import { getProducts } from '@/lib/data'

export default async function ProductsPreview() {
  const featuredList = await getProducts({ featured: true, limit: 6 })
  const featured = featuredList.length ? featuredList : await getProducts({ limit: 6 })

  return (
    <section className="bg-brand-50/50 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Sản phẩm nổi bật"
            title="Nguyên liệu xơ dừa cho mọi nhu cầu canh tác"
            description="Từ xơ dừa nguyên liệu thô đến giá thể phối trộn sẵn sàng sử dụng — đáp ứng nhà vườn nhỏ đến đơn hàng xuất khẩu."
          />
          <Button to="/san-pham" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
            Xem tất cả sản phẩm
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 90}>
              <TiltCard>
                <ProductCard product={product} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
