'use client'

import { useEffect, useRef, useState } from 'react'
import type { ElementType, ReactNode } from 'react'
import clsx from 'clsx'

interface RevealProps {
  children: ReactNode
  /** Delay in ms before the reveal animation starts, once visible. Useful for staggering lists. */
  delay?: number
  className?: string
  as?: ElementType
  /** 3D entrance: flip (default) tilts up from the bottom edge, left/right swing in, zoom pushes forward. */
  fx?: 'flip' | 'left' | 'right' | 'zoom'
}

/**
 * Fades + slides children into view the first time they cross into the
 * viewport. Wraps content in `as` (default `div`) with the `.reveal` CSS
 * class from index.css; falls back to always-visible if IntersectionObserver
 * isn't available.
 */
export default function Reveal({ children, delay = 0, className, as: Tag = 'div', fx = 'flip' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  // Start hidden on both server and client so hydration matches; the effect reveals it.
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      data-fx={fx}
      className={clsx('reveal', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
