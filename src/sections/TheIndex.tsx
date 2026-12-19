import { m, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Container } from '../components/Layout'
import SmartImage from '../components/SmartImage'
import { productAlt, products, type Product } from '../data/products'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'

/**
 * "The Index": the Signature Collection set out as a printed catalogue's contents page.
 *
 * Desktop (1024px+): typeset table on the left, sticky photo panel on the right that
 * crossfades to the active row. Hover / focus makes a row active.
 * Mobile: table full width; tapping a row opens it like an accordion (photo + details).
 *
 * Keyboard: roving tabindex (one Tab in, one Tab out), ↑/↓ wrap, Home/End.
 * Enter / click: opens the enquiry form pre-filled with that model (desktop),
 * or opens the row (mobile, where the enquiry link sits inside the opened row).
 *
 * All data comes from src/data/products.ts. Nothing here is invented.
 */

const TITLE = 'The Index'
const INTRO = 'Fifteen one-piece closets, set out as a contents page. Sizes in millimetres.'
const pad = (n: number) => String(n).padStart(2, '0')
const MARGIN_NOTE = `Fig. 01 — ${pad(products.length)} closets`

// one grid for the header row and every item row, so all columns line up like a printed page.
// under 480px the trap column is hidden (it is shown again inside the opened row).
const GRID =
  'grid items-end gap-x-3 grid-cols-[24px_60px_minmax(0,1fr)_96px] min-[480px]:grid-cols-[28px_72px_minmax(0,1fr)_200px_104px] min-[480px]:gap-x-4'
const MONO = 'font-mono text-[13px] uppercase tracking-[0.04em] tabular-nums'
const LABEL = 'font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70'
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

const compactSize = ({ l, w, h }: Product['dimensions']) => `${l}×${w}×${h}`
// starts with the code and name exactly as shown, so voice-control users can say what they see
const rowLabel = (p: Product) =>
  `${p.code} ${p.name}, ${p.dimensions.l} by ${p.dimensions.w} by ${p.dimensions.h} millimetres, ${p.trap}`
const detailLine = (p: Product) =>
  `${p.flush} · ${p.trap} · ${p.dimensions.l} × ${p.dimensions.w} × ${p.dimensions.h} mm`

export default function TheIndex() {
  const { startEnquiry } = useSiteState()
  const still = useReducedMotion()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [opened, setOpened] = useState<Set<number>>(() => new Set()) // rows whose photo may load (mobile)
  const [desktop, setDesktop] = useState(false)
  const rows = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const enquire = (p: Product) =>
    startEnquiry(`I'd like to know more about the ${p.code} ${p.name} one-piece closet.`, { subject: 'Product enquiry' })

  const move = (to: number) => {
    const n = products.length
    const i = ((to % n) + n) % n
    setActive(i)
    rows.current[i]?.focus()
  }

  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Home: () => move(0),
      End: () => move(products.length - 1),
    }
    if (keys[e.key]) {
      e.preventDefault()
      keys[e.key]()
    }
  }

  const onRow = (i: number) => {
    setActive(i)
    if (desktop) return enquire(products[i])
    setOpen((cur) => (cur === i ? null : i))
    setOpened((s) => (s.has(i) ? s : new Set(s).add(i)))
  }

  const current = products[active]

  return (
    <section id="index" aria-labelledby="index-title" className="bg-softGrey py-section-sm text-ink md:py-section">
      <Container className="lg:grid lg:grid-cols-12 lg:gap-x-8">
        {/* margin note: beside the heading on desktop, a small label above it on mobile */}
        <p className={`${LABEL} mb-4 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:mb-0 lg:pt-4 lg:text-right lg:leading-relaxed`}>
          {MARGIN_NOTE}
        </p>

        {/* the wrapper watches the viewport: a fully clipped heading would never count as "in view" */}
        <m.header
          className="lg:col-span-7 lg:col-start-2 lg:row-start-1 xl:col-span-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <m.h2
            id="index-title"
            className="font-display text-[44px] font-light leading-[1] tracking-[-0.02em] md:text-[64px]"
            variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, show: { clipPath: 'inset(0 0% 0 0)' } }}
            transition={still ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {TITLE}
          </m.h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink/75 md:text-[17px]">{INTRO}</p>
        </m.header>

        <div className="mt-10 lg:col-span-7 lg:col-start-2 lg:row-start-2 lg:mt-12 xl:col-span-6">
          {/* column labels */}
          <div aria-hidden className={`${GRID} px-2 pb-2 ${LABEL}`}>
            <span>No.</span>
            <span>Code</span>
            <span>Name</span>
            <span className="hidden min-[480px]:block">Trap</span>
            <span>Size (mm)</span>
          </div>

          <m.ul
            className="border-b border-t-2 border-ink"
            aria-label="Signature Collection index"
            onKeyDown={onKey}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {products.map((p, i) => {
              const on = i === active
              const isOpen = !desktop && open === i
              return (
                <m.li
                  key={p.slug}
                  className={i > 0 ? 'border-t-[0.5px] border-ink/35' : ''}
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: Math.min(i * 0.06, 0.6) }}
                >
                  <button
                    ref={(el) => {
                      rows.current[i] = el
                    }}
                    type="button"
                    tabIndex={on ? 0 : -1}
                    aria-label={rowLabel(p)}
                    aria-expanded={desktop ? undefined : isOpen}
                    aria-controls={desktop ? undefined : `index-row-${i}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => onRow(i)}
                    className={`${GRID} ${MONO} w-full px-2 py-[11px] text-left transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-2 focus-visible:outline-ink ${
                      on ? 'bg-porcelain' : 'bg-transparent'
                    }`}
                  >
                    <span className="text-ink/70">{pad(i + 1)}</span>
                    <span
                      className={`whitespace-nowrap transition-[transform,color] duration-200 ease-out ${
                        on ? 'text-kiwiBlue motion-safe:translate-x-2' : ''
                      }`}
                    >
                      {p.code}
                    </span>
                    <span
                      className={`flex min-w-0 items-end transition-transform duration-200 ease-out ${on ? 'motion-safe:translate-x-2' : ''}`}
                    >
                      <span className="whitespace-nowrap">{p.name}</span>
                      {/* dotted leader, like a book's table of contents */}
                      <span aria-hidden className="mb-[0.32em] ml-2 h-0 min-w-[12px] flex-1 border-b border-dotted border-ink/45" />
                    </span>
                    <span className="hidden whitespace-nowrap min-[480px]:block">{p.trap}</span>
                    <span className="whitespace-nowrap">{compactSize(p.dimensions)}</span>
                  </button>

                  {/* mobile: the row opens to show its photo and details */}
                  <div
                    id={`index-row-${i}`}
                    className="grid lg:hidden"
                    inert={!isOpen}
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                      transition: `grid-template-rows 400ms ${EASE}, opacity 400ms ${EASE}`,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-2 pb-6 pt-2">
                        <div className="max-w-[340px]">
                          {opened.has(i) && <ItemImage product={p} sizes="340px" />}
                        </div>
                        <p className={`${MONO} mt-4 leading-relaxed text-ink/80`}>{detailLine(p)}</p>
                        <button
                          type="button"
                          onClick={() => enquire(p)}
                          className="mt-4 inline-flex min-h-[44px] items-center text-[15px] font-medium underline decoration-1 underline-offset-4"
                        >
                          Enquire about the {p.code} {p.name} →
                        </button>
                      </div>
                    </div>
                  </div>
                </m.li>
              )
            })}
          </m.ul>

          <p className={`${LABEL} mt-4 hidden lg:block`} aria-hidden>
            ↑ ↓ to move · Enter to enquire
          </p>
        </div>

        {/* desktop: sticky photo panel that follows the active row */}
        <aside className="hidden lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 lg:block xl:col-span-5 xl:col-start-8" aria-label="Selected model">
          <div className="sticky top-[92px]">
            <div className="ml-auto w-[min(100%,calc((100vh_-_240px)_*_0.8_+_28px))]">
              <div className="flex gap-3">
                <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-ink">
                  {/* built only on large screens: phones never download these */}
                  {desktop && products.map((p, i) => (
                    <div
                      key={p.slug}
                      aria-hidden={i !== active}
                      className="absolute inset-0 transition-opacity duration-[400ms] ease-linear"
                      style={{ opacity: i === active ? 1 : 0 }}
                    >
                      <ItemImage product={p} sizes="(min-width: 1280px) 520px, 34vw" />
                    </div>
                  ))}
                </div>
                {/* vertical dimension line, like an engineering drawing */}
                <div aria-hidden className="flex w-4 flex-col items-center text-ink">
                  <span className="h-px w-3 bg-ink" />
                  <span className="w-px flex-1 bg-ink/50" />
                  <span className={`${LABEL} py-2 [writing-mode:vertical-rl]`}>H {current.dimensions.h} mm</span>
                  <span className="w-px flex-1 bg-ink/50" />
                  <span className="h-px w-3 bg-ink" />
                </div>
              </div>
              {/* horizontal dimension line */}
              <div aria-hidden className="mr-7 mt-3 flex items-center">
                <span className="h-3 w-px bg-ink" />
                <span className="h-px flex-1 bg-ink/50" />
                <span className={`${LABEL} px-2`}>L {current.dimensions.l} mm</span>
                <span className="h-px flex-1 bg-ink/50" />
                <span className="h-3 w-px bg-ink" />
              </div>
            </div>

            <div className="ml-auto w-[min(100%,calc((100vh_-_240px)_*_0.8_+_28px))]">
              <div className="mt-3 border-t-2 border-ink pt-3">
                {/* link sits beside the name, not at the far right, so the floating WhatsApp button never covers it */}
                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  <p aria-live="polite" className="flex items-baseline gap-4">
                    <span className="font-mono text-[15px] uppercase tracking-[0.04em]">{current.code}</span>
                    <span className="font-display text-[30px] font-light leading-none">{current.name}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => enquire(current)}
                    className="shrink-0 text-[15px] font-medium underline decoration-1 underline-offset-4"
                  >
                    Enquire {pad(active + 1)}/{pad(products.length)} →
                  </button>
                </div>
                <dl aria-live="polite" className={`${MONO} mt-2 flex flex-wrap gap-x-5 gap-y-1`}>
                  <div className="flex gap-2"><dt className="text-ink/70">W</dt><dd>{current.dimensions.w} mm</dd></div>
                  <div className="flex gap-2"><dt className="text-ink/70">Trap</dt><dd>{current.trap}</dd></div>
                  <div className="flex gap-2"><dt className="text-ink/70">Flush</dt><dd>{current.flush}</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </aside>
      </Container>
    </section>
  )
}

/** Product photo at 4:5. If a model has no photo: a solid ink panel with its code, never an empty box. */
function ItemImage({ product, sizes }: { product: Product; sizes: string }) {
  const image = findImage(`products/${product.slug}`)
  if (!image)
    return (
      <div role="img" aria-label={productAlt(product)} className="flex aspect-[4/5] w-full items-center justify-center bg-ink">
        <span className="font-mono text-[15px] uppercase tracking-[0.08em] text-white">{product.code}</span>
      </div>
    )
  return <SmartImage image={image} alt={productAlt(product)} ratio="4 / 5" sizes={sizes} objectPosition="50% 100%" />
}
