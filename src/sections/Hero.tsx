import useEmblaCarousel from 'embla-carousel-react'
import Fade from 'embla-carousel-fade'
import { AnimatePresence, m, type Variants } from 'framer-motion'
import { Download, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import { CATALOGUE_URL } from '../config'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { findImage, heroVideo, type Picture } from '../lib/images'
import { useSmoothScroll } from '../lib/SmoothScroll'

const SLIDE_MS = 6000

type Slide = {
  image?: Picture
  alt: string
  caption: string
  /** bleed: full-bleed photo. framed: photo on the right, sage field on the left (desktop) */
  variant: 'bleed' | 'framed'
  position?: string
}

const slides: Slide[] = [
  {
    image: findImage('hero/slide-1-lifestyle'),
    alt: 'Kiwi Sanitaryware set on a sage green stage: vessel basin, pedestal wash basin, wall-hung WC and a faceted one-piece closet, white ceramic',
    caption: 'The Kiwi range',
    variant: 'bleed',
    position: '62% 50%',
  },
  {
    image: findImage('hero/slide-2-k102x'),
    alt: 'Kiwi K102X Combo one-piece rimless wash-down syphonic closet, white ceramic, against green tiles',
    caption: 'K 102X Combo — Signature Collection',
    variant: 'framed',
    position: '50% 55%',
  },
  {
    image: findImage('hero/slide-3-wave'),
    alt: 'Signature Collection artwork: flowing ceramic waves and faceted peaks on sage green',
    caption: 'Signature Collection',
    variant: 'bleed',
    position: '65% 50%',
  },
]

// eyebrow / headline / subhead / buttons: 60ms apart, fade + 20px rise
const textParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}
const textChild: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  // Embla Fade with duration 0 sets each slide's opacity instantly; the CSS
  // transition on the slide turns that into an exact 800ms crossfade.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 0 }, [Fade()])
  const [selected, setSelected] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const selectedRef = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  const { goTo } = useSmoothScroll()

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    const next = emblaApi.selectedScrollSnap()
    if (next === selectedRef.current) return
    setPrevious(selectedRef.current)
    selectedRef.current = next
    setSelected(next)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  // Auto-advance every 6s; any change (auto or manual) restarts the clock.
  useEffect(() => {
    window.clearTimeout(timer.current)
    if (!emblaApi || paused) return
    timer.current = window.setTimeout(() => emblaApi.scrollNext(), SLIDE_MS)
    return () => window.clearTimeout(timer.current)
  }, [emblaApi, selected, paused])

  useEffect(() => {
    const onVis = () => setPaused((p) => (document.hidden ? true : p))
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Scroll hint disappears after the first scroll
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 24) {
        setHasScrolled(true)
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kiwi Sanitaryware highlights"
      className="relative h-[100svh] min-h-[92vh] overflow-hidden bg-sage-deep text-white"
    >
      {/* Slides */}
      <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {slides.map((s, i) => {
            const zooming = !reduced && (i === selected || i === previous)
            const useVideo = i === 0 && heroVideo
            return (
              <div
                key={s.caption}
                className="relative h-full min-w-0 flex-[0_0_100%] transition-opacity duration-[800ms] ease-in-out"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${s.caption}`}
                aria-hidden={i !== selected}
              >
                <div className={`absolute inset-0 overflow-hidden ${s.variant === 'framed' ? 'md:left-[42%]' : ''}`}>
                  {useVideo ? (
                    <video
                      className="h-full w-full object-cover"
                      style={{ objectPosition: s.position }}
                      src={heroVideo}
                      poster={s.image?.fallback}
                      autoPlay={!reduced}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={s.alt}
                    />
                  ) : (
                    s.image && (
                      <picture>
                        <source type="image/webp" srcSet={s.image.srcSet} sizes={s.variant === 'framed' ? '(min-width: 768px) 58vw, 100vw' : '100vw'} />
                        <img
                          src={s.image.fallback}
                          alt={s.alt}
                          loading={i === 0 ? 'eager' : 'lazy'}
                          decoding={i === 0 ? 'sync' : 'async'}
                          {...(i === 0 ? { fetchPriority: 'high' as const } : {})}
                          className={`h-full w-full origin-center object-cover ${zooming ? 'animate-kenburns' : ''}`}
                          style={{ objectPosition: s.position }}
                        />
                      </picture>
                    )
                  )}
                  {s.variant === 'framed' && (
                    <div aria-hidden className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-sage-deep to-transparent md:block" />
                  )}
                </div>
                <div
                  aria-hidden
                  className={`absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent ${s.variant === 'framed' ? 'md:from-transparent md:via-transparent' : ''}`}
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/50 to-transparent md:h-[45%]" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Copy */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-content flex-col justify-end px-5 pb-28 sm:px-8 md:pb-36">
        <AnimatePresence mode="wait">
          <m.div key={selected} variants={textParent} initial="hidden" animate="show" exit="exit" className="pointer-events-auto max-w-2xl">
            <m.p variants={textChild} className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90">
              <span aria-hidden className="h-px w-8 bg-white/70" />
              Made in Bharat
            </m.p>
            <m.h1 variants={textChild} className="font-display text-[44px] font-light leading-[0.98] tracking-[-0.02em] sm:text-6xl md:text-7xl lg:text-[88px]">
              Art In Every Curve.
            </m.h1>
            <m.p variants={textChild} className="mt-5 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
              Precision ceramics for modern bathrooms
            </m.p>
            <m.div variants={textChild} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href="/#collection"
                onClick={(e) => {
                  e.preventDefault()
                  goTo('#collection')
                }}
              >
                Explore the Signature Collection
              </Button>
              <Button href={CATALOGUE_URL} download variant="ghostLight" icon={Download}>
                Download Catalogue
              </Button>
            </m.div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Controls (right padding keeps clear of the WhatsApp button) */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-5 pb-8 pr-24 sm:px-8 sm:pr-28 md:pb-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
              {slides.map((s, i) => (
                <button
                  key={s.caption}
                  type="button"
                  role="tab"
                  aria-selected={i === selected}
                  aria-label={`Show slide ${i + 1}: ${s.caption}`}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className="group flex h-8 items-center"
                >
                  <span className={`block h-[3px] rounded-full transition-all duration-500 ${i === selected ? 'w-10 bg-white' : 'w-4 bg-white/45 group-hover:bg-white/80'}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white/90 hover:bg-white/10"
            >
              {paused ? <Play className="h-3.5 w-3.5" strokeWidth={2} /> : <Pause className="h-3.5 w-3.5" strokeWidth={2} />}
            </button>
          </div>
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 md:block" aria-live="polite">
            <span className="tabular-nums">0{selected + 1}</span> / 0{slides.length} · {slides[selected].caption}
          </p>
        </div>
      </div>

      {/* Scroll hint — fades out after the first scroll */}
      <AnimatePresence>
        {!hasScrolled && (
          <m.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1.4, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/25">
              <span className="absolute inset-x-0 top-0 h-3 animate-scrollhint bg-white motion-reduce:animate-none" />
            </span>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
