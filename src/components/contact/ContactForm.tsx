'use client'

import { useActionState } from 'react'
import { MessageCircle, Send } from 'lucide-react'
import clsx from 'clsx'
import Button from '../ui/Button'
import { submitLead } from '@/app/(frontend)/actions'
import type { LeadFormState } from '@/lib/lead-schema'

const initial: LeadFormState = { status: 'idle' }

const inputClass =
  'rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-400 aria-[invalid=true]:border-red-400'

export default function ContactForm({
  companyName,
  defaultSubject = '',
  defaultMessage = '',
  sourcePage = '/lien-he',
}: {
  companyName: string
  defaultSubject?: string
  defaultMessage?: string
  sourcePage?: string
}) {
  const [state, action, pending] = useActionState(submitLead, initial)
  const errors = state.status === 'error' ? (state.fieldErrors ?? {}) : {}
  const values = state.status === 'error' ? (state.values ?? {}) : {}

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-brand-50 py-14 text-center"
      >
        <MessageCircle className="h-10 w-10 text-brand-600" />
        <p className="font-display text-lg font-semibold text-brand-900">Cảm ơn bạn đã liên hệ!</p>
        <p className="max-w-sm text-sm text-brand-900/70">
          Đội ngũ {companyName} sẽ phản hồi bạn trong thời gian sớm nhất.
        </p>
      </div>
    )
  }

  return (
    <form key={state.status === 'error' ? state.message + JSON.stringify(state.fieldErrors) : 'form'} action={action} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <input type="hidden" name="subject" value={defaultSubject} />
      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900">
        Họ và tên
        <input
          required
          name="name"
          type="text"
          defaultValue={values.name}
          autoComplete="name"
          placeholder="Nguyễn Văn A"
          aria-invalid={Boolean(errors.name)}
          className={inputClass}
        />
        {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900">
        Số điện thoại
        <input
          required
          name="phone"
          type="tel"
          defaultValue={values.phone}
          autoComplete="tel"
          placeholder="09xx xxx xxx"
          aria-invalid={Boolean(errors.phone)}
          className={inputClass}
        />
        {errors.phone && <span className="text-xs font-normal text-red-600">{errors.phone}</span>}
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900 sm:col-span-2">
        Email
        <input
          name="email"
          type="email"
          defaultValue={values.email}
          autoComplete="email"
          placeholder="ban@congty.com"
          aria-invalid={Boolean(errors.email)}
          className={inputClass}
        />
        {errors.email && <span className="text-xs font-normal text-red-600">{errors.email}</span>}
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-900 sm:col-span-2">
        Nhu cầu sản phẩm
        <textarea
          required
          name="message"
          rows={4}
          defaultValue={values.message ?? defaultMessage}
          placeholder="Ví dụ: 5 tấn mụn dừa đã xử lý, giao tại Đồng Nai..."
          aria-invalid={Boolean(errors.message)}
          className={clsx(inputClass, 'resize-none')}
        />
        {errors.message && <span className="text-xs font-normal text-red-600">{errors.message}</span>}
      </label>

      {state.status === 'error' && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          {state.message}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={pending}
        className={clsx('sm:col-span-2', pending && 'opacity-70')}
        icon={<Send className="h-4 w-4" />}
      >
        {pending ? 'Đang gửi...' : 'Gửi yêu cầu'}
      </Button>
    </form>
  )
}
