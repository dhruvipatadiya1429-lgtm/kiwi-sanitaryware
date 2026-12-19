import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { products, type Product } from '../data/products'
import { findImage } from '../lib/images'

/**
 * Shared bits for the three design concepts at /vibes.
 * The concepts use only real Kiwi content: products.ts, the brand lines from the brief and config.ts.
 */

export const VIBES = [
  { slug: 'gallery', name: 'Gallery', line: 'Quiet luxury. Each closet shown like a piece in a museum.' },
  { slug: 'blueprint', name: 'Blueprint', line: 'Engineered and technical. Compare, measure, filter.' },
  { slug: 'water', name: 'Water', line: 'Calm and fluid. Soft shapes, ripples and a two-tap finder.' },
] as const

export const BRAND = {
  tagline: 'Art In Every Curve.',
  sub: 'Precision ceramics for modern bathrooms.',
  made: 'Made in Bharat',
  collection: 'Signature Collection',
  values: [
    'Research-driven precision manufacturing.',
    'Deep expertise in modern ceramics.',
    'Crafted for discerning homeowners and architects.',
    'Fair pricing across domestic and international markets.',
    'Long-term dealer and distributor partnerships.',
  ],
  vision: 'Our vision for 2028: to be a widely trusted name in bathroom solutions.',
}

export const FEATURES = [
  { title: 'Rimless Wash-Down & 4D Flush', line: 'Powerful, hygienic flushing.' },
  { title: 'Full Trapway, Fewer Clogs', line: 'Computer-designed full trapway.' },
  { title: 'Easy-Clean Skirted Design', line: 'Large water surface, smooth skirt.' },
  { title: 'Modern Ceramics, Made in Bharat', line: 'Precision manufacturing.' },
]

export const productImage = (p: Product) => findImage(`products/${p.slug}`)
export const pad = (n: number) => String(n).padStart(2, '0')
export const enquiryText = (p: Product) => `I'd like to know more about the ${p.code} ${p.name} one-piece closet.`
export { products }

/** Concept pages are drafts for the client: keep them out of search results. */
export function useVibeMeta(name: string) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = `${name} concept · Kiwi Sanitaryware`
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => {
      document.title = prevTitle
      meta.remove()
    }
  }, [name])
}

/** True only on devices with a real mouse (custom cursors, crosshairs). */
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return fine
}

/** Floating switcher: previous / next concept, and back to the current site. */
export function VibeNav({ current, tone = 'light' }: { current: number; tone?: 'light' | 'dark' }) {
  const prev = VIBES[(current + VIBES.length - 1) % VIBES.length]
  const next = VIBES[(current + 1) % VIBES.length]
  const skin =
    tone === 'dark'
      ? 'bg-white/10 text-white ring-white/20 backdrop-blur-md'
      : 'bg-ink/90 text-white ring-black/10 backdrop-blur-md'
  const btn = 'flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3 transition-colors hover:bg-white/15'
  return (
    <nav
      aria-label="Design concepts"
      className={`fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-full p-1 text-[13px] shadow-lg ring-1 ${skin}`}
    >
      <Link to={`/vibes/${prev.slug}`} className={btn} aria-label={`Previous concept: ${prev.name}`}>
        <ArrowLeft className="h-4 w-4" />
      </Link>
      <Link to="/vibes" className={`${btn} whitespace-nowrap font-medium`}>
        <span className="font-mono text-[11px] opacity-70">{pad(current + 1)}/03</span>
        {VIBES[current].name}
      </Link>
      <Link to={`/vibes/${next.slug}`} className={btn} aria-label={`Next concept: ${next.name}`}>
        <ArrowRight className="h-4 w-4" />
      </Link>
      <Link to="/" className={btn} aria-label="Back to the current website">
        <X className="h-4 w-4" />
      </Link>
    </nav>
  )
}
