import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, ChevronDown, Download, MapPin, Menu, MessageSquareText, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CATALOGUE_URL, whatsappLink } from '../config'
import { categories } from '../data/categories'
import { products, productAlt } from '../data/products'
import { findImage } from '../lib/images'
import { useHeaderState } from '../hooks/useHeaderState'
import { useSmoothScroll } from '../lib/SmoothScroll'
import { WhatsAppIcon } from './BrandIcons'
import Logo from './Logo'
import MarketToggle from './MarketToggle'
import SmartImage from './SmartImage'

const sectionLinks = [
  { label: 'Engineering', hash: '#engineering' },
  { label: 'About', hash: '#about' },
  { label: 'Dealers', hash: '#dealers' },
  { label: 'Contact', hash: '#enquiry' },
]

const featured = products.find((p) => p.name === 'Diamond') ?? products[0]
const featuredImage = findImage(`products/${featured.slug}`)

export default function Header() {
  const { pathname } = useLocation()
  const overHero = pathname === '/'
  const { scrolled, hidden } = useHeaderState(80, 400)
  const { goTo, lenis } = useSmoothScroll()
  const [megaOpen, setMegaOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const megaId = useId()

  const solid = scrolled || megaOpen || !overHero
  const light = !solid // white text over the homepage hero photo, ink once the bar turns solid

  // close menus on route change
  useEffect(() => {
    setMegaOpen(false)
    setDrawerOpen(false)
  }, [pathname])

  // lock scroll while the drawer is open
  useEffect(() => {
    if (drawerOpen) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else if (!document.documentElement.classList.contains('intro-hold')) {
      // (while the loading intro is up, SmoothScroll keeps scrolling held until it lifts)
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [drawerOpen, lenis])

  // Escape closes whichever menu is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (megaOpen) {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
      if (drawerOpen) setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [megaOpen, drawerOpen])

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140)
  }

  const onSectionClick = useCallback(
    (hash: string) => (e: MouseEvent) => {
      e.preventDefault()
      setMegaOpen(false)
      setDrawerOpen(false)
      goTo(hash)
    },
    [goTo],
  )

  const textTone = light ? 'text-white' : 'text-ink'

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-[background-color,box-shadow] ${
          hidden && !megaOpen && !drawerOpen ? '-translate-y-full' : 'translate-y-0'
        } ${solid ? 'bg-porcelain shadow-[0_1px_0_rgba(20,20,20,0.06),0_10px_30px_-18px_rgba(20,20,20,0.3)]' : 'bg-transparent'}`}
        onMouseLeave={scheduleClose}
      >
        {/* gradient keeps white nav legible on bright photos */}
        <div aria-hidden className={`pointer-events-none absolute inset-0 -bottom-10 bg-gradient-to-b from-black/45 to-transparent transition-opacity duration-300 ${light ? 'opacity-100' : 'opacity-0'}`} />

        {/* ── Utility bar (desktop) ── collapses once scrolled */}
        <div
          className={`relative hidden overflow-hidden transition-[max-height,opacity] duration-300 md:block ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
          } ${light ? 'border-b border-white/15' : 'border-b border-line'}`}
        >
          <div className={`mx-auto flex h-9 max-w-content items-center justify-end gap-6 px-8 text-[12px] font-medium ${light ? 'text-white/90' : 'text-ink-soft'}`}>
            <a href="/#dealers" onClick={onSectionClick('#dealers')} className="inline-flex items-center gap-1.5 hover:underline">
              <MapPin aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} /> Find a Dealer
            </a>
            <a href="/#enquiry" onClick={onSectionClick('#enquiry')} className="inline-flex items-center gap-1.5 hover:underline">
              <MessageSquareText aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} /> Product Enquiry
            </a>
            <a href={CATALOGUE_URL} download className="inline-flex items-center gap-1.5 hover:underline">
              <Download aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} /> Download Catalogue
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <MarketToggle tone={light ? 'light' : 'dark'} />
          </div>
        </div>

        {/* ── Main bar ── */}
        <div className={`relative mx-auto flex max-w-content items-center justify-between px-5 transition-[height] duration-300 ease-out sm:px-8 ${scrolled ? 'h-16' : 'h-16 md:h-20'}`}>
          <Link to="/" aria-label="Kiwi Sanitaryware — home" className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kiwiBlue">
            <Logo tone={light ? 'light' : 'dark'} className={`w-auto transition-[height] duration-300 ${scrolled ? 'h-9' : 'h-9 md:h-11'}`} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className={`flex items-center gap-9 text-[14px] font-medium ${textTone}`}>
              <li onMouseEnter={openMega}>
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls={megaId}
                  onClick={() => setMegaOpen((o) => !o)}
                  className="inline-flex items-center gap-1 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kiwiBlue"
                >
                  Collection
                  <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} strokeWidth={1.75} />
                </button>
              </li>
              {sectionLinks.map((l) => (
                <li key={l.hash} onMouseEnter={scheduleClose}>
                  <a
                    href={`/${l.hash}`}
                    onClick={onSectionClick(l.hash)}
                    className="relative py-2 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kiwiBlue"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/#enquiry"
              onClick={onSectionClick('#enquiry')}
              className={`hidden rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors lg:inline-flex ${
                light ? 'bg-white text-ink hover:bg-white/90' : 'bg-kiwiBlue text-white hover:bg-kiwiBlue-deep'
              }`}
            >
              Enquire
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className={`-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${textTone}`}
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* ── Mega-menu ── fade + 8px slide, 200ms */}
        <AnimatePresence>
          {megaOpen && (
            <m.div
              id={megaId}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onMouseEnter={openMega}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_30px_60px_-30px_rgba(20,20,20,0.35)] lg:block"
            >
              <div className="mx-auto grid max-w-content grid-cols-12 gap-10 px-8 py-10">
                <div className="col-span-5">
                  <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">Collection</p>
                  <ul className="divide-y divide-line border-y border-line">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          to={c.href}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center justify-between py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-kiwiBlue"
                        >
                          <span>
                            <span className="font-display text-xl">{c.label}</span>
                            {c.note && <span className="ml-2 text-sm text-kiwiBlue">— {c.note}</span>}
                          </span>
                          <span className="flex items-center gap-3">
                            {!c.live && <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Explore</span>}
                            <ArrowRight aria-hidden className="h-4 w-4 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" strokeWidth={1.5} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-3 self-end pb-2">
                  <p className="font-display text-2xl font-light leading-snug">
                    Fifteen one-piece closets, each shaped with research-driven precision.
                  </p>
                  <Link
                    to="/collection"
                    onClick={() => setMegaOpen(false)}
                    className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-kiwiBlue hover:underline"
                  >
                    View the Signature Collection <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
                <Link
                  to="/collection"
                  onClick={() => setMegaOpen(false)}
                  className="group relative col-span-4 block overflow-hidden rounded-[20px]"
                >
                  <SmartImage
                    image={featuredImage}
                    alt={productAlt(featured)}
                    ratio="4 / 3"
                    sizes="400px"
                    zoomMs={600}
                    imgClassName="group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                    objectPosition="50% 45%"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 p-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">Featured · {featured.code}</p>
                    <p className="font-display text-2xl">{featured.name}</p>
                  </div>
                </Link>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSectionClick={onSectionClick} />
    </>
  )
}

function MobileDrawer({
  open,
  onClose,
  onSectionClick,
}: {
  open: boolean
  onClose: () => void
  onSectionClick: (hash: string) => (e: MouseEvent) => void
}) {
  const [collectionOpen, setCollectionOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (open) closeRef.current?.focus()
    else setCollectionOpen(false)
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-porcelain lg:hidden"
          data-lenis-prevent
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
            <Link to="/" onClick={onClose} aria-label="Kiwi Sanitaryware — home">
              <Logo className="h-9 w-auto" />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <m.nav
            aria-label="Mobile"
            className="flex-1 px-5 pb-28 pt-4 sm:px-8"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.12, ease: 'easeOut' }}
          >
            <ul className="divide-y divide-line border-y border-line">
              <li>
                <button
                  type="button"
                  aria-expanded={collectionOpen}
                  aria-controls={panelId}
                  onClick={() => setCollectionOpen((o) => !o)}
                  className="flex w-full items-center justify-between py-5 font-display text-3xl font-light"
                >
                  Collection
                  <ChevronDown aria-hidden className={`h-6 w-6 transition-transform duration-300 ${collectionOpen ? 'rotate-180' : ''}`} strokeWidth={1.25} />
                </button>
                <AnimatePresence initial={false}>
                  {collectionOpen && (
                    <m.ul
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link to={c.href} onClick={onClose} className="flex items-center justify-between py-3 pl-1 text-[16px]">
                            <span>
                              {c.label}
                              {c.note && <span className="block text-sm text-kiwiBlue">{c.note}</span>}
                            </span>
                            <ArrowRight aria-hidden className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
                          </Link>
                        </li>
                      ))}
                      <li className="h-3" aria-hidden />
                    </m.ul>
                  )}
                </AnimatePresence>
              </li>
              {sectionLinks.map((l) => (
                <li key={l.hash}>
                  <a href={`/${l.hash}`} onClick={onSectionClick(l.hash)} className="block py-5 font-display text-3xl font-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-8 grid grid-cols-2 gap-3 text-[13px] font-medium">
              <li>
                <a href="/#dealers" onClick={onSectionClick('#dealers')} className="flex items-center gap-2 rounded-2xl bg-softGrey px-4 py-3.5">
                  <MapPin aria-hidden className="h-4 w-4" strokeWidth={1.75} /> Find a Dealer
                </a>
              </li>
              <li>
                <a href="/#enquiry" onClick={onSectionClick('#enquiry')} className="flex items-center gap-2 rounded-2xl bg-softGrey px-4 py-3.5">
                  <MessageSquareText aria-hidden className="h-4 w-4" strokeWidth={1.75} /> Product Enquiry
                </a>
              </li>
              <li>
                <a href={CATALOGUE_URL} download className="flex items-center gap-2 rounded-2xl bg-softGrey px-4 py-3.5">
                  <Download aria-hidden className="h-4 w-4" strokeWidth={1.75} /> Catalogue
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl bg-softGrey px-4 py-3.5">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-8 flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Market</span>
              <MarketToggle tone="dark" />
            </div>
          </m.nav>
        </m.div>
      )}
    </AnimatePresence>
  )
}
