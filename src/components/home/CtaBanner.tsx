import { ArrowRight, PhoneCall } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import TornEdge from '../ui/TornEdge'
import { getSiteContent } from '@/lib/data'

export default async function CtaBanner() {
  const { company } = await getSiteContent()

  return (
    <section className="bg-clay-500">
      <TornEdge fill="var(--color-sand-50)" flip seed={9} className="-translate-y-px" />
      <Container className="pb-14 sm:pb-20">
        <Reveal fx="zoom">
          <div className="relative mx-auto max-w-3xl border-2 border-sun-400 bg-brand-900/92 px-6 py-12 text-center sm:px-14 sm:py-16">
            <span aria-hidden className="absolute -top-1 -left-1 h-6 w-6 border-t-4 border-l-4 border-sun-400" />
            <span aria-hidden className="absolute -right-1 -bottom-1 h-6 w-6 border-r-4 border-b-4 border-sun-400" />
            <h2 className="text-balance text-3xl font-extrabold tracking-wide text-sun-300 sm:text-5xl">
              Sẵn sàng hợp tác cùng {company.name}?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-white/85">
              Nhận báo giá theo số lượng, quy cách đóng gói và tư vấn kỹ thuật phối trộn giá thể phù hợp với mô hình canh tác của bạn.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/lien-he" variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
                Yêu cầu báo giá
              </Button>
              <a
                href={`tel:${company.hotline.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                {company.hotline}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
