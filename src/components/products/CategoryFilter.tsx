import Link from 'next/link'
import clsx from 'clsx'
import type { CategoryView } from '@/lib/types'

/** Server-rendered filter: every option is a real link, so filtered lists are crawlable and shareable. */
export default function CategoryFilter({
  active,
  categories,
  basePath = '/san-pham',
  paramName = 'danh-muc',
  allLabel = 'Tất cả sản phẩm',
}: {
  active: string
  categories: CategoryView[]
  basePath?: string
  paramName?: string
  allLabel?: string
}) {
  const options = [{ slug: 'all', label: allLabel }, ...categories]

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Link
          key={option.slug}
          href={option.slug === 'all' ? basePath : `${basePath}?${paramName}=${option.slug}`}
          scroll={false}
          className={clsx(
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            active === option.slug
              ? 'border-brand-600 bg-brand-600 text-white'
              : 'border-brand-100 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-800',
          )}
        >
          {option.label}
        </Link>
      ))}
    </div>
  )
}
