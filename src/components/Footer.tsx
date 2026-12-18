import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CATALOGUE_URL, EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE, phoneHref, whatsappLink } from '../config'
import { categories } from '../data/categories'
import { useSmoothScroll } from '../lib/SmoothScroll'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons'
import CurveDivider from './CurveDivider'
import Logo from './Logo'

export default function Footer() {
  const { goTo } = useSmoothScroll()
  const section = (hash: string) => (e: MouseEvent) => {
    e.preventDefault()
    goTo(hash)
  }

  return (
    <footer className="relative bg-ink text-white">
      <CurveDivider className="absolute inset-x-0 top-0 opacity-70" />
      <h2 className="sr-only">Site footer</h2>
      <div className="mx-auto max-w-content px-5 pb-28 pt-20 sm:px-8 md:pb-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="light" className="h-12 w-auto" />
            <p className="mt-6 max-w-xs font-display text-2xl font-light leading-snug text-white/90">Art In Every Curve.</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.35fr)] md:col-span-8 md:gap-6 lg:gap-10">
            <Col title="Explore" className="hidden sm:block">
              {categories.map((c) => (
                <FLink key={c.slug} to={c.href}>
                  {c.live ? 'Signature Collection' : c.label}
                </FLink>
              ))}
            </Col>
            <Col title="Company" className="hidden sm:block">
              <FLink href="/#about" onClick={section('#about')}>About</FLink>
              <FLink href="/#engineering" onClick={section('#engineering')}>Engineering</FLink>
              <FLink href="/#dealers" onClick={section('#dealers')}>Dealers</FLink>
              <FLink href="/#enquiry" onClick={section('#enquiry')}>Become a Dealer</FLink>
            </Col>
            <Col title="Support">
              <FLink href="/#enquiry" onClick={section('#enquiry')}>Product Enquiry</FLink>
              <FLink href={CATALOGUE_URL} download>Download Catalogue</FLink>
              <FLink href="/#dealers" onClick={section('#dealers')}>Find a Dealer</FLink>
              <FLink href={whatsappLink()} external>WhatsApp</FLink>
            </Col>
            <Col title="Connect" className="col-span-2 sm:col-span-1">
              <FLink href={`mailto:${EMAIL}`}>
                <span className="text-[13px]">{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</span>
              </FLink>
              {phoneHref() && <FLink href={phoneHref()!}>{PHONE}</FLink>}
              <li className="flex flex-wrap gap-3 pt-2">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-ink">
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-ink">
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-ink">
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              </li>
            </Col>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 text-[12px] text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Logo tone="light" markOnly className="h-6 w-auto" title="Kiwi" />
            <span className="font-semibold uppercase tracking-[0.22em] text-white/80">Made in Bharat</span>
            <span>© {new Date().getFullYear()} Kiwi Sanitaryware™. All rights reserved.</span>
          </div>
          <div className="flex gap-6 md:pr-20">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Col({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">{title}</h3>
      <ul className="space-y-0 text-[14px] text-white/85 md:space-y-3">{children}</ul>
    </div>
  )
}

function FLink({
  children,
  to,
  href,
  onClick,
  external,
  download,
}: {
  children: ReactNode
  to?: string
  href?: string
  onClick?: (e: MouseEvent) => void
  external?: boolean
  download?: boolean
}) {
  const cls = 'transition-colors hover:text-white hover:underline underline-offset-4'
  return (
    <li>
      {to ? (
        <Link to={to} className={cls}>{children}</Link>
      ) : (
        <a href={href} onClick={onClick} download={download || undefined} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )}
    </li>
  )
}
