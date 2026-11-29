import Image from 'next/image'
import type { ComponentType } from 'react'
import clsx from 'clsx'
import ArtPanel from './ArtPanel'
import type { ImageView } from '@/lib/types'

interface CmsImageProps {
  image?: ImageView
  /** Used for the gradient placeholder when no photo has been uploaded yet. */
  seed: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  className?: string
  sizes?: string
  priority?: boolean
}

/** Real photo from the CMS when present; brand-gradient placeholder otherwise. */
export default function CmsImage({ image, seed, icon, className, sizes, priority }: CmsImageProps) {
  if (!image) return <ArtPanel seed={seed} icon={icon} className={className} />
  return (
    <div className={clsx('relative overflow-hidden bg-brand-100', className)}>
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes={sizes ?? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        priority={priority}
        className="object-cover"
      />
    </div>
  )
}
