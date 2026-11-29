import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrStaff } from '@/access'
import { seoField } from '@/fields/seo'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/lib/revalidate'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Bài viết', plural: 'Tin tức' },
  admin: {
    useAsTitle: 'title',
    group: 'Nội dung',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true },
  access: {
    read: publishedOrStaff,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateAfterChange('articles', '/tin-tuc')],
    afterDelete: [revalidateAfterDelete('articles', '/tin-tuc')],
  },
  fields: [
    { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
    slugField('title'),
    { name: 'excerpt', label: 'Tóm tắt', type: 'textarea', required: true },
    { name: 'cover', label: 'Ảnh bìa', type: 'upload', relationTo: 'media' },
    {
      name: 'category',
      label: 'Danh mục',
      type: 'relationship',
      relationTo: 'article-categories',
      required: true,
    },
    { name: 'content', label: 'Nội dung', type: 'richText', required: true },
    {
      name: 'publishedAt',
      label: 'Ngày đăng',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    seoField,
  ],
}
