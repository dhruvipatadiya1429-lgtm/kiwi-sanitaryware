import { Download, Pause, Play } from 'lucide-react'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import Button from '../components/Button'
import { Container } from '../components/Layout'
import { CATALOGUE_URL } from '../config'
import { findImage, type Picture } from '../lib/images'
import { useSiteState } from '../lib/SiteState'
import { useSmoothScroll } from '../lib/SmoothScroll'

/** Time each slide stays on screen, ms. Keep in step with .hero-zoom / .hero-bar in index.css. */
const SLIDE_MS = 7000

type Slide = {
  image?: Picture
  alt: string
  /** where the crop centres on phones (portrait) and on wider screens */
  position: { mobile: string; desktop: string }
  eyebrow: string
  headline: string
  sub: string
  /** desktop only: photo on the right, sage panel behind the text on the left (for square photos) */
  framed?: boolean
}

const slides: Slide[] = [
  {
    image: findImage('hero/slide-1-lifestyle'),
    alt: 'Kiwi Sanitaryware range on a sage green set: vessel basin, pedestal wash basin, wall-hung WC and a faceted one-piece closet, white ceramic',
    position: { mobile: '72% 50%', desktop: '60% 50%' },
    eyebrow: 'Made in Bharat · Signature Collection',
    headline: 'Art In Every Curve.',
    sub: 'Precision ceramics for modern bathrooms.',
  },
  {
    image: findImage('hero/slide-2-k102x'),
    alt: 'Kiwi K102X Combo one-piece rimless wash-down syphonic closet, white ceramic, against green tiles',
    position: { mobile: '42% 50%', desktop: '50% 55%' },
    eyebrow: 'Signature Collection · K 102X Combo',
    headline: 'Crafted in Modern Ceramics.',
    sub: 'Rimless wash-down, syphonic one-piece closet. Made in Bharat.',
    framed: true,
  },
]

/** Stagger index for the text slide-in (see .hero-in in index.css). */
const i = (n: number) => ({ '--i': n }) as CSSProperties

function HeroImage({ slide, priority }: { slide: Slide; priority: boolean }) {
  if (!slide.image) return null
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={slide.image.srcSet}
        sizes="100vw"
      />
      <img
        src={slide.image.fallback}
        alt={slide.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className="hero-img absolute inset-0 h-full w-full object-cover"
        style={{ '--pos-m': slide.position.mobile, '--pos-d': slide.position.desktop } as CSSProperties}
      />
    </picture>
  )
}

/**
 * Homepage hero. Two photos, one after the other:
 *   1. photo opens out of a growing circle from the centre and slowly zooms in,
 *      then the text slides up from the left
 *   2. next photo opens the same way over the first one, then its text slides in
 * All motion is CSS, so slide 1 plays the moment the page arrives, before any JavaScript.
 * JavaScript only moves to the next slide every 7 seconds.
 */
export default function Hero() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [first, setFirst] = useState(true)
  const [paused, setPaused] = useState(false)
  const [hidden, setHidden] = useState(false)
  // second photo is only requested once the first screen has settled
  const [loadRest, setLoadRest] = useState(false)
  const { goTo } = useSmoothScroll()
  const { startEnquiry } = useSiteState()

  useEffect(() => {
    const t = window.setTimeout(() => setLoadRest(true), 1500)
    return () => window.clearTimeout(t)
  }, [])

  // wait for the loading intro to lift before the first slide starts its clock
  const [intro, setIntro] = useState(false)
  useEffect(() => {
    if (!document.documentElement.classList.contains('intro-hold')) return
    setIntro(true)
    const done = () => setIntro(false)
    window.addEventListener('kiwi:intro-done', done, { once: true })
    return () => window.removeEventListener('kiwi:intro-done', done)
  }, [])

  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    if (paused || hidden || intro) return
    const t = window.setTimeout(() => {
      setPrev(active)
      setActive((active + 1) % slides.length)
      setFirst(false)
    }, SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [active, paused, hidden, intro])

  const explore = (
    <Button
      href="/#collection"
      onClick={(e) => {
        e.preventDefault()
        goTo('#collection')
      }}
    >
      Explore the Signature Collection
    </Button>
  )
  const actions: ReactNode[] = [
    <>
      {explore}
      <Button href={CATALOGUE_URL} download variant="ghostLight" icon={Download}>
        Download Catalogue
      </Button>
    </>,
    <>
      {explore}
      <Button
        href="/#enquiry"
        variant="ghostLight"
        onClick={(e) => {
          e.preventDefault()
          startEnquiry("I'd like to know more about the K 102X Combo one-piece closet.", { subject: 'Product enquiry' })
        }}
      >
        Enquire
      </Button>
    </>,
  ]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kiwi Sanitaryware highlights"
      className={`hero relative h-[100svh] min-h-[580px] overflow-hidden bg-porcelain text-white md:max-h-[1080px] ${paused ? 'is-paused' : ''}`}
    >
      <h1 className="sr-only">Kiwi Sanitaryware: Art In Every Curve. Precision ceramics for modern bathrooms.</h1>

      {slides.map((slide, n) => {
        const state = n === active ? 'is-active' : n === prev ? 'is-prev' : ''
        const isActive = n === active
        return (
          <div
            key={slide.headline}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${slides.length}`}
            aria-hidden={!isActive}
            inert={!isActive}
            className={`hero-slide ${state}`}
          >
            <div className="hero-media bg-sage-deep">
              <div
                className={`absolute overflow-hidden ${
                  slide.framed ? 'inset-x-0 top-0 h-[50%] md:bottom-0 md:left-[46%] md:h-auto' : 'inset-0'
                }`}
              >
                <div className="hero-zoom" style={{ transformOrigin: n === 0 ? '62% 55%' : '50% 40%' }}>
                  {(n === 0 || loadRest) && <HeroImage slide={slide} priority={n === 0} />}
                </div>
                {slide.framed ? (
                  // phones: photo on top, melting into the sage panel the text sits on
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-sage-deep via-sage-deep/0 to-black/25 md:from-black/20 md:via-transparent md:to-transparent" />
                ) : (
                  <>
                    {/* legibility: darker on the left where the text sits, and at the bottom */}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/20 md:bg-gradient-to-r md:from-black/60 md:via-black/25 md:to-transparent" />
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/35 to-transparent" />
                  </>
                )}
              </div>
            </div>

            <Container className="relative flex h-full flex-col justify-end pb-24 pt-32 md:pb-28">
              <div className={slide.framed ? 'max-w-3xl md:max-w-[44%]' : 'max-w-3xl'}>
                <p className="hero-in mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90 md:mb-6" style={i(0)}>
                  <span aria-hidden className="h-px w-8 bg-white/70" />
                  {slide.eyebrow}
                </p>
                <p
                  aria-hidden
                  className="hero-in font-display text-[44px] font-light leading-[0.98] tracking-[-0.025em] sm:text-[64px] md:text-[clamp(48px,min(6.5vw,10.5vh),104px)]"
                  style={i(1)}
                >
                  {slide.headline}
                </p>
                <p className="hero-in mt-5 max-w-md text-lg leading-relaxed text-white/90 md:mt-7 md:text-xl" style={i(2)}>
                  {slide.sub}
                </p>
                <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9" style={i(3)}>
                  {actions[n]}
                </div>
              </div>
            </Container>
          </div>
        )
      })}

      {/* progress + pause (anything that moves on its own for over 5s needs a pause control) */}
      <Container className="pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-7 md:pb-9">
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <div className="flex items-center gap-2" aria-hidden>
            {slides.map((s, n) => (
              <span key={s.headline} className="relative h-[2px] w-12 overflow-hidden rounded-full bg-white/30 md:w-16">
                {n === active && <span key={`${active}-${first}`} className="hero-bar absolute inset-0 origin-left bg-white" />}
              </span>
            ))}
          </div>
          <span className="text-[12px] font-medium tabular-nums tracking-[0.12em] text-white/80">
            0{active + 1} / 0{slides.length}
          </span>
        </div>
      </Container>
    </section>
  )
}
