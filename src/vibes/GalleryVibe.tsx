import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Logo from '../components/Logo'
import { useMediaQuery } from '../hooks/useMediaQuery'
import SmartImage from '../components/SmartImage'
import { CATALOGUE_URL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'
import { BRAND, enquiryText, FEATURES, pad, productImage, products, useFinePointer, useVibeMeta, VibeNav } from './shared'

/**
 * CONCEPT 01 — GALLERY. Quiet luxury: every closet is shown like a piece in a museum.
 *  · Hero: a photo in an arch (the curve) that opens to full screen as you scroll
 *  · The Exhibition: vertical scroll drives a horizontal gallery with museum placards
 *  · Manifesto: the brand values light up word by word as you read down
 *  · A soft cursor that grows into "Enquire" / "View" over the exhibits (mouse only)
 */

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
const LABEL = 'font-mono text-[11px] uppercase tracking-[0.16em]'

export default function GalleryVibe() {
  useVibeMeta('Gallery')
  return (
    <div className="bg-porcelain text-ink">
      <Cursor />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-6 sm:px-10">
        <Logo className="h-9 w-auto md:h-10" />
        <p className={`${LABEL} hidden text-ink/60 sm:block`}>{BRAND.collection} · {BRAND.made}</p>
      </header>
      <ArchHero />
      <Exhibition />
      <Manifesto />
      <Principles />
      <Closing />
      <VibeNav current={0} />
    </div>
  )
}

/* ── Hero: the arch opens up into a full-bleed photo ─────────────────────────────── */
function ArchHero() {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // the arch: inset from the sides, rounded top; ends as the full screen
  // phones get a wider arch, so the photo isn't a sliver
  const narrow = useMediaQuery('(max-width: 767px)')
  const start = narrow ? 16 : 34
  const side = useTransform(p, [0, 0.85], [start, 0])
  const top = useTransform(p, [0, 0.85], [narrow ? 36 : 30, 0])
  const round = useTransform(p, [0, 0.85], [50 - start, 0])
  const clip = useTransform([side, top, round], ([s, t, r]: number[]) =>
    still
      ? `inset(${narrow ? 36 : 30}vh ${start}vw 0 ${start}vw round ${50 - start}vw ${50 - start}vw 0 0)`
      : `inset(${t}vh ${s}vw 0vh ${s}vw round ${r}vw ${r}vw 0 0)`,
  )
  const titleY = useTransform(p, [0, 0.6], ['0vh', still ? '0vh' : '-18vh'])
  const titleOpacity = useTransform(p, [0, 0.45], [1, still ? 1 : 0])
  const captionOpacity = useTransform(p, [0.7, 0.95], [0, 1])
  const image = findImage('hero/slide-1-lifestyle')

  return (
    <section ref={ref} className="relative h-[220vh]" aria-label="Introduction">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-porcelain">
        <m.div className="absolute inset-0 bg-sage-deep" style={{ clipPath: clip }}>
          <SmartImage image={image} alt="Kiwi Sanitaryware range on a sage green set" className="h-full w-full" objectPosition="62% 50%" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </m.div>

        <m.div className="relative z-10 px-5 pt-[16vh] text-white mix-blend-difference sm:px-10" style={{ y: titleY, opacity: titleOpacity }}>
          <h1 className="font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.9] tracking-[-0.035em]">
            {['Art In', 'Every Curve.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <m.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>
        </m.div>

        <m.div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-24 text-white sm:px-10 md:pb-12" style={{ opacity: captionOpacity }}>
          <p className="max-w-md font-display text-[28px] font-light leading-tight md:text-[40px]">{BRAND.sub}</p>
          <p className={`${LABEL} hidden md:block`}>Scroll to the exhibition ↓</p>
        </m.div>
      </div>
    </section>
  )
}

/* ── The Exhibition: vertical scroll drives a horizontal gallery ─────────────────── */
function Exhibition() {
  const { startEnquiry } = useSiteState()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [pinned, setPinned] = useState(false)
  const still = useReducedMotion()

  useIso(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const measure = () => {
      const on = mq.matches && !still
      setPinned(on)
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    mq.addEventListener('change', measure)
    return () => {
      window.removeEventListener('resize', measure)
      mq.removeEventListener('change', measure)
    }
  }, [still])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => (pinned ? -v * distance : 0))
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [count, setCount] = useState(1)
  useEffect(() => scrollYProgress.on('change', (v) => setCount(Math.min(products.length, Math.max(1, Math.round(v * (products.length - 1)) + 1)))), [scrollYProgress])

  return (
    <section
      ref={section}
      aria-labelledby="exhibition-title"
      className="relative bg-porcelain"
      style={pinned ? { height: `calc(${distance}px + 100vh)` } : undefined}
    >
      <div className={pinned ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden' : 'py-20'}>
        <m.div
          ref={track}
          style={{ x }}
          className={`flex items-end gap-10 px-5 sm:px-10 ${pinned ? 'w-max' : 'snap-x snap-mandatory overflow-x-auto pb-6'}`}
        >
          <div className="w-[78vw] shrink-0 snap-start self-center sm:w-[420px] md:pr-10">
            <p className={`${LABEL} text-ink/60`}>Room 01 · {BRAND.collection}</p>
            <h2 id="exhibition-title" className="mt-4 font-display text-[56px] font-light leading-[0.95] tracking-[-0.03em] md:text-[84px]">
              The Exhibition
            </h2>
            <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-ink/70">
              Fifteen one-piece closets, each shown on its own. {pinned ? 'Keep scrolling to walk the room.' : 'Swipe to walk the room.'}
            </p>
          </div>

          {products.map((p, i) => (
            <article key={p.slug} className="group w-[74vw] shrink-0 snap-start sm:w-[340px] lg:w-[min(26vw,380px)]" data-cursor="Enquire">
              <button
                type="button"
                onClick={() => startEnquiry(enquiryText(p))}
                className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                aria-label={`${p.code} ${p.name}: enquire`}
              >
                <div className="overflow-hidden rounded-t-full bg-softGrey">
                  <div className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]">
                    <SmartImage image={productImage(p)} alt={`Kiwi ${p.code} ${p.name} one-piece closet, white ceramic`} ratio="4 / 5" sizes="380px" objectPosition="50% 100%" />
                  </div>
                </div>
                {/* museum placard */}
                <div className="mt-5 border-t border-ink/80 pt-3">
                  <div className="flex items-baseline justify-between">
                    <span className={`${LABEL} text-ink/60`}>No. {pad(i + 1)}</span>
                    <span className={`${LABEL} text-ink/60`}>{p.code}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[34px] font-light leading-none">{p.name}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink/70">
                    One-piece closet, ceramic. {p.flush}.<br />
                    {p.dimensions.l} × {p.dimensions.w} × {p.dimensions.h} mm · {p.trap}
                  </p>
                </div>
              </button>
            </article>
          ))}
          <div className="w-[10vw] shrink-0" aria-hidden />
        </m.div>

        {pinned && (
          <div className="absolute inset-x-10 bottom-8 flex items-center gap-6" aria-hidden>
            <span className="font-mono text-[12px] tabular-nums">{pad(count)} / {pad(products.length)}</span>
            <div className="h-px flex-1 bg-ink/15">
              <m.div className="h-px origin-left bg-ink" style={{ scaleX: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Manifesto: words light up as the section scrolls past ───────────────────────── */
function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  const words = BRAND.values.slice(0, 4).join(' ').split(' ')
  return (
    <section ref={ref} className="px-5 py-32 sm:px-10 md:py-48" aria-label="What Kiwi stands for">
      <p className={`${LABEL} text-ink/60`}>Room 02 · The maker</p>
      <p className="mt-8 max-w-6xl font-display text-[34px] font-light leading-[1.12] tracking-[-0.02em] md:text-[64px]">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <m.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </m.span>
  )
}

/* ── Principles: four wall labels ─────────────────────────────────────────────────── */
function Principles() {
  return (
    <section className="border-t border-ink/15 px-5 py-24 sm:px-10" aria-labelledby="principles-title">
      <div className="flex items-baseline justify-between">
        <h2 id="principles-title" className="font-display text-[40px] font-light md:text-[56px]">
          Engineered for Everyday Life.
        </h2>
        <p className={`${LABEL} hidden text-ink/60 md:block`}>Room 03</p>
      </div>
      <ol className="mt-14 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <m.li
            key={f.title}
            className="group bg-porcelain p-7 md:min-h-[260px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <span className="font-display text-[64px] font-light leading-none text-sage">{['I', 'II', 'III', 'IV'][i]}</span>
            <span className="mt-8 block h-px w-10 bg-ink transition-[width] duration-500 ease-out group-hover:w-24" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug">{f.title}</h3>
            <p className="mt-2 text-[16px] text-ink/70">{f.line}</p>
          </m.li>
        ))}
      </ol>
    </section>
  )
}

/* ── Closing ──────────────────────────────────────────────────────────────────────── */
function Closing() {
  const { startEnquiry } = useSiteState()
  return (
    <section className="bg-ink px-5 pb-32 pt-24 text-white sm:px-10 md:pt-32" aria-labelledby="closing-title">
      <p className={`${LABEL} text-white/60`}>Vision 2028</p>
      <h2 id="closing-title" className="mt-6 max-w-5xl font-display text-[40px] font-light leading-[1.05] tracking-[-0.02em] md:text-[72px]">
        To be a widely trusted name in bathroom solutions.
      </h2>
      <div className="mt-12 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => startEnquiry('I would like to know more about the Signature Collection.')}
          className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-white px-7 text-[15px] font-semibold text-ink"
        >
          Make an enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <a href={CATALOGUE_URL} download className="inline-flex min-h-[52px] items-center gap-3 rounded-full px-7 text-[15px] font-semibold ring-1 ring-white/40 hover:bg-white/10">
          Download catalogue <Download className="h-4 w-4" />
        </a>
      </div>
      <div className={`${LABEL} mt-24 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-white/60`}>
        <span>Kiwi Sanitaryware™ · {BRAND.made}</span>
        <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
        <a href={INSTAGRAM_URL} className="hover:text-white">@{INSTAGRAM_HANDLE}</a>
      </div>
    </section>
  )
}

/* ── Cursor: a soft dot that grows into a label over exhibits (mouse only) ──────── */
function Cursor() {
  const fine = useFinePointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!fine) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(el?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [fine, x, y])

  if (!fine) return null
  return (
    <m.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80]" style={{ x: sx, y: sy }}>
      <div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white transition-[width,height] duration-300 ease-out"
        style={{ width: label ? 92 : 12, height: label ? 92 : 12 }}
      >
        <span className="transition-opacity duration-200" style={{ opacity: label ? 1 : 0 }}>
          {label}
        </span>
      </div>
    </m.div>
  )
}
