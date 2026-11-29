import Link from 'next/link'
import { Mail, MapPin, Phone, Sprout } from 'lucide-react'
import Container from '../ui/Container'
import { FacebookIcon, YoutubeIcon } from '../ui/SocialIcons'
import { navLinks } from '@/data/company'
import { getProductCategories, getSiteContent } from '@/lib/data'

export default async function Footer() {
  const [{ company }, productCategories] = await Promise.all([
    getSiteContent(),
    getProductCategories().catch(() => []),
  ])
  return (
    <footer className="bg-brand-950 text-brand-100">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold text-white">
              {company.name}
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-brand-300">
            {company.description}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={company.social.facebook || '#'}
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-brand-600"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={company.social.youtube || '#'}
              aria-label="Youtube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-brand-600"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Liên kết
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-brand-300">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link href={link.to} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Sản phẩm
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-brand-300">
            {productCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/san-pham?danh-muc=${cat.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Liên hệ
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-brand-300">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span>{company.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span>
                {company.hotline}
                {company.hotlineSecondary && <> &middot; {company.hotlineSecondary}</>}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span>{company.email}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-brand-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.fullName}. Đã đăng ký bản quyền.
          </p>
          {company.taxId && <p>MST: {company.taxId}</p>}
        </Container>
      </div>
    </footer>
  )
}
