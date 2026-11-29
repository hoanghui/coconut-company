import type { Metadata } from 'next'
import { Newspaper } from 'lucide-react'
import Container from '@/components/ui/Container'
import PageHero from '@/components/ui/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import NewsCard from '@/components/news/NewsCard'
import CategoryFilter from '@/components/products/CategoryFilter'
import CtaBanner from '@/components/home/CtaBanner'
import { getArticleCategories, getArticles } from '@/lib/data'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams
  return buildMetadata({
    title: 'Tin tức & kiến thức ngành xơ dừa',
    description:
      'Kỹ thuật canh tác, kiến thức chọn giá thể mụn dừa, xơ dừa và xu hướng xuất khẩu của ngành dừa Việt Nam.',
    path: '/tin-tuc',
    noIndex: Boolean(first(sp['danh-muc'])),
  })
}

export default async function News({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const category = first(sp['danh-muc']) ?? ''
  const [categories, articles] = await Promise.all([
    getArticleCategories(),
    getArticles({ category: category || undefined }),
  ])
  const active = categories.some((c) => c.slug === category) ? category : 'all'

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Trang chủ', path: '/' }, { name: 'Tin tức', path: '/tin-tuc' }])} />
      <PageHero
        breadcrumb="Tin tức"
        eyebrow="Góc kỹ thuật"
        title="Kiến thức & tin tức ngành xơ dừa"
        description="Kỹ thuật canh tác, kiến thức chọn giá thể và xu hướng xuất khẩu xơ dừa, mụn dừa Việt Nam."
      />

      <section className="py-16 lg:py-20">
        <Container>
          <CategoryFilter active={active} categories={categories} basePath="/tin-tuc" allLabel="Tất cả" />

          {articles.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <NewsCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center gap-3 py-16 text-center text-brand-900/60">
              <Newspaper className="h-10 w-10 text-brand-300" />
              <p>Chưa có bài viết trong danh mục này.</p>
            </div>
          )}
        </Container>
      </section>

      <CtaBanner />
    </>
  )
}
