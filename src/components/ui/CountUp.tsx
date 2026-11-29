'use client'

import { useEffect, useRef, useState } from 'react'

/** "10.000+" -> { prefix:'', target:10000, suffix:'+' }; non-numeric values render as-is. */
function parse(value: string) {
  const m = value.match(/^(\D*)([\d.,]+)(.*)$/)
  if (!m) return null
  const target = Number(m[2].replace(/[.,]/g, ''))
  return Number.isFinite(target) ? { prefix: m[1], target, suffix: m[3] } : null
}

/**
 * Counts up to the number inside `value` once it scrolls into view.
 * Server HTML contains the final value, so SEO and no-JS users see the real figure.
 */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const parsed = parse(value)
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const node = ref.current
    if (!node || !parsed) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { prefix, target, suffix } = parsed
    const format = (n: number) => `${prefix}${Math.round(n).toLocaleString('vi-VN')}${suffix}`
    let raf = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setDisplay(format(target * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  return (
    <span ref={ref} aria-label={value}>
      {display}
    </span>
  )
}
