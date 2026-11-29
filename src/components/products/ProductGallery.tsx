'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import type { ImageView } from '@/lib/types'

/** Photo gallery with thumbnails. With no photos yet it shows the server-rendered `fallback` placeholder. */
export default function ProductGallery({
  images,
  fallback,
  name,
}: {
  images: ImageView[]
  fallback: ReactNode
  name: string
}) {
  const [active, setActive] = useState(0)
  const current = images[active]

  if (!current) return <>{fallback}</>

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-100 shadow-lift">
        <Image
          src={current.url}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label={`Ảnh ${name}`}>
          {images.map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Xem ảnh ${i + 1}`}
                aria-current={i === active}
                className={clsx(
                  'relative block aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-colors',
                  i === active ? 'border-brand-600' : 'border-transparent hover:border-brand-300',
                )}
              >
                <Image src={img.url} alt={img.alt} fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
