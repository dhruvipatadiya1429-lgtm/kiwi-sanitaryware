import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Picture } from '../lib/images'

type Props = {
  image?: Picture
  alt: string
  /** CSS aspect-ratio, e.g. "4 / 5". Reserves space so nothing shifts on load. */
  ratio?: string
  /** sizes attribute for the responsive srcset */
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  objectPosition?: string
  /** duration of hover-zoom transitions on the image, ms */
  zoomMs?: number
  style?: CSSProperties
  /** colour shown while loading / when an image is missing */
  tone?: 'light' | 'dark' | 'sage'
}

const toneBg = { light: 'bg-softGrey', dark: 'bg-[#1d1f1c]', sage: 'bg-sage-mist' }

/**
 * Blur-up responsive image: tiny inline blurred preview → sharp WebP (JPG/PNG
 * fallback) fading in on load. The box keeps its aspect ratio throughout.
 */
export default function SmartImage({
  image,
  alt,
  ratio,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  priority = false,
  objectPosition,
  zoomMs = 300,
  style,
  tone = 'light',
}: Props) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth > 0) setLoaded(true)
  }, [image?.fallback])

  const box: CSSProperties = { ...(ratio ? { aspectRatio: ratio } : {}), ...style }
  const pos = objectPosition ? { objectPosition } : undefined

  return (
    <div className={`relative overflow-hidden ${toneBg[tone]} ${className}`} style={box}>
      {image ? (
        <>
          {image.lqip && (
            <img
              aria-hidden
              alt=""
              src={image.lqip}
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-700"
              style={{ ...pos, opacity: loaded ? 0 : 1 }}
            />
          )}
          <picture>
            <source type="image/webp" srcSet={image.srcSet} sizes={sizes} />
            <img
              ref={ref}
              src={image.fallback}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              {...(priority ? { fetchPriority: 'high' as const } : {})}
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
              style={{
                ...pos,
                opacity: loaded ? 1 : 0,
                transition: `opacity 600ms ease-out, transform ${zoomMs}ms ease-out`,
              }}
            />
          </picture>
        </>
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0" />
      )}
    </div>
  )
}
