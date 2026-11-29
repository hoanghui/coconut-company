import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Container from '@/components/ui/Container'
import PageHero from '@/components/ui/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import ContactForm from '@/components/contact/ContactForm'
import { getSiteContent } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const { company } = await getSiteContent()
  return buildMetadata({
    title: 'Liên hệ & báo giá',
    description: `Liên hệ ${company.name} để nhận báo giá xơ dừa, mụn dừa và tư vấn kỹ thuật. Hotline ${company.hotline}.`,
    path: '/lien-he',
  })
}

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { company } = await getSiteContent()
  const sp = await searchParams
  const product = typeof sp['san-pham'] === 'string' ? sp['san-pham'].slice(0, 150) : ''

  const infoCards = [
    { icon: MapPin, title: 'Địa chỉ', lines: [company.address, company.factoryAddress] },
    { icon: Phone, title: 'Hotline', lines: [company.hotline, company.hotlineSecondary] },
    { icon: Mail, title: 'Email', lines: [company.email] },
    { icon: Clock, title: 'Giờ làm việc', lines: [company.workingHours] },
  ]

  const mapQuery =
    company.latitude != null && company.longitude != null
      ? `${company.latitude},${company.longitude}`
      : company.factoryAddress || company.address

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Trang chủ', path: '/' }, { name: 'Liên hệ', path: '/lien-he' }])} />
      <PageHero
        breadcrumb="Liên hệ"
        eyebrow="Kết nối với chúng tôi"
        title="Nhận báo giá và tư vấn kỹ thuật miễn phí"
        description="Để lại thông tin, đội ngũ kinh doanh của chúng tôi sẽ liên hệ trong vòng 24 giờ làm việc."
      />

      <section className="py-16 lg:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-brand-950">{title}</h3>
                {lines.filter(Boolean).map((line) => (
                  <p key={line} className="mt-1 text-sm leading-relaxed text-brand-900/70">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-brand-100 bg-white p-7 shadow-soft sm:p-10">
                <h2 className="font-display text-2xl font-semibold text-brand-950">Gửi yêu cầu báo giá</h2>
                <p className="mt-2 text-sm text-brand-900/70">
                  Vui lòng cung cấp thông tin sản phẩm, số lượng dự kiến để chúng tôi báo giá chính xác nhất.
                </p>
                <ContactForm
                  companyName={company.name}
                  defaultSubject={product ? `Báo giá: ${product}` : 'Liên hệ chung'}
                  defaultMessage={product ? `Tôi muốn nhận báo giá sản phẩm "${product}". Số lượng dự kiến: ` : ''}
                  sourcePage={product ? `/lien-he?san-pham=${product}` : '/lien-he'}
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-brand-100 shadow-soft">
                <iframe
                  title={`Bản đồ ${company.name}`}
                  className="h-full min-h-[320px] w-full"
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
