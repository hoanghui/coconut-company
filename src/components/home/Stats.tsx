import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import CountUp from '../ui/CountUp'
import { getSiteContent } from '@/lib/data'

export default async function Stats() {
  const { stats } = await getSiteContent()
  return (
    <section className="bg-brand-950 py-16 text-white">
      <Container className="grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, index) => (
          <Reveal key={s.label} delay={index * 90} className="text-center lg:text-left">
            <p className="font-display text-4xl font-semibold sm:text-5xl">
              <CountUp value={s.value} />
            </p>
            <p className="mt-2 text-sm text-brand-300">{s.label}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
