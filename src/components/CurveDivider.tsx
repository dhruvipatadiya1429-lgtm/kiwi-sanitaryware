import { m } from 'framer-motion'

/** Signature motif: a thin, flowing kiwiBlue curve that draws itself once in view. */
/** tight: crops the SVG's empty top band so it sits flush against the section above. */
export default function CurveDivider({ className = '', flip = false, tight = false }: { className?: string; flip?: boolean; tight?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none w-full overflow-hidden ${className}`}>
      <svg
        viewBox={tight ? '0 12 1440 62' : '0 0 1440 80'}
        preserveAspectRatio="none"
        className={`block w-full ${tight ? 'h-8 md:h-12' : 'h-10 md:h-16'} ${flip ? '-scale-x-100' : ''}`}
      >
        <m.path
          d="M0 52 C 180 52, 260 14, 470 22 S 760 70, 980 48 S 1290 10, 1440 30"
          fill="none"
          stroke="#1C6CB5"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ pathLength: { duration: 1.6, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.4 } }}
        />
      </svg>
    </div>
  )
}
