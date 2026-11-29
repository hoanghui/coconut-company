import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Newspaper } from 'lucide-react'
import Container from '@/components/ui/Container'
import CmsImage from '@/components/ui/CmsImage'
import JsonLd from '@/components/ui/JsonLd'
import SectionHeading from '@/components/ui/SectionHeading'
import NewsCard from '@/components/news/NewsCard'
import { getArticleBySlug, getArticles, getSiteContent } from '@/lib/data'
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const revalidate = 300

type Params = Promise<{ slug: string }>

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export async function generateStaticParams() {
  try {
    const articles = await getArticles({ limit: 500 })
    return articles.map((a) => ({ slug: a.slug }))
  } catch (err) {
    console.warn('[articles] generateStaticParams skipped:', (err as Error).message)
    return []
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Không tìm thấy bài viết', robots: { index: false } }
  return buildMetadata({
    title: article.seo.title || article.title,
    description: article.seo.description || article.excerpt,
    path: `/tin-tuc/${article.slug}`,
    image: article.seo.image ?? article.cover,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  })
}

export default async function NewsDetail({ params }: { params: Params }) {
  const { slug } = await params
  const [article, { company }, latest] = await Promise.all([
    getArticleBySlug(slug),
    getSiteContent(),
    getArticles({ limit: 4 }),
  ])
  if (!article) notFound()

  const related = latest.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(article, company),
          breadcrumbJsonLd([
            { name: 'Trang chủ', path: '/' },
            { name: 'Tin tức', path: '/tin-tuc' },
            { name: article.title, path: `/tin-tuc/${article.slug}` },
          ]),
        ]}
      />
      <section className="border-b border-brand-100 bg-white py-6">
        <Container>
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900"
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại tin tức
          </Link>
        </Container>
      </section>

      <article className="py-14 lg:py-20">
        <Container className="max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-medium text-brand-600">
            <span className="rounded-full bg-brand-100 px-2.5 py-1">{article.category.label}</span>
            <span className="flex items-center gap-1 text-brand-900/50">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </span>
          </div>

          <h1 className="mt-4 text-balance font-display text-3xl font-semibold text-brand-950 sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-balance text-lg leading-relaxed text-brand-900/70">{article.excerpt}</p>

          <CmsImage
            image={article.cover}
            seed={article.slug}
            icon={Newspaper}
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="mt-10 aspect-[16/9] rounded-3xl shadow-soft"
          />

          <div className="article-body mt-10">
            {article.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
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
