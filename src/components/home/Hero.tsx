import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import TornEdge from '../ui/TornEdge'
import HeroScene from './HeroScene'
import { PalmBack, PalmFront } from './PalmScene'
import { getSiteContent } from '@/lib/data'

export default async function Hero() {
  const { company, heroImage } = await getSiteContent()

  return (
    <section className="relative bg-sand-50">
      <div className="relative h-[86vh] min-h-[600px] overflow-hidden bg-brand-950">
        <HeroScene className="absolute inset-0">
          {/* Back layer: uploaded drone photo if the CMS has one, otherwise the built-in canopy artwork */}
          <div data-depth="0.28" className="absolute -inset-x-10 -top-10 -bottom-24 will-change-transform">
            {heroImage ? (
              <Image src={heroImage.url} alt={heroImage.alt} fill priority sizes="100vw" className="object-cover" />
            ) : (
              <PalmBack />
            )}
          </div>

          <div data-depth="0.1" className="absolute inset-0 flex flex-col items-center justify-center px-4 pb-24 text-center will-change-transform">
            <h1 className="animate-fade-up leading-none" style={{ textShadow: '0 6px 30px rgb(8 26 54 / 0.45)' }}>
              <span className="block text-[clamp(64px,13vw,190px)] font-extrabold tracking-[0.2em] text-clay-400 [margin-right:-0.2em]">
                XƠ DỪA
              </span>
              <span
                className="mt-2 block text-[clamp(34px,7vw,108px)] font-extrabold tracking-[0.1em] text-white animate-fade-up"
                style={{ animationDelay: '140ms' }}
              >
                CHUẨN XUẤT KHẨU
              </span>
            </h1>
          </div>

          {!heroImage && (
            <div data-depth="-0.14" className="pointer-events-none absolute -inset-x-20 -bottom-24 top-1/3 will-change-transform">
              <PalmFront />
            </div>
          )}
        </HeroScene>

        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-950/55 to-transparent" />
        <TornEdge className="absolute inset-x-0 bottom-0" fill="var(--color-sand-50)" seed={3} />
      </div>

      {/* Navy statement card overlapping the banner, with yellow corner brackets */}
      <Container className="relative z-10 -mt-28 max-w-3xl sm:-mt-36">
        <div className="relative animate-fade-up px-3 sm:px-8" style={{ animationDelay: '300ms' }}>
          <span aria-hidden className="absolute top-0 left-0 h-16 w-16 border-t-[5px] border-l-[5px] border-sun-400 sm:h-24 sm:w-24" />
          <span aria-hidden className="absolute top-0 right-0 h-16 w-16 border-t-[5px] border-r-[5px] border-sun-400 sm:h-24 sm:w-24" />
          <div className="mx-3 rounded-[28px] bg-brand-700 px-6 py-10 text-center text-white shadow-lift sm:mx-6 sm:px-14 sm:py-14">
            <p className="text-balance text-lg leading-relaxed sm:text-2xl sm:leading-[1.7]">{company.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/san-pham" variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
                Khám phá sản phẩm
              </Button>
              <Button to="/lien-he" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                Nhận báo giá
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
