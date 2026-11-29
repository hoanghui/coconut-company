import { CheckCircle2, Factory } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ArtPanel from '../ui/ArtPanel'
import Button from '../ui/Button'
import { stats } from '../../data/company'

const points = [
  'Vùng nguyên liệu dừa hữu cơ tại Bến Tre, thu hoạch đúng độ tuổi',
  'Dây chuyền xử lý khép kín, giảm chát – mặn đạt chuẩn nông nghiệp công nghệ cao',
  'Đội ngũ kỹ thuật hỗ trợ tư vấn phối trộn giá thể theo từng loại cây trồng',
]

export default function AboutPreview() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <ArtPanel
            seed="about-a"
            icon={Factory}
            className="col-span-2 aspect-[16/9] rounded-3xl shadow-soft"
          />
          <div className="col-span-2 grid grid-cols-2 gap-4">
            {stats.slice(0, 2).map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft"
              >
                <p className="font-display text-3xl font-semibold text-brand-700">
                  {s.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-brand-900/70">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Về chúng tôi"
            title="Hơn một thập kỷ gắn bó với ngành dừa Việt Nam"
            description="Tiến Phước Tài khởi nguồn từ vùng đất Bến Tre — thủ phủ dừa của Việt Nam, không ngừng đầu tư công nghệ xử lý để mang đến nguồn nguyên liệu xơ dừa, mụn dừa an toàn, ổn định cho nông nghiệp trong nước và xuất khẩu."
          />

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span className="text-sm leading-relaxed text-brand-900/80 sm:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <Button to="/gioi-thieu" variant="outline" className="mt-9">
            Tìm hiểu về chúng tôi
          </Button>
        </div>
      </Container>
    </section>
  )
}
