import type { Metadata } from 'next'
import { Factory, Handshake, Leaf, Target } from 'lucide-react'
import Container from '@/components/ui/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ArtPanel from '@/components/ui/ArtPanel'
import JsonLd from '@/components/ui/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'
import Stats from '@/components/home/Stats'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import CtaBanner from '@/components/home/CtaBanner'
import { getSiteContent } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

const values = [
  {
    icon: Leaf,
    title: 'Bền vững',
    description:
      'Tận dụng tối đa phụ phẩm nông nghiệp, giảm thiểu chất thải ra môi trường.',
  },
  {
    icon: Target,
    title: 'Chính xác',
    description:
      'Kiểm định EC, pH, độ ẩm minh bạch trên từng lô hàng trước khi giao.',
  },
  {
    icon: Handshake,
    title: 'Đồng hành',
    description:
      'Tư vấn kỹ thuật phối trộn giá thể phù hợp với từng mô hình canh tác.',
  },
  {
    icon: Factory,
    title: 'Chủ động nguồn lực',
    description:
      'Sở hữu vùng nguyên liệu và nhà xưởng riêng, chủ động sản lượng quanh năm.',
  },
]

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const { company } = await getSiteContent()
  return buildMetadata({
    title: 'Giới thiệu',
    description: `${company.name} — ${company.shortTagline}. ${company.description}`,
    path: '/gioi-thieu',
  })
}

export default async function About() {
  const { company } = await getSiteContent()
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Trang chủ', path: '/' }, { name: 'Giới thiệu', path: '/gioi-thieu' }])} />
      <PageHero
        breadcrumb="Giới thiệu"
        eyebrow="Câu chuyện thương hiệu"
        title={`${company.name} — bền bỉ cùng cây dừa Việt Nam`}
        description={company.description}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Hành trình"
              title="Từ xưởng sơ chế nhỏ đến nhà cung cấp cho thị trường quốc tế"
              description={`Thành lập từ năm ${company.founded ?? 2012} tại thủ phủ dừa Bến Tre, ${company.name} bắt đầu với một xưởng sơ chế xơ dừa quy mô nhỏ phục vụ thị trường trong nước. Sau hơn một thập kỷ đầu tư dây chuyền xử lý và kiểm định chất lượng, chúng tôi đã trở thành đối tác cung ứng nguyên liệu cho nhiều trang trại công nghệ cao và đối tác xuất khẩu tại châu Á, châu Âu.`}
            />
            <p className="mt-6 text-sm leading-relaxed text-brand-900/75 sm:text-base">
              Chúng tôi tin rằng mỗi phụ phẩm từ trái dừa đều có thể trở thành
              nguồn tài nguyên quý giá cho nông nghiệp, nếu được xử lý đúng
              cách và kiểm soát chất lượng nghiêm ngặt.
            </p>
          </div>
          <ArtPanel
            seed="about-story"
            icon={Factory}
            className="aspect-[4/3] rounded-3xl shadow-lift"
          />
        </Container>
      </section>

      <section className="bg-brand-50/50 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Giá trị cốt lõi"
            title="Những nguyên tắc dẫn lối mọi hoạt động"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-brand-100 bg-white p-6 text-center shadow-soft"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-brand-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-900/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Stats />
      <Process />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
