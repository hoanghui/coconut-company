import { type FormEvent, useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { company } from '../data/company'

const infoCards = [
  {
    icon: MapPin,
    title: 'Địa chỉ nhà máy',
    lines: [company.address, company.factoryAddress],
  },
  {
    icon: Phone,
    title: 'Hotline',
    lines: [company.hotline, company.hotlineSecondary],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [company.email],
  },
  {
    icon: Clock,
    title: 'Giờ làm việc',
    lines: [company.workingHours],
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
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
              <div
                key={title}
                className="rounded-2xl border border-brand-100 bg-white p-6 shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-brand-950">
                  {title}
                </h3>
                {lines.map((line) => (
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
                <h2 className="font-display text-2xl font-semibold text-brand-950">
                  Gửi yêu cầu báo giá
                </h2>
                <p className="mt-2 text-sm text-brand-900/70">
                  Vui lòng cung cấp thông tin sản phẩm, số lượng dự kiến để
                  chúng tôi báo giá chính xác nhất.
                </p>

                {submitted ? (
                  <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-brand-50 py-14 text-center">
                    <MessageCircle className="h-10 w-10 text-brand-600" />
                    <p className="font-display text-lg font-semibold text-brand-900">
                      Cảm ơn bạn đã liên hệ!
                    </p>
                    <p className="max-w-sm text-sm text-brand-900/70">
                      Đội ngũ {company.name} sẽ phản hồi bạn trong thời gian sớm nhất.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900">
                      Họ và tên
                      <input
                        required
                        type="text"
                        placeholder="Nguyễn Văn A"
                        className="rounded-xl border border-brand-100 px-4 py-3 text-sm outline-none focus:border-brand-400"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900">
                      Số điện thoại
                      <input
                        required
                        type="tel"
                        placeholder="09xx xxx xxx"
                        className="rounded-xl border border-brand-100 px-4 py-3 text-sm outline-none focus:border-brand-400"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900 sm:col-span-2">
                      Email
                      <input
                        type="email"
                        placeholder="ban@congty.com"
                        className="rounded-xl border border-brand-100 px-4 py-3 text-sm outline-none focus:border-brand-400"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900 sm:col-span-2">
                      Nhu cầu sản phẩm
                      <textarea
                        rows={4}
                        placeholder="Ví dụ: 5 tấn mụn dừa đã xử lý, giao tại Đồng Nai..."
                        className="resize-none rounded-xl border border-brand-100 px-4 py-3 text-sm outline-none focus:border-brand-400"
                      />
                    </label>
                    <Button
                      type="submit"
                      variant="primary"
                      className="sm:col-span-2"
                      icon={<Send className="h-4 w-4" />}
                    >
                      Gửi yêu cầu
                    </Button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-brand-100 shadow-soft">
                <iframe
                  title="Bản đồ nhà máy Tiến Phước Tài"
                  className="h-full w-full"
                  loading="lazy"
                  src="https://maps.google.com/maps?q=B%E1%BA%BFn%20Tre%2C%20Vi%E1%BB%87t%20Nam&t=&z=11&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
