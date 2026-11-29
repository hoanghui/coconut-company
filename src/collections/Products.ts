import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrStaff } from '@/access'
import { seoField } from '@/fields/seo'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/lib/revalidate'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Sản phẩm', plural: 'Sản phẩm' },
  admin: {
    useAsTitle: 'name',
    group: 'Nội dung',
    defaultColumns: ['name', 'category', 'price', 'featured', '_status'],
  },
  versions: { drafts: true },
  access: {
    read: publishedOrStaff,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateAfterChange('products', '/san-pham')],
    afterDelete: [revalidateAfterDelete('products', '/san-pham')],
  },
  fields: [
    { name: 'name', label: 'Tên sản phẩm', type: 'text', required: true },
    slugField('name'),
    {
      name: 'category',
      label: 'Danh mục',
      type: 'relationship',
      relationTo: 'product-categories',
      required: true,
    },
    { name: 'tag', label: 'Nhãn nổi bật', type: 'text', admin: { description: 'VD: Bán chạy, Xuất khẩu' } },
    { name: 'price', label: 'Giá hiển thị', type: 'text', required: true, admin: { description: 'VD: 850.000đ / m³' } },
    { name: 'priceValue', label: 'Giá số (VNĐ, cho SEO)', type: 'number', admin: { description: 'Dùng cho dữ liệu có cấu trúc Google. Để trống nếu giá liên hệ.' } },
    { name: 'shortDescription', label: 'Mô tả ngắn', type: 'textarea', required: true },
    { name: 'description', label: 'Mô tả chi tiết', type: 'textarea', required: true },
    {
      name: 'specs',
      label: 'Thông số kỹ thuật',
      type: 'array',
      fields: [
        { name: 'label', label: 'Tên thông số', type: 'text', required: true },
        { name: 'value', label: 'Giá trị', type: 'text', required: true },
      ],
    },
    {
      name: 'gallery',
      label: 'Ảnh sản phẩm',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'featured', label: 'Hiển thị ở trang chủ', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    seoField,
  ],
}
