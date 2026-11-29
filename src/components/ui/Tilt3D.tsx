'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/**
 * Scroll-linked 3D: the block tips back as it enters from below, lies flat at the
 * centre of the viewport, and tips forward as it leaves — like a rotating drum.
 */
export default function Tilt3D({
  children,
  max = 16,
  className,
}: {
  children: ReactNode
  max?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0

    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)))
      el.style.transform = `perspective(1200px) rotateX(${(p * max).toFixed(2)}deg) translateZ(${(-Math.abs(p) * 90).toFixed(1)}px)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [max])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
