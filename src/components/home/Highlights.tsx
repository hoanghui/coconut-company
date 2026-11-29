import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import TornEdge from '../ui/TornEdge'
import Tilt3D from '../ui/Tilt3D'

const quality = [
  { value: '≤ 0,5', unit: 'mS/cm', label: 'Chỉ số EC được kiểm soát nghiêm ngặt trên từng lô hàng' },
  { value: '5,5–6,5', unit: 'pH', label: 'Độ pH ổn định, an toàn cho bộ rễ cây trồng' },
  { value: '30–40%', unit: 'độ ẩm', label: 'Độ ẩm chuẩn, tiện bảo quản và vận chuyển' },
]
const logistics = [
  { value: '5kg', label: 'Bao & khối nén nhỏ gọn cho nhà vườn' },
  { value: '200kg', label: 'Kiện ép lớn cho đơn hàng công nghiệp' },
  { value: '20+', label: 'Quốc gia nhận hàng xuất khẩu' },
]

export default function Highlights() {
  return (
    <section className="relative bg-sand-100">
      <TornEdge fill="var(--color-sand-50)" flip seed={21} className="-translate-y-px" />
      <Container className="pb-24 lg:pb-32">
        <Tilt3D max={10}>
          {/* Organic lime blob — our own path */}
          <div className="relative mx-auto max-w-5xl">
            <svg aria-hidden viewBox="0 0 1000 900" className="absolute inset-0 h-full w-full drop-shadow-2xl" preserveAspectRatio="none">
              <path
                fill="var(--color-clay-500)"
                d="M500 10 C 560 10 600 60 650 80 C 760 110 900 110 950 230 C 1000 350 960 450 975 560 C 990 700 930 820 780 860 C 640 895 560 870 470 880 C 350 890 210 890 120 790 C 40 700 70 590 40 480 C 10 360 70 250 170 170 C 270 90 340 80 400 50 C 440 30 470 10 500 10 Z"
              />
              <path
                fill="#fff"
                opacity="0.08"
                d="M230 150 C 330 80 460 60 560 90 C 450 110 330 160 250 250 C 200 300 160 280 230 150 Z"
              />
            </svg>

            <div className="relative px-8 py-16 text-center text-brand-950 sm:px-16 sm:py-24">
              <Reveal>
                <h2 className="mx-auto max-w-2xl text-balance text-2xl font-extrabold tracking-wide sm:text-4xl">
                  Giá thể xơ dừa nổi bật với chất lượng ổn định và sạch chát, mặn
                </h2>
              </Reveal>

              <div className="mt-12 grid gap-10 sm:grid-cols-3">
                {quality.map((q, i) => (
                  <Reveal key={q.label} delay={i * 110} fx="zoom">
                    <p className="font-display text-5xl leading-none font-extrabold text-brand-900 sm:text-6xl">{q.value}</p>
                    <p className="mt-1 font-display text-xl font-bold tracking-widest text-white uppercase">{q.unit}</p>
                    <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-snug text-brand-950/80">{q.label}</p>
                  </Reveal>
                ))}
              </div>

              <div aria-hidden className="mx-auto my-12 h-0 w-4/5 border-t-2 border-dashed border-brand-950/35" />

              <Reveal>
                <h3 className="mx-auto max-w-xl text-balance text-xl font-extrabold tracking-wider uppercase sm:text-2xl">
                  Đóng gói linh hoạt, giao hàng toàn quốc &amp; xuất khẩu
                </h3>
              </Reveal>
              <div className="mt-10 grid gap-10 sm:grid-cols-3">
                {logistics.map((l, i) => (
                  <Reveal key={l.label} delay={i * 110} fx="zoom">
                    <p className="font-display text-6xl leading-none font-extrabold text-sun-300 [text-shadow:0_2px_0_rgb(8_26_54/0.35)] sm:text-7xl">
                      {l.value}
                    </p>
                    <p className="mx-auto mt-3 max-w-[15rem] text-sm leading-snug text-brand-950/85">{l.label}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Tilt3D>
      </Container>
    </section>
  )
}
