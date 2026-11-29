import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { slugField } from '@/fields/slug'

export const ProductCategories: CollectionConfig = {
  slug: 'product-categories',
  labels: { singular: 'Danh mục sản phẩm', plural: 'Danh mục sản phẩm' },
  admin: { useAsTitle: 'label', group: 'Nội dung', defaultColumns: ['label', 'slug', 'order'] },
  defaultSort: 'order',
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    { name: 'label', label: 'Tên danh mục', type: 'text', required: true },
    slugField('label'),
    { name: 'order', label: 'Thứ tự', type: 'number', defaultValue: 0 },
  ],
}
