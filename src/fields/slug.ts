import type { Field } from 'payload'
import { slugify } from '@/lib/slugify'

export function slugField(source: string = 'name'): Field {
  return {
    name: 'slug',
    label: 'Đường dẫn (slug)',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    admin: { position: 'sidebar', description: 'Tự sinh từ tiêu đề nếu để trống.' },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          if (typeof value === 'string' && value.trim()) return slugify(value)
          const src = data?.[source]
          return typeof src === 'string' ? slugify(src) : value
        },
      ],
    },
  }
}
