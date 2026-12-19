import { useId, useRef } from 'react'
import { m, useInView, useReducedMotion } from 'framer-motion'

/**
 * Signature motif: a thin kiwiBlue line that moves like water.
 * - Draws itself in from left to right when it first scrolls into view.
 * - Then keeps flowing: the main wave drifts left, a fainter echo wave drifts right,
 *   and every few seconds a swell of light runs along the line.
 * - Animations only run while the divider is on screen (saves battery on phones).
 * - Reduced motion: a still line, no drawing, no flow (see .curve rules in index.css).
 * tight: crops the SVG's empty top band so it sits flush against the section above.
 */

/** A smooth sine-like wave from x=from to x=to, built from alternating quadratic arcs. */
function wave(from: number, to: number, period: number, centre: number, amp: number) {
  const half = period / 2
  let d = `M${from} ${centre} Q${from + period / 4} ${centre - 2 * amp} ${from + half} ${centre}`
  for (let x = from + period; x <= to; x += half) d += ` T${x} ${centre}`
  return d
}

// Both waves repeat every 1440 units, so sliding them 1440 sideways loops with no visible jump.
const MAIN = wave(0, 2880, 720, 44, 14)
const ECHO = wave(-1440, 1440, 480, 48, 7)

export default function CurveDivider({ className = '', flip = false, tight = false }: { className?: string; flip?: boolean; tight?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const live = useInView(ref, { margin: '80px 0px' })
  const still = useReducedMotion()

  return (
    <m.div
      ref={ref}
      aria-hidden
      className={`curve pointer-events-none w-full overflow-hidden ${live ? 'is-live' : ''} ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <svg
        viewBox={tight ? '0 12 1440 62' : '0 0 1440 80'}
        preserveAspectRatio="none"
        className={`block w-full ${tight ? 'h-8 md:h-12' : 'h-10 md:h-16'} ${flip ? '-scale-x-100' : ''}`}
      >
        <defs>
          <clipPath id={`${id}-draw`}>
            <m.rect
              x="0"
              y="0"
              height="100"
              variants={{ hidden: { width: 0 }, show: { width: 1440 } }}
              transition={still ? { duration: 0 } : { duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
            />
          </clipPath>
          <linearGradient id={`${id}-band`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#000" />
            <stop offset="0.5" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id={`${id}-shine`} maskUnits="userSpaceOnUse" x="-600" y="0" width="2640" height="100">
            <rect className="curve-shine" x="0" y="0" width="420" height="100" fill={`url(#${id}-band)`} />
          </mask>
        </defs>

        <g clipPath={`url(#${id}-draw)`} fill="none" stroke="#1C6CB5" vectorEffect="non-scaling-stroke">
          {/* faint echo wave, drifting the other way: gives the line depth, like a ripple underneath */}
          <g className="curve-echo">
            <path d={ECHO} strokeWidth="1" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
          </g>
          {/* main wave */}
          <g className="curve-flow">
            <path d={MAIN} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          </g>
          {/* swell of light: a thicker copy of the main wave, shown only inside a moving band */}
          <g mask={`url(#${id}-shine)`}>
            <g className="curve-flow">
              <path d={MAIN} strokeWidth="9" strokeOpacity="0.12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={MAIN} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          </g>
        </g>
      </svg>
    </m.div>
  )
}
