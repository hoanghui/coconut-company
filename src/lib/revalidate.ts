import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

function safeRevalidate(paths: string[], label: string) {
  for (const path of paths) {
    try {
      revalidatePath(path)
    } catch (err) {
      // Outside a Next.js request (e.g. the seed script) there is no cache to bust.
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[revalidate] skipped ${label} ${path}:`, (err as Error).message)
      }
    }
  }
}

export const revalidateAfterChange =
  (label: string, listPath: string): CollectionAfterChangeHook =>
  ({ doc, previousDoc, context }) => {
    if (context?.disableRevalidate) return doc
    const paths = ['/', listPath, '/sitemap.xml']
    if (doc?.slug) paths.push(`${listPath}/${doc.slug}`)
    if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
      paths.push(`${listPath}/${previousDoc.slug}`)
    }
    safeRevalidate(paths, label)
    return doc
  }

export const revalidateAfterDelete =
  (label: string, listPath: string): CollectionAfterDeleteHook =>
  ({ doc, context }) => {
    if (context?.disableRevalidate) return doc
    const paths = ['/', listPath, '/sitemap.xml']
    if (doc?.slug) paths.push(`${listPath}/${doc.slug}`)
    safeRevalidate(paths, label)
    return doc
  }

export const revalidateSiteSettings: GlobalAfterChangeHook = ({ doc, context }) => {
  if (context?.disableRevalidate) return doc
  // Settings feed the header/footer of every page.
  try {
    revalidatePath('/', 'layout')
  } catch (err) {
    console.warn('[revalidate] skipped site-settings:', (err as Error).message)
  }
  return doc
}
