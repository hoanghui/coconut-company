'use server'

import { headers } from 'next/headers'
import { createLead } from '@/lib/data'
import { leadSchema, type LeadFormState, type LeadInput } from '@/lib/lead-schema'
import { rateLimit } from '@/lib/rate-limit'

export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  // Honeypot: real users never fill this hidden field. Pretend success so bots don't retry.
  if (String(formData.get('website') ?? '').length > 0) return { status: 'success' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  if (!rateLimit(`lead:${ip}`, { limit: 5, windowMs: 10 * 60_000 })) {
    return {
      status: 'error',
      message: 'Bạn gửi quá nhiều lần. Vui lòng thử lại sau ít phút hoặc gọi hotline.',
      values: {
        name: String(formData.get('name') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        email: String(formData.get('email') ?? ''),
        message: String(formData.get('message') ?? ''),
      },
    }
  }

  const raw = {
    name: String(formData.get('name') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    email: String(formData.get('email') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
    sourcePage: String(formData.get('sourcePage') ?? ''),
  }
  const parsed = leadSchema.safeParse(raw)

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof LeadInput, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof LeadInput
      fieldErrors[key] ??= issue.message
    }
    return { status: 'error', message: 'Vui lòng kiểm tra lại thông tin.', fieldErrors, values: raw }
  }

  try {
    const { email, subject, ...rest } = parsed.data
    await createLead({ ...rest, email: email || undefined, subject: subject || undefined })
    return { status: 'success' }
  } catch (err) {
    console.error('[lead] failed to save lead:', err)
    return {
      status: 'error',
      message: 'Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline.',
      values: raw,
    }
  }
}
