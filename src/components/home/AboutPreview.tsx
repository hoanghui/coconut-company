import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Coconut from './Coconut'
import { getSiteContent } from '@/lib/data'

const points = [
  'Vùng nguyên liệu dừa hữu cơ tại Bến Tre, thu hoạch đúng độ tuổi',
  'Dây chuyền xử lý khép kín, giảm chát – mặn đạt chuẩn nông nghiệp công nghệ cao',
  'Đội ngũ kỹ thuật hỗ trợ tư vấn phối trộn giá thể theo từng loại cây trồng',
]

export default async function AboutPreview() {
  const { stats } = await getSiteContent()

  return (
    <section className="overflow-hidden bg-sand-50 pt-20 pb-24 lg:pt-28 lg:pb-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        <Reveal fx="left">
          <h2 className="text-4xl font-extrabold tracking-wide text-clay-600 sm:text-5xl">Chất lượng từ nguồn</h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-brand-950/80 sm:text-base">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay-400" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal fx="zoom" className="mx-auto">
          <Coconut className="animate-float-3d h-72 w-auto drop-shadow-xl sm:h-96" />
        </Reveal>

        <Reveal fx="right">
          <div className="space-y-7">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="border-b border-dashed border-brand-950/25 pb-5 last:border-0">
                <p className="font-display text-6xl leading-none font-extrabold tracking-wide text-clay-500 sm:text-7xl">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-brand-950/70">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
