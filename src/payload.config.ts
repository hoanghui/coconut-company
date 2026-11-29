import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { vi } from '@payloadcms/translations/languages/vi'
import sharp from 'sharp'

import { isPostgresUrl, resolveDatabaseUrl } from '@/lib/database-url'
import { DEMO_DB_PATH, prepareDemoDb } from '@/lib/demo-db'
import { resolvePayloadSecret } from '@/lib/secret'
import { Users } from '@/collections/Users'
import { Media } from '@/collections/Media'
import { ProductCategories } from '@/collections/ProductCategories'
import { Products } from '@/collections/Products'
import { ArticleCategories } from '@/collections/ArticleCategories'
import { Articles } from '@/collections/Articles'
import { Leads } from '@/collections/Leads'
import { SiteSettings } from '@/globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const databaseUrl = resolveDatabaseUrl()
const isPostgres = isPostgresUrl(databaseUrl)

if (databaseUrl === `file:${DEMO_DB_PATH}`) {
  prepareDemoDb()
  console.warn('[payload] Using the bundled demo database (ephemeral). Set DATABASE_URL to a Postgres URL for real data.')
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' — Tiến Phước Tài Admin',
      description: 'Trang quản trị website Tiến Phước Tài',
    },
    components: {
      graphics: {
        Logo: '/components/admin/AdminLogo#AdminLogo',
        Icon: '/components/admin/AdminIcon#AdminIcon',
      },
      beforeDashboard: ['/components/admin/DashboardStats#DashboardStats'],
    },
  },
  i18n: { fallbackLanguage: 'vi', supportedLanguages: { vi } },
  collections: [Products, ProductCategories, Articles, ArticleCategories, Media, Leads, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: resolvePayloadSecret(),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: isPostgres
    ? postgresAdapter({ pool: { connectionString: databaseUrl } })
    : sqliteAdapter({ client: { url: databaseUrl } }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
