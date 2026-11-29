import { useMemo, useState } from 'react'
import { Newspaper } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import NewsCard from '../components/news/NewsCard'
import CtaBanner from '../components/home/CtaBanner'
import { articles } from '../data/news'
import clsx from 'clsx'

export default function News() {
  const categories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(articles.map((a) => a.category)))],
    [],
  )
  const [active, setActive] = useState('Tất cả')

  const filtered =
    active === 'Tất cả' ? articles : articles.filter((a) => a.category === active)

  return (
    <>
      <PageHero
        breadcrumb="Tin tức"
        eyebrow="Góc kỹ thuật"
        title="Kiến thức & tin tức ngành xơ dừa"
        description="Kỹ thuật canh tác, kiến thức chọn giá thể và xu hướng xuất khẩu xơ dừa, mụn dừa Việt Nam."
      />

      <section className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={clsx(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active === cat
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-brand-100 bg-white text-brand-900/75 hover:border-brand-300',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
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
