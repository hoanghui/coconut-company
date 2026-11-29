import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Phone } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { company } from '../../data/company'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-sand-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      <a
        href={`tel:${company.hotline.replace(/\s/g, '')}`}
        className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-clay-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lift transition-transform hover:scale-105 sm:right-8 sm:bottom-8"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">{company.hotline}</span>
      </a>
    </div>
  )
}
