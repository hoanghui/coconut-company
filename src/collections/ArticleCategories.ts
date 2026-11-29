import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { slugField } from '@/fields/slug'

export const ArticleCategories: CollectionConfig = {
  slug: 'article-categories',
  labels: { singular: 'Danh mục tin tức', plural: 'Danh mục tin tức' },
  admin: { useAsTitle: 'label', group: 'Nội dung' },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    { name: 'label', label: 'Tên danh mục', type: 'text', required: true },
    slugField('label'),
  ],
}
