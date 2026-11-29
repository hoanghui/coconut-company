import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Barlow_Condensed } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactBar from '@/components/layout/ContactBar'
import SocialRail from '@/components/layout/SocialRail'
import JsonLd from '@/components/ui/JsonLd'
import { getProductCategories, getSiteContent } from '@/lib/data'
import { organizationJsonLd, siteUrl, websiteJsonLd } from '@/lib/seo'
import './globals.css'

const sans = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam',
  display: 'swap',
})
const display = Barlow_Condensed({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#1d4079',
}

export async function generateMetadata(): Promise<Metadata> {
  const { company, seo } = await getSiteContent()
  const title = seo.title || `${company.name} | Xơ dừa & Mụn dừa chất lượng cao`
  const description = seo.description || company.description
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${company.name}` },
    description,
    applicationName: company.name,
    openGraph: {
      siteName: company.name,
      locale: 'vi_VN',
      type: 'website',
      title,
      description,
      images: [{ url: '/og', width: 1200, height: 630, alt: title }],
    },
    alternates: { canonical: '/' },
    icons: { icon: '/favicon.svg' },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [{ company }, categories] = await Promise.all([
    getSiteContent(),
    getProductCategories().catch(() => []),
  ])

  return (
    <html lang="vi" className={`${sans.variable} ${display.variable}`}>
      <body>
        <JsonLd data={[organizationJsonLd(company), websiteJsonLd(company)]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-800"
        >
          Bỏ qua tới nội dung chính
        </a>
        <div className="flex min-h-screen flex-col bg-sand-50 pb-14 md:pb-0">
          <Header company={company} categories={categories} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ContactBar company={company} />
          <SocialRail company={company} />
        </div>
      </body>
    </html>
  )
}
