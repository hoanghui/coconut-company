import clsx from 'clsx'
import { productCategories, type ProductCategory } from '../../data/products'

export default function CategoryFilter({
  active,
  onChange,
}: {
  active: ProductCategory | 'all'
  onChange: (value: ProductCategory | 'all') => void
}) {
  const options: { id: ProductCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'Tất cả sản phẩm' },
    ...productCategories,
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => onChange(option.id)}
          className={clsx(
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            active === option.id
              ? 'border-brand-600 bg-brand-600 text-white'
              : 'border-brand-100 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-800',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
