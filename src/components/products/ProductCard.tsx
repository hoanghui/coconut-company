import Link from 'next/link'
import { ArrowUpRight, Boxes, Layers, Leaf, Ribbon, Sprout, Waves } from 'lucide-react'
import CmsImage from '../ui/CmsImage'
import Badge from '../ui/Badge'
import type { ProductView } from '@/lib/types'

const categoryIcons: Record<string, typeof Sprout> = {
  'xo-dua': Sprout,
  'mun-dua': Layers,
  'gia-the': Boxes,
  'trong-lan': Leaf,
  'phu-kien': Ribbon,
}

export default function ProductCard({ product }: { product: ProductView }) {
  const Icon = categoryIcons[product.category.slug] ?? Waves

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative overflow-hidden">
        <CmsImage
          image={product.images[0]}
          seed={product.slug}
          icon={Icon}
          className="aspect-[4/3] transition-transform duration-500 group-hover:scale-110"
        />
        {product.tag && (
          <div className="absolute top-3 left-3">
            <Badge>{product.tag}</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold text-brand-950">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-brand-900/70">
          {product.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-4">
          <span className="text-sm font-semibold text-clay-600">
            {product.price}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-brand-700 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
            Xem chi tiết <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
