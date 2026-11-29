import { FileText, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import type { CompanyView } from '@/lib/types'

/** Desktop: floating hotline pill. Mobile: sticky Call / Zalo / Quote bar. */
export default function ContactBar({ company }: { company: CompanyView }) {
  const tel = `tel:${company.hotline.replace(/\s/g, '')}`
  const zalo = company.social.zalo || `https://zalo.me/${company.hotline.replace(/\s/g, '')}`

  return (
    <>
      <a
        href={tel}
        className="fixed right-8 bottom-8 z-50 hidden items-center gap-2 rounded-full bg-clay-400 px-4 py-3.5 text-sm font-semibold text-brand-950 shadow-lift transition-transform hover:scale-105 md:flex"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-950/40" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-950" />
        </span>
        <Phone className="h-4 w-4" />
        <span>{company.hotline}</span>
      </a>

      <nav
        aria-label="Liên hệ nhanh"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-brand-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <a href={tel} className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-brand-700">
          <Phone className="h-5 w-5" /> Gọi ngay
        </a>
        <a
          href={zalo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-brand-700"
        >
          <MessageCircle className="h-5 w-5" /> Zalo
        </a>
        <Link href="/lien-he" className="flex flex-col items-center gap-1 bg-clay-400 py-2.5 text-xs font-semibold text-brand-950">
          <FileText className="h-5 w-5" /> Báo giá
        </Link>
      </nav>
    </>
  )
}
