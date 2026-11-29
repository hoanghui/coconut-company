import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { vi } from '@payloadcms/translations/languages/vi'
import sharp from 'sharp'

import { Users } from '@/collections/Users'
import { Media } from '@/collections/Media'
import { ProductCategories } from '@/collections/ProductCategories'
import { Products } from '@/collections/Products'
import { ArticleCategories } from '@/collections/ArticleCategories'
import { Articles } from '@/collections/Articles'
import { Leads } from '@/collections/Leads'
import { SiteSettings } from '@/globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const databaseUrl = process.env.DATABASE_URL || 'file:./tien-phuoc-tai.db'
const isPostgres = /^postgres(ql)?:\/\//.test(databaseUrl)

if (!process.env.PAYLOAD_SECRET) {
  throw new Error('[payload] PAYLOAD_SECRET is not set. Copy .env.example to .env first.')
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
  secret: process.env.PAYLOAD_SECRET,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: isPostgres
    ? postgresAdapter({
        pool: { connectionString: databaseUrl },
        // Schema push is dev-only by default. Set PAYLOAD_DB_PUSH=true for the first demo deploy
        // (or switch to `payload migrate:create` + `payload migrate` for real production).
        ...(process.env.PAYLOAD_DB_PUSH === 'true' ? { push: true } : {}),
      })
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
