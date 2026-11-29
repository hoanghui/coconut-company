import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Highlights from '@/components/home/Highlights'
import AboutPreview from '@/components/home/AboutPreview'
import ProductsPreview from '@/components/home/ProductsPreview'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import NewsPreview from '@/components/home/NewsPreview'
import CtaBanner from '@/components/home/CtaBanner'
import { getSiteContent } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const { company, seo } = await getSiteContent()
  return buildMetadata({
    title: seo.title || `${company.name} | Xơ dừa & Mụn dừa chất lượng cao`,
    description: seo.description || company.description,
    path: '/',
    image: seo.image,
  })
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Highlights />
      <ProductsPreview />
      <Process />
      <Testimonials />
      <NewsPreview />
      <CtaBanner />
    </>
  )
}
