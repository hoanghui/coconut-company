import clsx from 'clsx'

export default function Badge({
  children,
  tone = 'clay',
}: {
  children: string
  tone?: 'clay' | 'brand'
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm',
        tone === 'clay' && 'bg-clay-500 text-white',
        tone === 'brand' && 'bg-brand-600 text-white',
      )}
    >
      {children}
    </span>
  )
}
