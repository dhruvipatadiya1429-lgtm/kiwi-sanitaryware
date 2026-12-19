import {
  AnimatePresence,
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion'
import { ArrowRight, Download, Droplets, Factory, RotateCcw, Sparkles, Waves } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import Logo from '../components/Logo'
import SmartImage from '../components/SmartImage'
import { CATALOGUE_URL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config'
import { matchesTrap, trapOptionsOf, type TrapType } from '../data/products'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'
import { BRAND, enquiryText, FEATURES, pad, productImage, products, useFinePointer, useVibeMeta, VibeNav } from './shared'

/**
 * CONCEPT 03 — WATER. Calm, fluid and tactile.
 *  · Hero: the photo sits inside a slowly morphing liquid shape; tap or click anywhere
 *    to send ripples across it; the headline letters float gently
 *  · A band of words that drifts sideways and speeds up with your scroll
 *  · "Find your closet": two taps (trap type, then distance) narrow the 15 models
 *  · Feature cards that stack on top of each other as you scroll
 */

const EASE = [0.16, 1, 0.3, 1] as const

export default function WaterVibe() {
  useVibeMeta('Water')
  return (
    <div className="bg-porcelain text-ink">
      <Hero />
      <Marquee />
      <Finder />
      <StackedFeatures />
      <Closing />
      <VibeNav current={2} />
    </div>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────────────────── */
// three blob outlines with the same structure, so they can morph into one another
const BLOBS = [
  'M0.50,0.02 C0.78,0.02 0.98,0.20 0.98,0.48 C0.98,0.78 0.80,0.98 0.50,0.98 C0.22,0.98 0.02,0.80 0.02,0.50 C0.02,0.20 0.22,0.02 0.50,0.02 Z',
  'M0.55,0.03 C0.85,0.06 0.99,0.30 0.95,0.55 C0.91,0.82 0.70,0.99 0.45,0.96 C0.18,0.93 0.01,0.72 0.04,0.45 C0.07,0.18 0.28,0.00 0.55,0.03 Z',
  'M0.46,0.01 C0.74,0.00 0.97,0.24 0.99,0.52 C1.00,0.80 0.76,0.99 0.52,0.97 C0.24,0.95 0.03,0.78 0.01,0.50 C-0.01,0.22 0.20,0.02 0.46,0.01 Z',
]

type Ripple = { id: number; x: number; y: number }

function Hero() {
  const still = useReducedMotion()
  const fine = useFinePointer()
  const ref = useRef<HTMLElement>(null)
  const [ripples, setRipples] = useState<Ripple[]>([])
  const glowX = useMotionValue(-999)
  const glowY = useMotionValue(-999)
  const gx = useSpring(glowX, { stiffness: 60, damping: 20 })
  const gy = useSpring(glowY, { stiffness: 60, damping: 20 })

  const ripple = (x: number, y: number) => {
    if (still) return
    const id = Date.now() + Math.random()
    setRipples((r) => [...r.slice(-6), { id, x, y }])
    window.setTimeout(() => setRipples((r) => r.filter((p) => p.id !== id)), 1800)
  }

  // the water moves on its own every few seconds, so it feels alive before anyone touches it
  useEffect(() => {
    if (still) return
    const t = window.setInterval(() => {
      const el = ref.current
      if (!el) return
      ripple(el.clientWidth * (0.45 + Math.random() * 0.45), el.clientHeight * (0.25 + Math.random() * 0.5))
    }, 3800)
    return () => window.clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still])

  const onDown = (e: ReactPointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    ripple(e.clientX - r.left, e.clientY - r.top)
  }

  return (
    <section
      ref={ref}
      onPointerDown={onDown}
      onPointerMove={(e) => {
        if (!fine) return
        const r = e.currentTarget.getBoundingClientRect()
        glowX.set(e.clientX - r.left)
        glowY.set(e.clientY - r.top)
      }}
      className="relative min-h-[100svh] overflow-hidden bg-sage-deep text-white"
      aria-label="Introduction"
    >
      {/* soft light that follows the mouse */}
      {fine && (
        <m.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ x: gx, y: gy, background: 'radial-gradient(circle, rgba(228,232,223,0.22), transparent 65%)' }}
        />
      )}

      <div className="relative z-10 mx-auto flex max-w-content items-center justify-between px-5 pt-6 sm:px-8">
        <Logo tone="light" className="h-9 w-auto md:h-10" />
        <span className="text-[13px] text-white/75">{BRAND.made}</span>
      </div>

      <div className="relative z-10 mx-auto grid max-w-content items-center gap-10 px-5 pb-28 pt-8 sm:px-8 lg:grid-cols-12 lg:pt-4">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/70">{BRAND.collection}</p>
          <h1 className="mt-5 font-display text-[54px] font-light leading-[0.98] tracking-[-0.03em] sm:text-[72px] lg:text-[104px]" aria-label={BRAND.tagline}>
            {BRAND.tagline.split(' ').map((word, wi) => (
              <span key={wi} aria-hidden className="mr-[0.22em] inline-block whitespace-nowrap">
                {word.split('').map((ch, ci) => (
                  <span key={ci} className="vibe-float inline-block" style={{ animationDelay: `${(wi * 5 + ci) * 0.09}s` }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-[18px] leading-relaxed text-white/85">{BRAND.sub}</p>
          <a href="#finder" className="group mt-9 inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-7 text-[15px] font-semibold text-ink">
            Find your closet <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          {!still && <p className="mt-6 text-[13px] text-white/60">Touch the water.</p>}
        </div>

        <div className="order-1 pt-4 lg:order-2 lg:col-span-6 lg:pt-0">
          <div className="relative mx-auto aspect-square w-[82%] max-w-[600px] lg:w-full">
            <svg width="0" height="0" className="absolute" aria-hidden>
              <defs>
                <clipPath id="water-blob" clipPathUnits="objectBoundingBox">
                  <path d={BLOBS[0]}>
                    {!still && (
                      <animate
                        attributeName="d"
                        dur="14s"
                        repeatCount="indefinite"
                        values={`${BLOBS[0]};${BLOBS[1]};${BLOBS[2]};${BLOBS[0]}`}
                        calcMode="spline"
                        keyTimes="0;0.33;0.66;1"
                        keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
                      />
                    )}
                  </path>
                </clipPath>
              </defs>
            </svg>
            <div className="absolute inset-0" style={{ clipPath: 'url(#water-blob)' }}>
              <SmartImage image={findImage('hero/slide-1-lifestyle')} alt="Kiwi Sanitaryware range on a sage green set" className="h-full w-full" objectPosition="66% 50%" priority />
            </div>
          </div>
        </div>
      </div>

      {/* ripples */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
        {ripples.map((r) => (
          <span key={r.id} className="absolute" style={{ left: r.x, top: r.y }}>
            <span className="vibe-ripple absolute h-[320px] w-[320px] rounded-full border border-white/70" />
            <span className="vibe-ripple absolute h-[320px] w-[320px] rounded-full border border-white/40" style={{ animationDelay: '0.25s' }} />
          </span>
        ))}
      </div>

      <WaveEdge className="absolute inset-x-0 bottom-0 z-10 text-porcelain" />
    </section>
  )
}

function WaveEdge({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none h-16 overflow-hidden md:h-24 ${className}`}>
      {[
        { o: 0.35, cls: 'vibe-wave-slow', y: 10 },
        { o: 1, cls: 'vibe-wave', y: 22 },
      ].map((w, i) => (
        <svg key={i} viewBox="0 0 2880 100" preserveAspectRatio="none" className={`absolute bottom-0 left-0 h-full w-[200%] ${w.cls}`}>
          <path
            d={`M0 ${w.y + 30} Q 360 ${w.y - 10} 720 ${w.y + 30} T 1440 ${w.y + 30} T 2160 ${w.y + 30} T 2880 ${w.y + 30} V100 H0 Z`}
            fill="currentColor"
            fillOpacity={w.o}
          />
        </svg>
      ))}
    </div>
  )
}

/* ── Marquee: drifts on its own, speeds up (and reverses) with scrolling ─────────── */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

function Marquee() {
  const still = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const dir = useRef(-1)
  useAnimationFrame((_, delta) => {
    if (still) return
    const b = boost.get()
    if (b < 0) dir.current = 1
    else if (b > 0) dir.current = -1
    const move = dir.current * 2.2 * (delta / 1000)
    base.set(base.get() + move + move * Math.abs(b))
  })
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const words = [BRAND.made, 'Rimless Wash-Down', '4D Flush', BRAND.collection, 'Easy-Clean Skirted Design', 'Full Trapway', BRAND.tagline]

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-porcelain py-6" aria-hidden>
      <m.div className="flex w-max whitespace-nowrap" style={{ x }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center font-display text-[34px] font-light md:text-[56px]">
                <span className="px-6 md:px-10">{w}</span>
                <span className="h-3 w-3 rounded-full bg-sage md:h-4 md:w-4" />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  )
}

/* ── Find your closet (two taps) ──────────────────────────────────────────────────── */
function Finder() {
  const { startEnquiry } = useSiteState()
  const [type, setType] = useState<TrapType | 'any' | null>(null)
  const [size, setSize] = useState<number | 'any' | null>(null)
  const step = type === null ? 1 : type !== 'any' && size === null ? 2 : 3
  const sizes = useMemo(
    () => (type && type !== 'any' ? [...new Set(products.flatMap((p) => trapOptionsOf(p).filter((o) => o.type === type).map((o) => o.size)))].sort((a, b) => a - b) : []),
    [type],
  )
  const hits = products.filter((p) => matchesTrap(p, type === 'any' || type === null ? null : type, size === 'any' || size === null ? null : size))
  const reset = () => {
    setType(null)
    setSize(null)
  }
  const bubble = 'min-h-[56px] rounded-full border border-ink/15 bg-white px-7 text-[17px] font-medium transition-[transform,background-color,border-color] duration-300 hover:border-ink/40 motion-safe:hover:-translate-y-0.5'
  const summary =
    type === 'any' ? 'All 15 closets' : `${hits.length} closet${hits.length === 1 ? '' : 's'} for ${type}${size && size !== 'any' ? ` ${size} mm` : ''}`

  return (
    <section id="finder" className="bg-sage-mist py-24 md:py-32" aria-labelledby="finder-title">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-sage-deep">Step {Math.min(step, 2)} of 2</p>
            <h2 id="finder-title" className="mt-3 font-display text-[40px] font-light leading-tight md:text-[64px]">
              Find your closet in two taps.
            </h2>
          </div>
          {step > 1 && (
            <button type="button" onClick={reset} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium underline underline-offset-4">
              <RotateCcw className="h-4 w-4" /> Start again
            </button>
          )}
        </div>

        <div className="mt-10 min-h-[120px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <m.div key="s1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: EASE }}>
                <p className="text-[19px]">Which trap does your bathroom have?</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" className={bubble} onClick={() => setType('S-Trap')}>S-Trap (floor outlet)</button>
                  <button type="button" className={bubble} onClick={() => setType('P-Trap')}>P-Trap (wall outlet)</button>
                  <button type="button" className={bubble} onClick={() => setType('any')}>Not sure</button>
                </div>
              </m.div>
            )}
            {step === 2 && (
              <m.div key="s2" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: EASE }}>
                <p className="text-[19px]">Which {type} size do you need?</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {sizes.map((s) => (
                    <button key={s} type="button" className={bubble} onClick={() => setSize(s)}>
                      {s} mm
                    </button>
                  ))}
                  <button type="button" className={bubble} onClick={() => setSize('any')}>Not sure</button>
                </div>
              </m.div>
            )}
            {step === 3 && (
              <m.p key="s3" className="font-display text-[28px] font-light md:text-[36px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {summary}.
              </m.p>
            )}
          </AnimatePresence>
        </div>

        {step === 3 && (
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {hits.map((p, i) => (
              <m.li key={p.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.5), ease: EASE }}>
                <button type="button" onClick={() => startEnquiry(enquiryText(p))} className="group block w-full overflow-hidden rounded-[24px] bg-white text-left">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 ease-out motion-safe:group-hover:scale-105">
                      <SmartImage image={productImage(p)} alt={`Kiwi ${p.code} ${p.name} one-piece closet, white ceramic`} ratio="4 / 5" sizes="(min-width:1024px) 240px, 45vw" objectPosition="50% 100%" />
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-sage-deep">{p.code}</span>
                    <span className="mt-1 block font-display text-[24px] font-light leading-none">{p.name}</span>
                    <span className="mt-2 block text-[13px] text-ink/65">{p.dimensions.l} × {p.dimensions.w} × {p.dimensions.h} mm</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold">
                      Enquire <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </m.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/* ── Features that stack as you scroll ────────────────────────────────────────────── */
const CARD_SKINS = ['bg-white', 'bg-[#DCE6EF]', 'bg-sage-mist', 'bg-sage-deep text-white']
const CARD_ICONS = [Droplets, Waves, Sparkles, Factory]
// a real Kiwi picture for each feature
const CARD_IMAGES = [
  { key: 'hero/slide-2-k102x', alt: 'Kiwi K102X Combo, the rimless wash-down model', pos: '50% 60%', contain: false },
  { key: 'site/how-it-works', alt: "Kiwi's cross-section of a one-piece closet showing the full trapway", pos: '50% 50%', contain: true },
  { key: 'products/k104x-vega', alt: 'Kiwi K104X Vega one-piece closet with its smooth skirted base', pos: '50% 100%', contain: false },
  { key: 'hero/slide-1-lifestyle', alt: 'Kiwi Sanitaryware range on a sage green set', pos: '62% 50%', contain: false },
]

function StackedFeatures() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className="bg-porcelain pt-24 md:pt-32" aria-labelledby="features-title">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2 id="features-title" className="font-display text-[40px] font-light md:text-[64px]">
          Engineered for Everyday Life.
        </h2>
      </div>
      <div ref={ref} className="mx-auto mt-12 max-w-content px-5 pb-24 sm:px-8">
        {FEATURES.map((f, i) => (
          <Card key={f.title} i={i} n={FEATURES.length} progress={scrollYProgress} title={f.title} line={f.line} />
        ))}
      </div>
    </section>
  )
}

function Card({ i, n, progress, title, line }: { i: number; n: number; progress: MotionValue<number>; title: string; line: string }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.045])
  const Icon = CARD_ICONS[i]
  const pic = CARD_IMAGES[i]
  return (
    <div className="sticky h-[68vh] min-h-[440px] pb-6" style={{ top: `calc(12vh + ${i * 26}px)` }}>
      <m.article
        style={{ scale }}
        className={`grid h-full origin-top grid-rows-[auto_1fr] gap-6 rounded-[36px] p-6 shadow-[0_-12px_40px_-24px_rgba(20,20,20,0.35)] md:grid-cols-[1.1fr_1fr] md:grid-rows-1 md:gap-12 md:p-12 ${CARD_SKINS[i]}`}
      >
        <div className="flex flex-col gap-6 md:justify-between">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[14px] opacity-60">{pad(i + 1)} / {pad(n)}</span>
            <Icon className="h-9 w-9 opacity-80 md:h-10 md:w-10" strokeWidth={1.2} aria-hidden />
          </div>
          <div>
            <h3 className="font-display text-[32px] font-light leading-[1.02] tracking-[-0.02em] md:text-[60px]">{title}</h3>
            <p className="mt-3 text-[17px] opacity-75 md:text-[20px]">{line}</p>
          </div>
        </div>
        <div className={`relative min-h-0 overflow-hidden rounded-[24px] ${pic.contain ? 'bg-white' : ''}`}>
          <SmartImage
            image={findImage(pic.key)}
            alt={pic.alt}
            className="absolute inset-0 h-full w-full"
            imgClassName={pic.contain ? '!object-contain p-3' : ''}
            objectPosition={pic.pos}
          />
        </div>
      </m.article>
    </div>
  )
}

/* ── Closing ──────────────────────────────────────────────────────────────────────── */
function Closing() {
  const { startEnquiry } = useSiteState()
  return (
    <section className="relative overflow-hidden bg-sage-deep pb-40 pt-24 text-white md:pt-32" aria-labelledby="water-closing">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2 id="water-closing" className="font-display text-[56px] font-light leading-[0.95] tracking-[-0.03em] md:text-[120px]">
          Partner With Kiwi.
        </h2>
        <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/85">
          {BRAND.values[3]} {BRAND.values[4]}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => startEnquiry('I would like to know more about partnering with Kiwi Sanitaryware.', { subject: 'Dealer enquiry' })}
            className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-7 text-[15px] font-semibold text-ink"
          >
            Start a conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a href={CATALOGUE_URL} download className="inline-flex min-h-[54px] items-center gap-3 rounded-full px-7 text-[15px] font-semibold ring-1 ring-white/40 hover:bg-white/10">
            Download catalogue <Download className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-20 flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-white/70">
          <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
          <a href={INSTAGRAM_URL} className="hover:text-white">@{INSTAGRAM_HANDLE}</a>
          <span>Kiwi Sanitaryware™ · {BRAND.made}</span>
        </div>
      </div>
      <WaveEdge className="absolute inset-x-0 bottom-0 text-sage-mist" />
    </section>
  )
}
