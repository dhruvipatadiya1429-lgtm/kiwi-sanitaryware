import { m, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery'

/**
 * Moves its child ~12% vertically across the scroll range (−6% → +6%).
 * The child is oversized so its edges never show. Off below 768px and for
 * reduced-motion users.
 */
export function Parallax({ children, className = '', amount = 6, clip = true }: { children: ReactNode; className?: string; amount?: number; clip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  // Both hooks must run on every render (no short-circuit), or React loses hook order.
  const isDesktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const enabled = isDesktop && !reduced
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <div ref={ref} className={`relative ${clip ? 'overflow-hidden' : ''} ${className}`}>
      <m.div className={clip ? 'absolute inset-x-0 -inset-y-[7%]' : ''} style={enabled ? { y } : undefined}>
        {children}
      </m.div>
    </div>
  )
}
