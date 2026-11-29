import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Liên hệ khách hàng', plural: 'Liên hệ khách hàng' },
  admin: {
    useAsTitle: 'name',
    group: 'Khách hàng',
    defaultColumns: ['name', 'phone', 'subject', 'status', 'createdAt'],
  },
  defaultSort: '-createdAt',
  // Public submissions go through a Server Action using the Local API,
  // so the REST/GraphQL surface stays closed to anonymous writes.
  access: {
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', label: 'Họ tên', type: 'text', required: true },
    { name: 'phone', label: 'Số điện thoại', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'subject', label: 'Chủ đề', type: 'text' },
    { name: 'message', label: 'Nội dung', type: 'textarea', required: true },
    { name: 'sourcePage', label: 'Gửi từ trang', type: 'text', admin: { readOnly: true } },
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Mới', value: 'new' },
        { label: 'Đã liên hệ', value: 'contacted' },
        { label: 'Đã chốt', value: 'won' },
        { label: 'Bỏ qua', value: 'dropped' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'note', label: 'Ghi chú nội bộ', type: 'textarea' },
  ],
}
