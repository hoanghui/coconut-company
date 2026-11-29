import type { ServerProps } from 'payload'
import Link from 'next/link'

export async function DashboardStats({ payload }: ServerProps) {
  const [newLeads, products, articles] = await Promise.all([
    payload.count({ collection: 'leads', where: { status: { equals: 'new' } } }),
    payload.count({ collection: 'products' }),
    payload.count({ collection: 'articles' }),
  ])

  const cards = [
    { label: 'Liên hệ mới chưa xử lý', value: newLeads.totalDocs, href: '/admin/collections/leads?where[status][equals]=new' },
    { label: 'Sản phẩm', value: products.totalDocs, href: '/admin/collections/products' },
    { label: 'Bài viết', value: articles.totalDocs, href: '/admin/collections/articles' },
  ]

  return (
    <>
      <div className="tpt-dashboard">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="tpt-dashboard__card">
            <div className="tpt-dashboard__value">{c.value}</div>
            <div className="tpt-dashboard__label">{c.label}</div>
          </Link>
        ))}
      </div>
      <div className="tpt-dashboard__actions">
        <Link className="btn btn--style-primary btn--size-medium" href="/admin/collections/products/create">
          + Thêm sản phẩm
        </Link>
        <Link className="btn btn--style-secondary btn--size-medium" href="/admin/collections/articles/create">
          + Viết bài mới
        </Link>
        <Link className="btn btn--style-secondary btn--size-medium" href="/" target="_blank">
          Xem website ↗
        </Link>
      </div>
    </>
  )
}
