import { Download } from 'lucide-react'
import type { CSSProperties } from 'react'
import Button from '../components/Button'
import { Container } from '../components/Layout'
import { CATALOGUE_URL } from '../config'
import { useSmoothScroll } from '../lib/SmoothScroll'

/** Stagger for the CSS rise animation (runs before any JavaScript, so the page never waits on it). */
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

/**
 * Opening of the homepage. Text only, no slider: it shows the moment the HTML arrives.
 * The audience photo tiles directly below carry the imagery.
 */
export default function Intro() {
  const { goTo } = useSmoothScroll()
  return (
    <section aria-labelledby="home-title" className="bg-porcelain pb-10 pt-28 md:pb-14 md:pt-44">
      <Container>
        <p className="mb-6 inline-flex animate-rise items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-kiwiBlue" style={delay(0)}>
          <span aria-hidden className="h-px w-8 bg-kiwiBlue/70" />
          Made in Bharat · Signature Collection
        </p>
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <h1
            id="home-title"
            className="animate-rise font-display text-[52px] font-light leading-[0.95] tracking-[-0.025em] text-ink sm:text-7xl md:col-span-7 lg:text-[112px]"
            style={delay(60)}
          >
            Art In Every Curve.
          </h1>
          <div className="md:col-span-5 md:pb-3">
            <p className="max-w-sm animate-rise text-lg leading-relaxed text-ink-soft md:text-xl" style={delay(120)}>
              Precision ceramics for modern bathrooms.
            </p>
            <div className="mt-7 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(180)}>
              <Button
                href="/#collection"
                onClick={(e) => {
                  e.preventDefault()
                  goTo('#collection')
                }}
              >
                Explore the Signature Collection
              </Button>
              <Button href={CATALOGUE_URL} download variant="dark" icon={Download}>
                Download Catalogue
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
