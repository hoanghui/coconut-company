'use client'

import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'

/** Mouse-driven 3D tilt with a soft light sheen. Touch/pen input is ignored. */
export default function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateZ(10px)`
    el.style.setProperty('--sheen-x', `${((x + 0.5) * 100).toFixed(0)}%`)
    el.style.setProperty('--sheen-y', `${((y + 0.5) * 100).toFixed(0)}%`)
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`tilt-card relative h-full transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className ?? ''}`}
    >
      {children}
    </div>
  )
}
