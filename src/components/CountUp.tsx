import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

/** Counts from 0 to `to` once in view. Reduced motion: shows the final value. */
export default function CountUp({ to, pad = 2, duration = 1.1, className = '' }: { to: number; pad?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(reduced ? to : 0)

  useEffect(() => {
    if (!inView) return
    if (reduced) return setValue(to)
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduced, to, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{String(to).padStart(pad, '0')}</span>
      <span aria-hidden>{String(value).padStart(pad, '0')}</span>
    </span>
  )
}
