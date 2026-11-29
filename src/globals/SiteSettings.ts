import type { GlobalConfig } from 'payload'
import { isAdmin } from '@/access'
import { revalidateSiteSettings } from '@/lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Thông tin công ty & trang chủ',
  admin: { group: 'Cấu hình' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateSiteSettings] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Công ty',
          fields: [
            { name: 'name', label: 'Tên thương hiệu', type: 'text', required: true },
            { name: 'fullName', label: 'Tên pháp lý đầy đủ', type: 'text', required: true },
            { name: 'shortTagline', label: 'Khẩu hiệu', type: 'text', required: true },
            { name: 'description', label: 'Giới thiệu ngắn', type: 'textarea', required: true },
            { name: 'founded', label: 'Năm thành lập', type: 'number' },
            { name: 'taxId', label: 'Mã số thuế', type: 'text' },
            { name: 'logo', label: 'Logo', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Liên hệ',
          fields: [
            { name: 'hotline', label: 'Hotline', type: 'text', required: true },
            { name: 'hotlineSecondary', label: 'Hotline phụ', type: 'text' },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'address', label: 'Địa chỉ văn phòng', type: 'text', required: true },
            { name: 'factoryAddress', label: 'Địa chỉ nhà máy', type: 'text' },
            { name: 'workingHours', label: 'Giờ làm việc', type: 'text' },
            { name: 'latitude', label: 'Vĩ độ (bản đồ)', type: 'number' },
            { name: 'longitude', label: 'Kinh độ (bản đồ)', type: 'number' },
            {
              name: 'social',
              label: 'Mạng xã hội',
              type: 'group',
              fields: [
                { name: 'facebook', type: 'text', label: 'Facebook' },
                { name: 'zalo', type: 'text', label: 'Zalo' },
                { name: 'youtube', type: 'text', label: 'YouTube' },
              ],
            },
          ],
        },
        {
          label: 'Trang chủ',
          fields: [
            { name: 'heroImage', label: 'Ảnh hero', type: 'upload', relationTo: 'media' },
            {
              name: 'stats',
              label: 'Số liệu nổi bật',
              type: 'array',
              maxRows: 6,
              fields: [
                { name: 'value', label: 'Giá trị', type: 'text', required: true },
                { name: 'label', label: 'Nhãn', type: 'text', required: true },
              ],
            },
            {
              name: 'processSteps',
              label: 'Quy trình sản xuất',
              type: 'array',
              fields: [
                { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
                { name: 'description', label: 'Mô tả', type: 'textarea', required: true },
              ],
            },
            {
              name: 'testimonials',
              label: 'Cảm nhận khách hàng',
              type: 'array',
              fields: [
                { name: 'name', label: 'Tên', type: 'text', required: true },
                { name: 'role', label: 'Chức danh / đơn vị', type: 'text', required: true },
                { name: 'quote', label: 'Nội dung', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'SEO mặc định',
          fields: [
            { name: 'seoTitle', label: 'Tiêu đề mặc định', type: 'text' },
            { name: 'seoDescription', label: 'Mô tả mặc định', type: 'textarea' },
            { name: 'seoImage', label: 'Ảnh chia sẻ mặc định', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
