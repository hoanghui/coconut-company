import { useEffect, useRef, useState } from 'react'
import type { ElementType, ReactNode } from 'react'
import clsx from 'clsx'

interface RevealProps {
  children: ReactNode
  /** Delay in ms before the reveal animation starts, once visible. Useful for staggering lists. */
  delay?: number
  className?: string
  as?: ElementType
}

/**
 * Fades + slides children into view the first time they cross into the
 * viewport. Wraps content in `as` (default `div`) with the `.reveal` CSS
 * class from index.css; falls back to always-visible if IntersectionObserver
 * isn't available.
 */
const supportsObserver = typeof IntersectionObserver !== 'undefined'

export default function Reveal({ children, delay = 0, className, as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  // Environments without IntersectionObserver just render visible up front.
  const [visible, setVisible] = useState(!supportsObserver)

  useEffect(() => {
    const node = ref.current
    if (!node || !supportsObserver) return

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
      className={clsx('reveal', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
