import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Newspaper } from 'lucide-react'
import Container from '../components/ui/Container'
import ArtPanel from '../components/ui/ArtPanel'
import SectionHeading from '../components/ui/SectionHeading'
import NewsCard from '../components/news/NewsCard'
import { articles, getArticleBySlug } from '../data/news'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined

  if (!article) {
    return <Navigate to="/tin-tuc" replace />
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      <section className="border-b border-brand-100 bg-white py-6">
        <Container>
          <Link
            to="/tin-tuc"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại tin tức
          </Link>
        </Container>
      </section>

      <article className="py-14 lg:py-20">
        <Container className="max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-medium text-brand-600">
            <span className="rounded-full bg-brand-100 px-2.5 py-1">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-brand-900/50">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(article.date)}
            </span>
          </div>

          <h1 className="mt-4 text-balance font-display text-3xl font-semibold text-brand-950 sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-balance text-lg leading-relaxed text-brand-900/70">
            {article.excerpt}
          </p>

          <ArtPanel
            seed={article.seed}
            icon={Newspaper}
            className="mt-10 aspect-[16/9] rounded-3xl shadow-soft"
          />

          <div className="prose-content mt-10 space-y-5">
            {article.content.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-brand-900/85">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="bg-brand-50/50 py-16 lg:py-20">
          <Container>
            <SectionHeading eyebrow="Xem thêm" title="Bài viết liên quan" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <NewsCard key={a.slug} article={a} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
