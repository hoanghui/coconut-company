import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminField } from '@/access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Người dùng', plural: 'Người dùng' },
  admin: { useAsTitle: 'email', group: 'Hệ thống' },
  auth: true,
  access: {
    read: ({ req }) => (req.user ? true : false),
    create: isAdmin,
    update: ({ req }) => {
      if (!req.user) return false
      if ((req.user as { role?: string }).role === 'admin') return true
      return { id: { equals: req.user.id } }
    },
    delete: isAdmin,
  },
  fields: [
    { name: 'name', label: 'Họ tên', type: 'text' },
    {
      name: 'role',
      label: 'Vai trò',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Quản trị viên', value: 'admin' },
        { label: 'Biên tập viên', value: 'editor' },
      ],
      access: { create: isAdminField, update: isAdminField },
    },
  ],
}
