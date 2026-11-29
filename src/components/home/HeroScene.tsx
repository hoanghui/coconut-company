'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/**
 * Multi-layer 3D parallax. Anything with `data-depth` shifts on scroll (positive = lags behind,
 * negative = rushes ahead) and sways with the pointer, while the whole stack tilts in perspective.
 */
export default function HeroScene({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]'))
    const stack = el.querySelector<HTMLElement>('[data-stack]')
    const state = { sy: 0, mx: 0, my: 0 }
    let raf = 0

    const paint = () => {
      raf = 0
      for (const l of layers) {
        const d = Number(l.dataset.depth)
        l.style.transform = `translate3d(${(-state.mx * d * 60).toFixed(1)}px, ${(state.sy * d - state.my * d * 40).toFixed(1)}px, 0)`
      }
      if (stack) stack.style.transform = `rotateY(${(state.mx * 3).toFixed(2)}deg) rotateX(${(-state.my * 2).toFixed(2)}deg)`
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onScroll = () => {
      state.sy = Math.min(window.scrollY, el.offsetHeight * 1.2)
      schedule()
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      state.mx = e.clientX / window.innerWidth - 0.5
      state.my = e.clientY / window.innerHeight - 0.5
      schedule()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={root} className={className} style={{ perspective: '1200px' }}>
      <div data-stack className="absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d]">
        {children}
      </div>
    </div>
  )
}
