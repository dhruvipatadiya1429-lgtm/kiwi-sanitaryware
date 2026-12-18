import { ArrowRight } from 'lucide-react'
import type { MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import type { Picture } from '../lib/images'
import SmartImage from './SmartImage'

type Props = {
  title: string
  kicker: string
  body: string
  cta: string
  /** No image → solid ink panel with the text treatment only */
  image?: Picture
  alt: string
  ratio?: string
  to?: string
  href?: string
  onClick?: MouseEventHandler
  /** Large lines shown at the top of the ink panel when there's no image */
  panelLines?: string[]
  /** In the first screen: load immediately instead of lazily */
  priority?: boolean
}

/** Large tile. Hover: image zoom 1.06, overlay deepens 10%, caption rises 8px — 400ms. */
export default function ImageTile({ title, kicker, body, cta, image, alt, ratio = '4 / 5', to, href, onClick, panelLines = [], priority = false }: Props) {
  const content = (
    <>
      {image ? (
        <>
          <SmartImage
            image={image}
            alt={alt}
            ratio={ratio}
            tone="dark"
            sizes="(min-width: 768px) 50vw, 100vw"
            zoomMs={400}
            priority={priority}
            className="w-full"
            imgClassName="motion-safe:group-hover:scale-[1.06]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-black/0 transition-colors duration-[400ms] ease-out group-hover:bg-black/10" />
        </>
      ) : (
        <div className="w-full bg-ink transition-colors duration-[400ms] group-hover:bg-[#0b0b0b]" style={{ aspectRatio: ratio }}>
          {panelLines.length > 0 && (
            <ul className="space-y-1 p-6 pt-8 font-display text-[26px] font-light leading-tight text-white/45 sm:p-8 sm:text-[34px] lg:p-10 lg:text-[40px]">
              {panelLines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 p-6 text-white transition-transform duration-[400ms] ease-out motion-safe:group-hover:-translate-y-2 sm:p-8 lg:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">{kicker}</p>
        <h3 className="mt-3 font-display text-3xl font-light leading-[1.05] sm:text-4xl lg:text-5xl">{title}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">{body}</p>
        <span className="mt-6 inline-flex items-center gap-2 border-b border-white/70 pb-1 text-[12px] font-semibold uppercase tracking-[0.16em]">
          {cta}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" strokeWidth={1.75} />
        </span>
      </div>
    </>
  )
  const cls =
    'group relative block overflow-hidden rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kiwiBlue'
  if (to)
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    )
  return (
    <a href={href} onClick={onClick} className={cls}>
      {content}
    </a>
  )
}
