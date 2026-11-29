import { ArrowRight, Leaf, ShieldCheck, Sprout } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import ArtPanel from '../ui/ArtPanel'
import { company } from '../../data/company'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand-50">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, var(--color-brand-100) 0%, transparent 45%), radial-gradient(circle at 85% 0%, var(--color-clay-100) 0%, transparent 40%)',
        }}
      />

      <Container className="grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span
            className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-700 uppercase"
            style={{ animationDelay: '0ms' }}
          >
            <Sprout className="h-3.5 w-3.5" />
            Từ vùng nguyên liệu Bến Tre
          </span>

          <h1
            className="mt-6 animate-fade-up text-balance text-4xl font-semibold text-brand-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            style={{ animationDelay: '90ms' }}
          >
            Xơ dừa &amp; mụn dừa sạch,
            <span className="text-brand-600"> chuẩn xuất khẩu</span> cho nông
            nghiệp hiện đại
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-balance text-base leading-relaxed text-brand-900/75 sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            {company.description}
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '270ms' }}
          >
            <Button to="/san-pham" variant="primary" icon={<ArrowRight className="h-4 w-4" />}>
              Khám phá sản phẩm
            </Button>
            <Button to="/lien-he" variant="outline">
              Liên hệ tư vấn
            </Button>
          </div>

          <div
            className="mt-10 flex animate-fade-up flex-wrap gap-x-8 gap-y-3 border-t border-brand-100 pt-6 text-sm text-brand-900/70"
            style={{ animationDelay: '360ms' }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-brand-600" />
              Kiểm định EC/pH từng lô hàng
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-4.5 w-4.5 text-brand-600" />
              100% nguyên liệu hữu cơ tự nhiên
            </div>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="grid grid-cols-2 gap-4">
            <ArtPanel
              seed="hero-main"
              icon={Sprout}
              className="col-span-2 aspect-[16/10] rounded-3xl shadow-lift transition-transform duration-500 hover:scale-[1.02]"
            />
            <ArtPanel
              seed="hero-a"
              icon={Leaf}
              className="aspect-square rounded-2xl shadow-soft transition-transform duration-500 hover:scale-[1.02]"
            />
            <ArtPanel
              seed="hero-b"
              icon={ShieldCheck}
              className="aspect-square rounded-2xl shadow-soft transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>

          <div
            className="absolute -bottom-6 -left-6 hidden max-w-[220px] animate-fade-up rounded-2xl bg-white p-4 shadow-lift ring-1 ring-brand-100 sm:block"
            style={{ animationDelay: '450ms' }}
          >
            <p className="text-3xl font-semibold text-brand-700">12+</p>
            <p className="mt-1 text-xs leading-snug text-brand-900/70">
              năm kinh nghiệm sản xuất &amp; xuất khẩu xơ dừa
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
