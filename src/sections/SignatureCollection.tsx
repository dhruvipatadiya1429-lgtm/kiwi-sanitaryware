import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container, Eyebrow, Section } from '../components/Layout'
import ProductCard from '../components/ProductCard'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import { products } from '../data/products'
import { useSiteState } from '../lib/SiteState'

export default function SignatureCollection() {
  const { startEnquiry } = useSiteState()
  return (
    <Section id="collection" labelledBy="collection-heading" tone="white">
      <Container>
        <Reveal as="header" className="mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="text-kiwiBlue">Signature Collection</Eyebrow>
            <h2 id="collection-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-6xl">
              One-Piece Closets
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[16px] leading-relaxed text-ink-soft">
              Fifteen one-piece closets in white ceramic. Size and trap are listed on every model, so homeowners,
              architects and dealers can specify with confidence.
            </p>
            <Link
              to="/collection"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:text-kiwiBlue"
            >
              View &amp; filter the collection <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>

        {/* Phones: swipeable row (16px text needs the width). Tablet and up: the grid. */}
        <RevealGroup as="ul" aria-label="Signature Collection models" className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <RevealItem as="li" key={p.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} />
            </RevealItem>
          ))}
          {/* 16th tile completes the 2- and 4-column grids; hidden at 3 columns where 15 already fits */}
          <RevealItem as="li" className="w-[80%] shrink-0 snap-start sm:w-auto md:hidden xl:block">
            <div className="flex h-full flex-col justify-between rounded-[20px] bg-ink p-5 text-white sm:p-7">
              <p className="font-display text-2xl font-light leading-tight sm:text-[28px]">
                Need help choosing a model?
              </p>
              <div>
                <p className="mt-4 text-[13px] leading-relaxed text-white/75">
                  Share your trap size and space. Our team will help you find the right closet.
                </p>
                <button
                  type="button"
                  onClick={() => startEnquiry('I need help choosing a one-piece closet. My trap size and space are: ')}
                  className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:underline"
                >
                  Ask our team <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  )
}
