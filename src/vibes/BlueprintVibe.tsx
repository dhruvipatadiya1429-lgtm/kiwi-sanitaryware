import { m, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import FlushAnimation from '../components/FlushAnimation'
import Logo from '../components/Logo'
import SmartImage from '../components/SmartImage'
import { CATALOGUE_SIZE_LABEL, CATALOGUE_URL, EMAIL } from '../config'
import { matchesTrap, trapOptionsOf, type TrapType } from '../data/products'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'
import { BRAND, enquiryText, FEATURES, pad, productImage, products, useFinePointer, useVibeMeta, VibeNav } from './shared'

/**
 * CONCEPT 02 — BLUEPRINT. Engineered and technical, for architects and dealers.
 *  · Hero on a drawing grid: a live crosshair with coordinates follows the mouse,
 *    the headline decodes itself, dimension lines draw around the K 102X
 *  · Comparator: pick any two models, see length / width / height side by side
 *  · Trap finder: choose trap type and distance, matching models light up
 *  · The flush cross-section animation, framed as a figure
 */

const BG = '#0B1A2A'
const ACCENT = '#5AA9F0'
const MONO = 'font-mono uppercase tracking-[0.08em]'
const GRID_BG = {
  backgroundColor: BG,
  backgroundImage: `linear-gradient(rgba(90,169,240,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(90,169,240,0.13) 1px, transparent 1px),
    linear-gradient(rgba(90,169,240,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(90,169,240,0.06) 1px, transparent 1px)`,
  backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
}

export default function BlueprintVibe() {
  useVibeMeta('Blueprint')
  return (
    <div className="text-[#DCE8F5]" style={{ backgroundColor: BG }}>
      <Hero />
      <Comparator />
      <TrapFinder />
      <Flush />
      <Closing />
      <VibeNav current={1} tone="dark" />
    </div>
  )
}

/* ── Scrambled text: characters settle from noise into the real words ───────────── */
const GLYPHS = 'ABCDEFGHKMNPRSTUVWXYZ0123456789/·—'
function Scramble({ text, delay = 0 }: { text: string; delay?: number }) {
  const still = useReducedMotion()
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (still) return
    let frame = 0
    let raf = 0
    const start = performance.now() + delay
    const tick = (now: number) => {
      const t = Math.max(0, now - start)
      const settled = Math.floor(t / 28)
      setOut(
        text
          .split('')
          .map((c, i) => (c === ' ' || i < settled ? c : GLYPHS[(i * 7 + frame) % GLYPHS.length]))
          .join(''),
      )
      frame++
      if (settled < text.length) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, still])
  return (
    <span aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const combo = products[0]

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      style={GRID_BG}
      onPointerMove={(e) => {
        if (!fine || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
      }}
      onPointerLeave={() => setPos(null)}
      aria-label="Introduction"
    >
      {/* crosshair + live coordinates (mouse only) */}
      {fine && pos && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute inset-x-0 h-px" style={{ top: pos.y, background: 'rgba(90,169,240,0.45)' }} />
          <div className="absolute inset-y-0 w-px" style={{ left: pos.x, background: 'rgba(90,169,240,0.45)' }} />
          <div className={`${MONO} absolute text-[11px]`} style={{ left: pos.x + 12, top: pos.y + 10, color: ACCENT }}>
            X {String(Math.round(pos.x)).padStart(4, '0')} · Y {String(Math.round(pos.y)).padStart(4, '0')}
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-content items-center justify-between px-5 pt-6 sm:px-8">
        <Logo tone="light" className="h-9 w-auto md:h-10" />
        <span className={`${MONO} hidden text-[11px] sm:block`} style={{ color: ACCENT }}>
          SHEET 01 / 05 · {BRAND.made}
        </span>
      </div>

      <div className="relative z-10 mx-auto grid max-w-content items-center gap-12 px-5 pb-28 pt-14 sm:px-8 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-6">
          <p className={`${MONO} text-[12px]`} style={{ color: ACCENT }}>
            <Scramble text={`${BRAND.collection} / ${products.length} models`} />
          </p>
          <h1 className="mt-6 font-display text-[48px] font-light leading-[0.98] tracking-[-0.02em] text-white md:text-[84px]">
            <Scramble text="Precision ceramics" delay={200} />
            <br />
            <Scramble text="for modern bathrooms." delay={500} />
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#DCE8F5]/80">
            {BRAND.values[0]} {BRAND.values[1]}
          </p>
          <a
            href="#compare"
            className="group mt-9 inline-flex min-h-[52px] items-center gap-3 rounded-sm px-6 text-[14px] font-semibold text-[#0B1A2A]"
            style={{ background: ACCENT }}
          >
            Compare the models <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* figure: K 102X with drawn dimension lines */}
        <figure className="relative mx-auto w-full max-w-[500px] pr-10 lg:col-span-5 lg:col-start-8">
          <div className="relative border border-[#5AA9F0]/40 bg-white/[0.03] p-3">
            {[['left-0 top-0', 'border-l border-t'], ['right-0 top-0', 'border-r border-t'], ['left-0 bottom-0', 'border-l border-b'], ['right-0 bottom-0', 'border-r border-b']].map(([p, b]) => (
              <span key={p} aria-hidden className={`absolute h-4 w-4 ${p} ${b} -m-px border-[#5AA9F0]`} />
            ))}
            <SmartImage image={findImage('hero/slide-2-k102x')} alt="Kiwi K102X Combo rimless one-piece closet, white ceramic" ratio="1 / 1" priority />
          </div>
          <Dimension orientation="h" label={`L ${combo.dimensions.l} MM`} />
          <div className="absolute bottom-[52px] right-0 top-0">
            <Dimension orientation="v" label={`H ${combo.dimensions.h} MM`} />
          </div>
          <figcaption className={`${MONO} mt-4 flex justify-between text-[11px] text-[#DCE8F5]/70`}>
            <span>FIG. 01 — {combo.code} {combo.name}</span>
            <span>{combo.flush}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Dimension({ orientation, label }: { orientation: 'h' | 'v'; label: string }) {
  const h = orientation === 'h'
  const draw = { initial: h ? { scaleX: 0 } : { scaleY: 0 }, animate: h ? { scaleX: 1 } : { scaleY: 1 } }
  return (
    <div aria-hidden className={h ? 'mt-4 flex items-center gap-2' : 'flex h-full flex-col items-center gap-2'}>
      <span className={h ? 'h-3 w-px bg-[#5AA9F0]' : 'h-px w-3 bg-[#5AA9F0]'} />
      <m.span {...draw} transition={{ duration: 1.1, delay: 0.6, ease: [0.65, 0, 0.35, 1] }} className={h ? 'h-px flex-1 origin-left bg-[#5AA9F0]/60' : 'w-px flex-1 origin-top bg-[#5AA9F0]/60'} />
      <span className={`${MONO} text-[11px] ${h ? '' : '[writing-mode:vertical-rl]'}`} style={{ color: ACCENT }}>
        {label}
      </span>
      <m.span {...draw} transition={{ duration: 1.1, delay: 0.6, ease: [0.65, 0, 0.35, 1] }} className={h ? 'h-px flex-1 origin-right bg-[#5AA9F0]/60' : 'w-px flex-1 origin-bottom bg-[#5AA9F0]/60'} />
      <span className={h ? 'h-3 w-px bg-[#5AA9F0]' : 'h-px w-3 bg-[#5AA9F0]'} />
    </div>
  )
}

/* ── Comparator ───────────────────────────────────────────────────────────────────── */
const DIMS = [
  { key: 'l', label: 'Length' },
  { key: 'w', label: 'Width' },
  { key: 'h', label: 'Height' },
] as const

function Comparator() {
  const { startEnquiry } = useSiteState()
  const [a, setA] = useState(2) // K 104X Vega
  const [b, setB] = useState(14) // K 160X Creature
  // each bar starts a little below the smallest model, so real differences are visible
  const range = useMemo(
    () =>
      Object.fromEntries(
        DIMS.map(({ key }) => {
          const vals = products.map((p) => p.dimensions[key])
          return [key, [Math.min(...vals) - 40, Math.max(...vals)]]
        }),
      ) as Record<'l' | 'w' | 'h', [number, number]>,
    [],
  )
  const A = products[a]
  const B = products[b]
  const pct = (key: 'l' | 'w' | 'h', v: number) => ((v - range[key][0]) / (range[key][1] - range[key][0])) * 100

  return (
    <section id="compare" className="border-t border-[#5AA9F0]/20 py-24 md:py-32" aria-labelledby="compare-title">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <p className={`${MONO} text-[12px]`} style={{ color: ACCENT }}>Sheet 02 · Comparator</p>
        <h2 id="compare-title" className="mt-4 font-display text-[40px] font-light text-white md:text-[64px]">
          Compare any two models.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { idx: a, set: setA, tag: 'A', color: '#FFFFFF' },
              { idx: b, set: setB, tag: 'B', color: ACCENT },
            ].map(({ idx, set, tag, color }) => (
              <div key={tag}>
                <label className={`${MONO} flex items-center gap-2 text-[11px]`} htmlFor={`model-${tag}`}>
                  <span className="h-2.5 w-2.5" style={{ background: color }} /> Model {tag}
                </label>
                <select
                  id={`model-${tag}`}
                  value={idx}
                  onChange={(e) => set(Number(e.target.value))}
                  className={`${MONO} mt-2 h-12 w-full rounded-none border border-[#5AA9F0]/40 bg-[#0B1A2A] px-3 text-[14px] text-white`}
                >
                  {products.map((p, i) => (
                    <option key={p.slug} value={i}>
                      {p.code} {p.name}
                    </option>
                  ))}
                </select>
                <div className="mt-3 border border-[#5AA9F0]/25 bg-white p-2">
                  <SmartImage image={productImage(products[idx])} alt={`Kiwi ${products[idx].code} ${products[idx].name} one-piece closet`} ratio="4 / 5" sizes="240px" objectPosition="50% 100%" />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            {DIMS.map(({ key, label }) => {
              const diff = B.dimensions[key] - A.dimensions[key]
              return (
                <div key={key} className="border-t border-[#5AA9F0]/25 py-6 first:border-t-2 first:border-[#5AA9F0]/60">
                  <div className={`${MONO} flex justify-between text-[12px]`}>
                    <span>{label}</span>
                    <span style={{ color: diff === 0 ? undefined : ACCENT }}>
                      Δ {diff > 0 ? '+' : ''}
                      {diff} mm
                    </span>
                  </div>
                  {[A, B].map((p, i) => (
                    <div key={i} className="mt-3 flex items-center gap-3">
                      <div className="h-3 flex-1 bg-white/[0.06]">
                        <m.div
                          className="h-3"
                          style={{ background: i ? ACCENT : '#FFFFFF' }}
                          initial={false}
                          animate={{ width: `${pct(key, p.dimensions[key])}%` }}
                          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <span className="w-[72px] text-right font-mono text-[14px] tabular-nums">{p.dimensions[key]} mm</span>
                    </div>
                  ))}
                </div>
              )
            })}
            <dl className={`${MONO} grid grid-cols-[90px_1fr_1fr] gap-x-4 gap-y-3 border-y border-[#5AA9F0]/25 py-6 text-[12px]`}>
              <dt className="opacity-60">Trap</dt>
              <dd>{A.trap}</dd>
              <dd style={{ color: ACCENT }}>{B.trap}</dd>
              <dt className="opacity-60">Flush</dt>
              <dd>{A.flush}</dd>
              <dd style={{ color: ACCENT }}>{B.flush}</dd>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {[A, B].map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => startEnquiry(enquiryText(p))}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#5AA9F0]/50 px-4 font-mono text-[12px] uppercase tracking-[0.08em] hover:bg-[#5AA9F0]/10"
                >
                  Enquire {p.code} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Trap finder ──────────────────────────────────────────────────────────────────── */
function TrapFinder() {
  const [type, setType] = useState<TrapType>('S-Trap')
  const [size, setSize] = useState<number | null>(null)
  const sizes = useMemo(
    () => [...new Set(products.flatMap((p) => trapOptionsOf(p).filter((o) => o.type === type).map((o) => o.size)))].sort((x, y) => x - y),
    [type],
  )
  const hits = products.filter((p) => matchesTrap(p, type, size))
  const chip = (on: boolean) =>
    `${MONO} min-h-[44px] border px-4 text-[13px] transition-colors ${on ? 'border-[#5AA9F0] bg-[#5AA9F0] text-[#0B1A2A]' : 'border-[#5AA9F0]/40 hover:bg-[#5AA9F0]/10'}`

  return (
    <section className="border-t border-[#5AA9F0]/20 py-24 md:py-32" style={GRID_BG} aria-labelledby="trap-title">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <p className={`${MONO} text-[12px]`} style={{ color: ACCENT }}>Sheet 03 · Trap finder</p>
        <h2 id="trap-title" className="mt-4 font-display text-[40px] font-light text-white md:text-[64px]">
          Which models fit your trap?
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3" role="group" aria-label="Trap type">
          {(['S-Trap', 'P-Trap'] as TrapType[]).map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => { setType(t); setSize(null) }} className={chip(type === t)}>
              {t}
            </button>
          ))}
          <span className="mx-2 hidden h-6 w-px bg-[#5AA9F0]/40 sm:block" aria-hidden />
          <div className="flex flex-wrap gap-3" role="group" aria-label="Trap distance">
            <button type="button" aria-pressed={size === null} onClick={() => setSize(null)} className={chip(size === null)}>
              Any
            </button>
            {sizes.map((s) => (
              <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)} className={chip(size === s)}>
                {s} mm
              </button>
            ))}
          </div>
        </div>

        <p className={`${MONO} mt-8 text-[13px]`} aria-live="polite">
          <span style={{ color: ACCENT }}>{pad(hits.length)}</span> / {products.length} models match
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-px bg-[#5AA9F0]/20 sm:grid-cols-3 lg:grid-cols-5">
          {products.map((p) => {
            const on = hits.includes(p)
            return (
              <li
                key={p.slug}
                className="p-4 transition-[opacity,background-color] duration-300"
                style={{ backgroundColor: on ? '#10273D' : BG, opacity: on ? 1 : 0.35 }}
              >
                <span className="font-mono text-[12px]" style={{ color: on ? ACCENT : undefined }}>{p.code}</span>
                <span className="mt-1 block font-display text-[22px] font-light text-white">{p.name}</span>
                <span className="mt-1 block font-mono text-[11px] opacity-70">{p.trap}</span>
                <span className="sr-only">{on ? 'matches' : 'does not match'}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ── Flush figure + features ─────────────────────────────────────────────────────── */
function Flush() {
  return (
    <section className="border-t border-[#5AA9F0]/20 py-24 md:py-32" aria-labelledby="flush-title">
      <div className="mx-auto grid max-w-content gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className={`${MONO} text-[12px]`} style={{ color: ACCENT }}>Sheet 04 · How it works</p>
          <h2 id="flush-title" className="mt-4 font-display text-[40px] font-light text-white md:text-[56px]">
            Engineered for Everyday Life.
          </h2>
          <ol className="mt-10">
            {FEATURES.map((f, i) => (
              <m.li
                key={f.title}
                className="grid grid-cols-[48px_1fr] gap-4 border-t border-[#5AA9F0]/25 py-5"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <span className="font-mono text-[13px]" style={{ color: ACCENT }}>{pad(i + 1)}</span>
                <span>
                  <span className="block text-[18px] font-semibold text-white">{f.title}</span>
                  <span className="mt-1 block text-[15px] opacity-75">{f.line}</span>
                </span>
              </m.li>
            ))}
          </ol>
        </div>
        <figure className="lg:col-span-7">
          <div className="border border-[#5AA9F0]/40 bg-white p-2">
            <FlushAnimation image={findImage('site/how-it-works')} alt="Cross-section of a Kiwi one-piece closet showing the flush path" />
          </div>
          <figcaption className={`${MONO} mt-3 text-[11px] opacity-70`}>FIG. 02 — Flush cycle, animated from Kiwi's cross-section</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ── Closing ──────────────────────────────────────────────────────────────────────── */
function Closing() {
  const { startEnquiry } = useSiteState()
  return (
    <section className="border-t border-[#5AA9F0]/20 pb-32 pt-24" style={GRID_BG} aria-labelledby="bp-closing">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <p className={`${MONO} text-[12px]`} style={{ color: ACCENT }}>Sheet 05 · Contact</p>
        <h2 id="bp-closing" className="mt-4 max-w-3xl font-display text-[40px] font-light text-white md:text-[64px]">
          {BRAND.values[4]}
        </h2>
        <div className="mt-10 max-w-xl border border-[#5AA9F0]/40 bg-black/20 p-5 font-mono text-[14px]">
          <p style={{ color: ACCENT }}>&gt; enquiry</p>
          <p className="mt-2">
            {EMAIL}
            <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[#5AA9F0]" aria-hidden />
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => startEnquiry('We are architects / dealers and would like product details for the Signature Collection.', { subject: 'Dealer enquiry' })}
            className="inline-flex min-h-[52px] items-center gap-3 px-6 text-[14px] font-semibold text-[#0B1A2A]"
            style={{ background: ACCENT }}
          >
            Product enquiry <ArrowRight className="h-4 w-4" />
          </button>
          <a href={CATALOGUE_URL} download className="inline-flex min-h-[52px] items-center gap-3 border border-[#5AA9F0]/50 px-6 text-[14px] font-semibold hover:bg-[#5AA9F0]/10">
            Catalogue ({CATALOGUE_SIZE_LABEL}) <Download className="h-4 w-4" />
          </a>
        </div>
        <p className={`${MONO} mt-20 text-[11px] opacity-60`}>Kiwi Sanitaryware™ · {BRAND.made} · {BRAND.vision}</p>
      </div>
    </section>
  )
}

