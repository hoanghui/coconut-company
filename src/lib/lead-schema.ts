import { z } from 'zod'

// Vietnamese mobile/landline: 9–11 digits, optional +84 prefix, spaces/dots/dashes allowed.
const phoneRegex = /^(\+?84|0)[\d\s.-]{8,12}$/

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Vui lòng nhập họ tên').max(100, 'Họ tên quá dài'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Số điện thoại chưa đúng định dạng'),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === '' || z.email().safeParse(v).success, 'Email chưa đúng định dạng')
    .optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(5, 'Vui lòng mô tả nhu cầu (ít nhất 5 ký tự)').max(2000, 'Nội dung quá dài'),
  sourcePage: z.string().trim().max(200).optional(),
})

export type LeadInput = z.infer<typeof leadSchema>

export type LeadFormState =
  | { status: 'idle' }
  | { status: 'success' }
  | {
      status: 'error'
      message: string
      fieldErrors?: Partial<Record<keyof LeadInput, string>>
      /** Echoed back because React 19 resets uncontrolled forms after every action. */
      values?: Partial<Record<keyof LeadInput, string>>
    }
