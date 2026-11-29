import { Droplets, Package, Recycle, Truck } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'

const items = [
  {
    icon: Droplets,
    title: 'Kiểm soát EC/pH nghiêm ngặt',
    description:
      'Mỗi lô hàng đều được đo và ghi nhận chỉ số EC, pH, độ ẩm trước khi xuất xưởng.',
  },
  {
    icon: Package,
    title: 'Đa dạng quy cách đóng gói',
    description:
      'Từ bao 5kg, khối nén 5kg đến kiện 200kg — linh hoạt theo nhu cầu khách hàng.',
  },
  {
    icon: Truck,
    title: 'Giao hàng toàn quốc & xuất khẩu',
    description:
      'Hệ thống vận chuyển ổn định, hỗ trợ đóng container xuất khẩu sang 20+ quốc gia.',
  },
  {
    icon: Recycle,
    title: 'Sản xuất bền vững',
    description:
      'Tận dụng phụ phẩm nông nghiệp, quy trình xử lý thân thiện với môi trường.',
  },
]

export default function Highlights() {
  return (
    <section className="border-y border-brand-100 bg-white py-16">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 90}>
              <div className="group h-full rounded-2xl border border-brand-100 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-all duration-200 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-brand-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-900/70">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
