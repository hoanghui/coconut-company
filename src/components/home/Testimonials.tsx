import { Quote } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { getSiteContent } from '@/lib/data'

export default async function Testimonials() {
  const { testimonials } = await getSiteContent()
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Khách hàng nói gì"
          title="Được tin dùng bởi nhà vườn & đối tác xuất khẩu"
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
                <Quote className="h-8 w-8 text-clay-400" strokeWidth={1.5} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-900/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-brand-100 pt-4">
                  <p className="font-display text-sm font-semibold text-brand-950">
                    {t.name}
                  </p>
                  <p className="text-xs text-brand-900/60">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
