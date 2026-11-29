import { ChevronRight, Home } from 'lucide-react'
import Link from 'next/link'
import Container from './Container'
import TornEdge from './TornEdge'

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string
  title: string
  description?: string
  breadcrumb: string
}) {
  return (
    <section className="relative overflow-hidden bg-brand-900 pt-16 text-white sm:pt-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />
      <Container className="relative">
        <div className="flex items-center gap-1.5 text-xs text-brand-300">
          <Link href="/" className="flex items-center gap-1 hover:text-white">
            <Home className="h-3.5 w-3.5" /> Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-brand-100">{breadcrumb}</span>
        </div>

        <span className="mt-6 inline-flex items-center rounded-full bg-clay-400 px-3 py-1 text-xs font-bold tracking-wide text-brand-950 uppercase">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-extrabold tracking-[0.08em] text-clay-400 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-xl text-balance text-brand-100/85">
            {description}
          </p>
        )}
      </Container>
      <TornEdge fill="var(--color-sand-50)" className="mt-12 -mb-px" seed={13} />
    </section>
  )
}
