import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Tilt3D from '../ui/Tilt3D'
import { getSiteContent } from '@/lib/data'

/** Each step is a full-width "stage" that rotates through 3D as you scroll past it. */
export default async function Process() {
  const { processSteps } = await getSiteContent()

  return (
    <section className="bg-sand-50">
      <Container className="py-20 text-center lg:py-28">
        <Reveal>
          <h2 className="text-4xl font-extrabold tracking-[0.08em] text-brand-700 sm:text-6xl">Tâm huyết từng công đoạn</h2>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-brand-950/70">
            Quy trình khép kín {processSteps.length} bước giúp kiểm soát chất lượng đồng đều trên mọi lô hàng, từ nguyên liệu
            thô đến thành phẩm xuất xưởng.
          </p>
        </Reveal>
      </Container>

      {processSteps.map((step, index) => (
        <div
          key={step.title}
          className={
            index % 2 === 0
              ? 'bg-gradient-to-b from-sand-50 via-brand-700 to-sand-100'
              : 'bg-gradient-to-b from-sand-100 via-brand-800 to-sand-50'
          }
        >
          <Tilt3D max={14} className="mx-auto flex min-h-[52vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center text-white">
            <span aria-hidden className="mb-6 block h-16 w-[3px] rounded-full bg-sun-400" />
            <span className="font-display text-xl font-bold tracking-[0.4em] text-sun-400">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-balance text-3xl leading-tight font-extrabold tracking-wide uppercase sm:text-5xl">
              {step.title}
            </h3>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/85 sm:text-lg">{step.description}</p>
          </Tilt3D>
        </div>
      ))}
    </section>
  )
}
