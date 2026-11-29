import type { Field } from 'payload'

export const seoField: Field = {
  name: 'seo',
  label: 'SEO',
  type: 'group',
  admin: { position: 'sidebar' },
  fields: [
    {
      name: 'title',
      label: 'Tiêu đề SEO',
      type: 'text',
      maxLength: 70,
      admin: { description: 'Tối đa ~60 ký tự. Để trống sẽ dùng tiêu đề mặc định.' },
    },
    {
      name: 'description',
      label: 'Mô tả SEO',
      type: 'textarea',
      maxLength: 170,
      admin: { description: 'Khoảng 120–160 ký tự hiển thị trên Google.' },
    },
    { name: 'image', label: 'Ảnh chia sẻ (OG)', type: 'upload', relationTo: 'media' },
  ],
}
