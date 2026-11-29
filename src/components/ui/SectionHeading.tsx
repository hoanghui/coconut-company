import clsx from 'clsx'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  return (
    <div
      className={clsx(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      {eyebrow && (
        <span
          className={clsx(
            'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
            light
              ? 'bg-white/10 text-brand-100'
              : 'bg-brand-100 text-brand-700',
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          'mt-4 text-balance text-3xl font-semibold sm:text-4xl',
          light ? 'text-white' : 'text-brand-950',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            'mt-4 text-balance text-base leading-relaxed sm:text-lg',
            light ? 'text-brand-100/90' : 'text-brand-800/80',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
