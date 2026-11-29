import { Mail } from 'lucide-react'
import { FacebookIcon, YoutubeIcon } from '../ui/SocialIcons'
import type { CompanyView } from '@/lib/types'

/** Vertical social buttons pinned to the right edge (desktop only). */
export default function SocialRail({ company }: { company: CompanyView }) {
  const items = [
    { href: company.social.facebook, label: 'Facebook', cls: 'bg-[#3b5998]', icon: <FacebookIcon className="h-5 w-5" /> },
    { href: company.social.youtube, label: 'YouTube', cls: 'bg-[#e52d27]', icon: <YoutubeIcon className="h-5 w-5" /> },
    { href: `mailto:${company.email}`, label: 'Email', cls: 'bg-brand-600', icon: <Mail className="h-5 w-5" /> },
  ].filter((i) => i.href && i.href !== '#')

  return (
    <aside aria-label="Mạng xã hội" className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 flex-col md:flex">
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          target={i.href!.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={i.label}
          className={`${i.cls} flex h-12 w-12 items-center justify-center text-white transition-all duration-200 hover:w-14 hover:brightness-110`}
        >
          {i.icon}
        </a>
      ))}
    </aside>
  )
}
