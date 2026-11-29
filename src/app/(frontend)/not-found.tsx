import type { Metadata } from 'next'
import { Compass } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Không tìm thấy trang',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-24">
      <Container className="flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
          <Compass className="h-8 w-8" />
        </span>
        <p className="mt-6 font-display text-6xl font-semibold text-brand-950">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-brand-950">
          Không tìm thấy trang bạn yêu cầu
        </h1>
        <p className="mt-2 max-w-sm text-sm text-brand-900/70">
          Trang bạn tìm có thể đã bị di chuyển hoặc không còn tồn tại.
        </p>
        <Button to="/" variant="primary" className="mt-8">
          Về trang chủ
        </Button>
      </Container>
    </section>
  )
}
