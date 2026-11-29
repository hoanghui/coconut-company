'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, Phone, Sprout, X } from 'lucide-react'
import clsx from 'clsx'
import Container from '../ui/Container'
import { navLinks } from '@/data/company'
import type { CategoryView, CompanyView } from '@/lib/types'

export default function Header({ company, categories }: { company: CompanyView; categories: CategoryView[] }) {
  const pathname = usePathname()
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))
  // Menu is "open for this path": navigating anywhere else closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="sticky top-0 z-50">
      {/* Lime utility bar */}
      <div className="hidden bg-clay-400 text-brand-950 sm:block">
        <Container className="flex h-9 items-center justify-end gap-4 text-[13px] font-medium">
          <a href={`tel:${company.hotline.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:underline">
            <Phone className="h-3.5 w-3.5" /> Hotline {company.hotline}
          </a>
          <span aria-hidden className="opacity-40">|</span>
          <Link href="/lien-he" className="hover:underline">Nhận báo giá</Link>
          <span aria-hidden className="opacity-40">|</span>
          <Link href="/lien-he" className="hover:underline">Liên hệ</Link>
        </Container>
      </div>

      <header
        className={clsx(
          'border-b transition-all duration-200',
          scrolled ? 'border-brand-100 bg-white/90 shadow-soft backdrop-blur-md' : 'border-transparent bg-white',
        )}
      >
        <Container className={clsx('flex items-center justify-between transition-all duration-200', scrolled ? 'h-16' : 'h-20')}>
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay-400 text-brand-900 shadow-soft transition-transform duration-500 group-hover:[transform:rotateY(360deg)]">
              <Sprout className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-2xl font-extrabold tracking-wide text-brand-700 uppercase">
                {company.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-clay-600 uppercase">Xơ dừa &amp; Mụn dừa</span>
            </span>
          </Link>

          <nav aria-label="Menu chính" className="hidden items-center lg:flex [perspective:900px]">
            {navLinks.map((link) => {
              const hasMenu = link.to === '/san-pham' && categories.length > 0
              return (
                <div key={link.to} className="group relative">
                  <Link
                    href={link.to}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                    className={clsx(
                      'relative flex items-center gap-1 px-4 py-6 font-display text-[17px] font-semibold tracking-wide uppercase transition-colors',
                      'after:absolute after:inset-x-4 after:bottom-4 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-clay-400 after:transition-transform after:duration-300 hover:after:scale-x-100',
                      isActive(link.to) ? 'text-brand-700 after:scale-x-100' : 'text-brand-900 hover:text-brand-600',
                    )}
                  >
                    {link.label}
                    {hasMenu && <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />}
                  </Link>

                  {hasMenu && (
                    // 3D flip-down dropdown: hinges from its top edge
                    <div
                      className={clsx(
                        'invisible absolute top-full left-0 w-72 origin-top rounded-b-2xl bg-white p-3 opacity-0 shadow-lift',
                        '[transform:rotateX(-70deg)] transition-all duration-300 ease-out [transform-style:preserve-3d]',
                        'group-focus-within:visible group-focus-within:opacity-100 group-focus-within:[transform:rotateX(0)]',
                        'group-hover:visible group-hover:opacity-100 group-hover:[transform:rotateX(0)]',
                      )}
                    >
                      {categories.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/san-pham?danh-muc=${c.slug}`}
                          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-brand-900 hover:bg-clay-100"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-brand-900 hover:bg-brand-50 lg:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
          >
            <X className={clsx('absolute h-6 w-6 transition-all duration-200', open ? 'rotate-0 opacity-100' : '-rotate-45 opacity-0')} />
            <Menu className={clsx('absolute h-6 w-6 transition-all duration-200', open ? 'rotate-45 opacity-0' : 'rotate-0 opacity-100')} />
          </button>
        </Container>

        {/* Mobile menu: also flips down in 3D */}
        <div className="overflow-hidden lg:hidden [perspective:900px]">
          <div
            className={clsx(
              'origin-top border-t border-brand-100 bg-white transition-all duration-300 ease-out',
              open ? 'max-h-[80vh] opacity-100 [transform:rotateX(0)]' : 'max-h-0 opacity-0 [transform:rotateX(-60deg)]',
            )}
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  href={link.to}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  className={clsx(
                    'rounded-xl px-4 py-3 font-display text-lg font-semibold tracking-wide uppercase transition-colors',
                    isActive(link.to) ? 'bg-clay-100 text-brand-700' : 'text-brand-900 hover:bg-brand-50',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </Container>
          </div>
        </div>
      </header>
    </div>
  )
}
