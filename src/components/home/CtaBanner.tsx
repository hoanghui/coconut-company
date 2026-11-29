import { ArrowRight, PhoneCall } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { company } from '../../data/company'

export default function CtaBanner() {
  return (
    <section className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-8 py-14 text-center sm:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '22px 22px',
            }}
          />
          <div className="relative">
            <h2 className="text-balance font-display text-3xl font-semibold text-white sm:text-4xl">
              Sẵn sàng hợp tác cùng {company.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance text-brand-100/90">
              Nhận báo giá theo số lượng, quy cách đóng gói và tư vấn kỹ thuật
              phối trộn giá thể phù hợp với mô hình canh tác của bạn.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/lien-he" variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
                Yêu cầu báo giá
              </Button>
              <a
                href={`tel:${company.hotline.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                {company.hotline}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
