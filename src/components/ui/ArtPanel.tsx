import type { ComponentType } from 'react'
import clsx from 'clsx'

const gradients = [
  'from-brand-600 via-brand-700 to-brand-900',
  'from-clay-500 via-clay-600 to-brand-900',
  'from-brand-500 via-brand-800 to-clay-800',
  'from-brand-700 via-brand-900 to-clay-900',
]

function hashSeed(seed: string) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

interface ArtPanelProps {
  seed: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  className?: string
}

/**
 * Deterministic gradient "photo" placeholder: swap for real product/site
 * photography later — this keeps every card visually consistent with the
 * brand palette in the meantime.
 */
export default function ArtPanel({ seed, icon: Icon, className }: ArtPanelProps) {
  const gradient = gradients[hashSeed(seed) % gradients.length]

  return (
    <div
      className={clsx(
        'relative isolate flex items-center justify-center overflow-hidden bg-gradient-to-br',
        gradient,
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <Icon
        strokeWidth={1.25}
        className="absolute -right-6 -bottom-6 h-32 w-32 text-white/10"
      />
      <Icon strokeWidth={1.4} className="relative h-12 w-12 text-white/90" />
    </div>
  )
}
