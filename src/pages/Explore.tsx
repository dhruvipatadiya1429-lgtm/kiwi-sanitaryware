import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppIcon } from '../components/BrandIcons'
import Button from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import PageIntro from '../components/PageIntro'
import ProductCard from '../components/ProductCard'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import { whatsappLink } from '../config'
import { categories, findCategory } from '../data/categories'
import { products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { useSiteState } from '../lib/SiteState'
import Enquiry from '../sections/Enquiry'
import NotFound from './NotFound'

const showcase = ['k102x-combo', 'k111x-diamond', 'k104x-vega', 'k159x-lovel'].map((s) => products.find((p) => p.slug === s)!)

/** Category pages for ranges that aren't on the website yet: a real page with the enquiry form. */
export default function Explore() {
  const { category } = useParams()
  const cat = findCategory(category)
  usePageTitle(cat ? `${cat.label} — Coming soon` : undefined)
  const { startEnquiry, prefillEnquiry } = useSiteState()

  useEffect(() => {
    if (cat && !cat.live) prefillEnquiry({ subject: 'Product enquiry', message: `I'd like to know about availability of Kiwi ${cat.label}.` })
  }, [cat, prefillEnquiry])

  if (!cat || cat.live) return <NotFound />
  const others = categories.filter((c) => !c.live && c.slug !== cat.slug)

  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', to: '/' }, { label: 'Collection', to: '/collection' }, { label: cat.label }]} eyebrow="Coming soon" title={cat.label}>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">
          Currently in development. Enquire for availability and our team will share current models, sizes and timelines directly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button onClick={() => startEnquiry(`I'd like to know about availability of Kiwi ${cat.label}.`, { subject: 'Product enquiry' })}>
            Enquire for availability
          </Button>
          <Button href={whatsappLink(`Hi Kiwi Sanitaryware, I'd like to know about availability of your ${cat.label}.`)} variant="dark" icon={null}>
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </span>
          </Button>
        </div>
      </PageIntro>

      <Section tone="white" labelledBy="available-heading">
        <Container>
          <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <Eyebrow className="text-kiwiBlue">Available now</Eyebrow>
              <h2 id="available-heading" className="font-display text-4xl font-light tracking-[-0.015em] md:text-5xl">
                The Signature Collection
              </h2>
            </div>
            <Link to="/collection" className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] hover:text-kiwiBlue">
              All 15 one-piece closets <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </Reveal>
          <RevealGroup as="ul" className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {showcase.map((p) => (
              <RevealItem as="li" key={p.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>

          <nav aria-label="Other categories" className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">Also in development</span>
            {others.map((c) => (
              <Link key={c.slug} to={c.href} className="rounded-full border border-line px-4 py-2 text-[13px] font-medium transition-colors hover:border-ink">
                {c.label}
              </Link>
            ))}
          </nav>
        </Container>
      </Section>

      <Enquiry />
    </>
  )
}
