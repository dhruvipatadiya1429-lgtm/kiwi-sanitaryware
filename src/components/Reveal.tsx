import { m } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { inView, reveal, stagger } from '../lib/motion'

type Props = { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'article' | 'header' }

/** Fades + rises 32px once, at 15% in view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: Props) {
  const M = m[as] as ElementType
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={reveal}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </M>
  )
}

/** Parent for staggered grids (70ms per child). Children should be <RevealItem>. */
export function RevealGroup({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'ul'
}) {
  const M = m[as] as ElementType
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={inView} variants={stagger()}>
      {children}
    </M>
  )
}

export function RevealItem({ children, className, as = 'div' }: Props) {
  const M = m[as] as ElementType
  return (
    <M className={className} variants={reveal}>
      {children}
    </M>
  )
}
