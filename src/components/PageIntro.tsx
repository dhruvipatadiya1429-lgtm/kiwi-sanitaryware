import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CurveDivider from './CurveDivider'
import { Container } from './Layout'
import { Reveal } from './Reveal'

type Crumb = { label: string; to?: string }

/** Top-of-page header for inner pages (sits under the solid header). */
export default function PageIntro({ crumbs, eyebrow, title, children }: { crumbs: Crumb[]; eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="bg-porcelain pt-28 md:pt-40">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-ink-soft">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.to ? <Link to={c.to} className="hover:text-ink hover:underline">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          {eyebrow && <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-kiwiBlue">{eyebrow}</p>}
          <h1 className="max-w-4xl font-display text-5xl font-light leading-[1] tracking-[-0.02em] md:text-7xl">{title}</h1>
          {children}
        </Reveal>
      </Container>
      <CurveDivider className="mt-10 md:mt-14" />
    </div>
  )
}
