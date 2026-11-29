import Hero from '../components/home/Hero'
import Highlights from '../components/home/Highlights'
import AboutPreview from '../components/home/AboutPreview'
import ProductsPreview from '../components/home/ProductsPreview'
import Process from '../components/home/Process'
import Stats from '../components/home/Stats'
import Testimonials from '../components/home/Testimonials'
import NewsPreview from '../components/home/NewsPreview'
import CtaBanner from '../components/home/CtaBanner'
import Reveal from '../components/ui/Reveal'

export default function Home() {
  return (
    <>
      <Hero />
      {/* These sections stagger their own cards/items via internal <Reveal> */}
      <Highlights />
      <Reveal>
        <AboutPreview />
      </Reveal>
      <ProductsPreview />
      <Process />
      <Stats />
      <Testimonials />
      <NewsPreview />
      <Reveal>
        <CtaBanner />
      </Reveal>
    </>
  )
}
