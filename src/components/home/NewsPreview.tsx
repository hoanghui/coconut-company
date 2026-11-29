import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import NewsCard from '../news/NewsCard'
import { getArticles } from '@/lib/data'

export default async function NewsPreview() {
  const latest = await getArticles({ limit: 3 })

  return (
    <section className="bg-brand-50/50 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Góc kỹ thuật"
            title="Kiến thức & tin tức ngành xơ dừa"
            description="Cập nhật kỹ thuật canh tác, cách nhận biết giá thể đạt chuẩn và xu hướng ngành dừa Việt Nam."
          />
          <Button to="/tin-tuc" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
            Xem tất cả bài viết
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article, index) => (
            <Reveal key={article.slug} delay={index * 90}>
              <NewsCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
