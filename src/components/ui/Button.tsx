import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 shadow-soft hover:shadow-lift',
  secondary:
    'bg-clay-500 text-white hover:bg-clay-600 shadow-soft hover:shadow-lift',
  outline:
    'border border-brand-600/30 text-brand-700 hover:bg-brand-50',
  ghost: 'text-brand-700 hover:bg-brand-100/70',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap hover:scale-[1.03] active:scale-[0.97] [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5'

interface CommonProps {
  variant?: Variant
  icon?: ReactNode
  className?: string
  children: ReactNode
}

type ButtonAsLink = CommonProps & {
  to: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'>

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & { to?: undefined }

type ButtonProps = ButtonAsLink | ButtonAsButton

export default function Button({
  variant = 'primary',
  icon,
  className,
  children,
  to,
  ...rest
}: ButtonProps) {
  const classes = clsx(base, variants[variant], className)

  if (to) {
    return (
      <Link to={to} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
        {icon}
      </Link>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  )
}
