import { ArrowRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Eyebrow, Section } from '../components/Layout'
import PageIntro from '../components/PageIntro'
import ProductCard from '../components/ProductCard'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import { categories } from '../data/categories'
import { matchesTrap, products, trapSizes, trapTypes, type TrapType } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import Catalogue from '../sections/Catalogue'
import Enquiry from '../sections/Enquiry'

export default function Collection() {
  usePageTitle('Signature Collection — One-Piece Closets')
  const [type, setType] = useState<TrapType | null>(null)
  const [size, setSize] = useState<number | null>(null)

  const list = useMemo(() => products.filter((p) => matchesTrap(p, type, size)), [type, size])
  const countFor = (t: TrapType | null, s: number | null) => products.filter((p) => matchesTrap(p, t, s)).length

  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', to: '/' }, { label: 'Collection' }]} eyebrow="Signature Collection" title="One-Piece Closets">
        <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-soft">
          Fifteen one-piece closets in white ceramic. Filter by the trap type and trap distance your site needs. Every model lists its exact size.
        </p>
      </PageIntro>

      <Section tone="porcelain" className="!pt-6 md:!pt-8" labelledBy="filter-heading">
        <Container>
          <h2 id="filter-heading" className="sr-only">
            Filter and browse
          </h2>
          <div className="mb-10 flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
              <ChipGroup
                label="Trap type"
                options={trapTypes.map((t) => ({ value: t, label: t, count: countFor(t, size) }))}
                value={type}
                onChange={(v) => setType(v as TrapType | null)}
                allCount={countFor(null, size)}
              />
              <ChipGroup
                label="Trap distance (mm)"
                options={trapSizes.map((s) => ({ value: String(s), label: String(s), count: countFor(type, s) }))}
                value={size === null ? null : String(size)}
                onChange={(v) => setSize(v === null ? null : Number(v))}
                allCount={countFor(type, null)}
              />
            </div>
            <div className="flex items-center gap-5">
              <p className="text-[13px] text-ink-soft" aria-live="polite">
                Showing <strong className="text-ink">{list.length}</strong> of {products.length} models
              </p>
              {(type || size) && (
                <button
                  type="button"
                  onClick={() => {
                    setType(null)
                    setSize(null)
                  }}
                  className="text-[12px] font-semibold uppercase tracking-[0.14em] text-kiwiBlue hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {list.length ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {list.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard product={p} priority={i < 4} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[20px] bg-softGrey p-10 text-center">
              <p className="font-display text-2xl font-light">No model offers that exact trap combination.</p>
              <button
                type="button"
                onClick={() => {
                  setType(null)
                  setSize(null)
                }}
                className="mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-kiwiBlue hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="white" labelledBy="more-heading">
        <Container>
          <Reveal className="mb-10">
            <Eyebrow className="text-kiwiBlue">More from Kiwi</Eyebrow>
            <h2 id="more-heading" className="font-display text-4xl font-light tracking-[-0.015em] md:text-5xl">
              In development
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categories
              .filter((c) => !c.live)
              .map((c) => (
                <RevealItem as="li" key={c.slug}>
                  <Link
                    to={c.href}
                    className="group flex aspect-[4/3] flex-col justify-between rounded-[20px] bg-softGrey p-5 transition-colors duration-300 hover:bg-sage-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-kiwiBlue sm:p-6"
                  >
                    <span className="self-start rounded-full border border-ink/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                      Coming soon
                    </span>
                    <span className="flex items-end justify-between gap-3">
                      <span className="font-display text-2xl font-light leading-tight sm:text-3xl">{c.label}</span>
                      <ArrowRight aria-hidden className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1" strokeWidth={1.5} />
                    </span>
                  </Link>
                </RevealItem>
              ))}
          </RevealGroup>
        </Container>
      </Section>

      <Catalogue />
      <Enquiry />
    </>
  )
}

function ChipGroup({
  label,
  options,
  value,
  onChange,
  allCount,
}: {
  label: string
  options: { value: string; label: string; count: number }[]
  value: string | null
  onChange: (v: string | null) => void
  allCount: number
}) {
  const chip = (active: boolean, disabled = false) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kiwiBlue ${
      active ? 'border-ink bg-ink text-white' : disabled ? 'cursor-not-allowed border-line bg-white/50 text-ink-soft/50' : 'border-line bg-white text-ink hover:border-ink'
    }`
  const count = (n: number, active: boolean) => <span className={`text-[11px] tabular-nums ${active ? 'text-white/70' : 'text-ink-soft'}`}>{n}</span>
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">{label}</legend>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={chip(value === null)}>
          All {count(allCount, value === null)}
        </button>
        {options.map((o) => {
          const active = value === o.value
          const disabled = o.count === 0 && !active
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onChange(active ? null : o.value)}
              className={chip(active, disabled)}
            >
              {o.label} {count(o.count, active)}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
