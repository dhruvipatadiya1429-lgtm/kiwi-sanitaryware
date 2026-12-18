import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>
}

const tones = {
  porcelain: 'bg-porcelain text-ink',
  white: 'bg-white text-ink',
  sage: 'bg-sage-deep text-white',
  ink: 'bg-ink text-white',
} as const

type SectionProps = {
  id?: string
  tone?: keyof typeof tones
  className?: string
  children: ReactNode
  labelledBy?: string
}

/** Vertical rhythm: 56px mobile / 96px desktop */
export function Section({ id, tone = 'porcelain', className = '', children, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-section-sm md:py-section ${tones[tone]} ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] ${className}`}>{children}</p>
  )
}
