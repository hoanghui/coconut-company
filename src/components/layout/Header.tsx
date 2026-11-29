import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Mail, Menu, Phone, Sprout, X } from 'lucide-react'
import clsx from 'clsx'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { FacebookIcon, YoutubeIcon } from '../ui/SocialIcons'
import { company, navLinks } from '../../data/company'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  return (
    <div className="sticky top-0 z-50">
      <div className="hidden bg-brand-950 text-brand-100 sm:block">
        <Container className="flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a href={`tel:${company.hotline.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" /> {company.hotline}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" /> {company.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-brand-300">{company.workingHours}</span>
            <div className="flex items-center gap-3">
              <a href={company.social.facebook} aria-label="Facebook" className="hover:text-white">
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a href={company.social.youtube} aria-label="Youtube" className="hover:text-white">
                <YoutubeIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Container>
      </div>

      <header
        className={clsx(
          'border-b transition-colors duration-200',
          scrolled
            ? 'border-brand-100 bg-sand-50/90 backdrop-blur-md'
            : 'border-transparent bg-sand-50',
        )}
      >
        <Container className="flex h-18 items-center justify-between py-3">
          <NavLink to="/" className="group flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-soft transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Sprout className="h-5.5 w-5.5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-brand-950">
                {company.name}
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-brand-600 uppercase">
                Xơ dừa &amp; Mụn dừa
              </span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5',
                    isActive
                      ? 'bg-brand-100 text-brand-800'
                      : 'text-brand-900/80 hover:bg-brand-50 hover:text-brand-800',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button to="/lien-he" variant="primary">
              Nhận báo giá
            </Button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-900 hover:bg-brand-100 lg:hidden"
            aria-label="Mở menu"
          >
            <X
              className={clsx(
                'absolute h-5 w-5 transition-all duration-200',
                open ? 'rotate-0 opacity-100' : '-rotate-45 opacity-0',
              )}
            />
            <Menu
              className={clsx(
                'absolute h-5 w-5 transition-all duration-200',
                open ? 'rotate-45 opacity-0' : 'rotate-0 opacity-100',
              )}
            />
          </button>
        </Container>

        <div
          className={clsx(
            'grid overflow-hidden border-brand-100 bg-sand-50 transition-all duration-300 ease-out lg:hidden',
            open ? 'grid-rows-[1fr] border-t opacity-100' : 'grid-rows-[0fr] border-t-0 opacity-0',
          )}
        >
          <div className="min-h-0">
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-brand-100 text-brand-800'
                        : 'text-brand-900/80 hover:bg-brand-50',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Button to="/lien-he" variant="primary" className="mt-2 w-full">
                Nhận báo giá
              </Button>
            </Container>
          </div>
        </div>
      </header>
    </div>
  )
}
