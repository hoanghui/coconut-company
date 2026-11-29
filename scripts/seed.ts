/**
 * Idempotent seed: loads the original website content (src/data/*) into the CMS.
 * Safe to re-run — everything is upserted by slug / email.
 *   pnpm seed
 */
import 'dotenv/config'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { company, processSteps, stats, testimonials } from '../src/data/company'
import { products, productCategories } from '../src/data/products'
import { articles } from '../src/data/news'
import { slugify } from '../src/lib/slugify'

const context = { disableRevalidate: true }

function paragraphsToLexical(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
      })),
    },
  }
}

/** "2.200.000đ / tấn" -> 2200000 ; "Liên hệ" -> undefined */
function parsePrice(price: string): number | undefined {
  const m = price.match(/^([\d.]+)\s*đ/)
  if (!m) return undefined
  const n = Number(m[1].replace(/\./g, ''))
  return Number.isFinite(n) && n > 0 ? n : undefined
}

async function upsert<T extends 'product-categories' | 'article-categories' | 'products' | 'articles'>(
  payload: Payload,
  collection: T,
  slug: string,
  data: Record<string, unknown>,
): Promise<number> {
  const existing = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, context })
  if (existing.docs[0]) {
    const doc = await payload.update({
      collection,
      id: existing.docs[0].id,
      data: data as never,
      context,
    })
    return doc.id as number
  }
  const doc = await payload.create({ collection, data: data as never, context })
  return doc.id as number
}

async function main() {
  const payload = await getPayload({ config })

  // 1. Admin user
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@tienphuoctai.vn'
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!'
  const users = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
  if (!users.docs[0]) {
    await payload.create({ collection: 'users', data: { email, password, name: 'Quản trị viên', role: 'admin' } })
    console.log(`[seed] created admin ${email}`)
  } else {
    console.log(`[seed] admin ${email} already exists`)
  }

  // 2. Product categories
  const categoryIds = new Map<string, number>()
  for (const [i, c] of productCategories.entries()) {
    const id = await upsert(payload, 'product-categories', c.id, { label: c.label, slug: c.id, order: i })
    categoryIds.set(c.id, id)
  }

  // 3. Products (first 6 shown on the home page)
  for (const [i, p] of products.entries()) {
    await upsert(payload, 'products', p.slug, {
      name: p.name,
      slug: p.slug,
      category: categoryIds.get(p.category),
      tag: p.tag,
      price: p.price,
      priceValue: parsePrice(p.price),
      shortDescription: p.shortDescription,
      description: p.description,
      specs: p.specs,
      featured: i < 6,
      _status: 'published',
    })
  }

  // 4. Article categories + articles
  const articleCategoryIds = new Map<string, number>()
  for (const label of new Set(articles.map((a) => a.category))) {
    const slug = slugify(label)
    articleCategoryIds.set(label, await upsert(payload, 'article-categories', slug, { label, slug }))
  }
  for (const a of articles) {
    await upsert(payload, 'articles', a.slug, {
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt,
      category: articleCategoryIds.get(a.category),
      content: paragraphsToLexical(a.content),
      publishedAt: new Date(a.date).toISOString(),
      _status: 'published',
    })
  }

  // 5. Site settings
  await payload.updateGlobal({
    slug: 'site-settings',
    context,
    data: {
      name: company.name,
      fullName: company.fullName,
      shortTagline: company.shortTagline,
      description: company.description,
      founded: company.founded,
      taxId: company.taxId,
      hotline: company.hotline,
      hotlineSecondary: company.hotlineSecondary,
      email: company.email,
      address: company.address,
      factoryAddress: company.factoryAddress,
      workingHours: company.workingHours,
      latitude: 10.2433,
      longitude: 106.3756,
      social: company.social,
      stats,
      processSteps,
      testimonials,
    },
  })

  console.log(
    `[seed] done: ${productCategories.length} product categories, ${products.length} products, ` +
      `${articles.length} articles`,
  )
  process.exit(0)
}

main().catch((err) => {
  console.error('[seed] failed:', err)
  process.exit(1)
})
