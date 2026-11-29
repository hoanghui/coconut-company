import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { processSteps } from '../../data/company'

export default function Process() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Quy trình sản xuất"
          title="Từ trái dừa đến giá thể đạt chuẩn"
          description="Quy trình khép kín 6 bước giúp kiểm soát chất lượng đồng đều trên mọi lô hàng, từ nguyên liệu thô đến thành phẩm xuất xưởng."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90}>
              <div className="relative h-full rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
                <span className="font-display text-5xl font-semibold text-brand-100">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-brand-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-900/70">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
