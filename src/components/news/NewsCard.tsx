import Link from 'next/link'
import { ArrowUpRight, Calendar, Newspaper } from 'lucide-react'
import CmsImage from '../ui/CmsImage'
import type { ArticleView } from '@/lib/types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export default function NewsCard({ article }: { article: ArticleView }) {
  return (
    <Link
      href={`/tin-tuc/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="overflow-hidden">
        <CmsImage
          image={article.cover}
          seed={article.slug}
          icon={Newspaper}
          className="aspect-[16/10] transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-brand-600">
          <span className="rounded-full bg-brand-100 px-2.5 py-1">{article.category.label}</span>
          <span className="flex items-center gap-1 text-brand-900/50">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(article.publishedAt)}
          </span>
        </div>
        <h3 className="mt-3 font-display text-base font-semibold text-brand-950 line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-brand-900/70">
          {article.excerpt}
        </p>
        <span className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-700 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
          Đọc tiếp <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  )
}
