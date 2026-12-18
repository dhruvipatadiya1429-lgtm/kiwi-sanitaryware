import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Picture } from '../lib/images'
import SmartImage from './SmartImage'

/**
 * Kiwi's own cross-section diagram, animated step by step (CSS only, ~10s loop):
 * tank empties → 4D flush jets → siphon + full trapway → tank refills.
 * All coordinates are in the diagram's own pixel space (1167 × 898), so the overlay lines up at any size.
 * Plays only while on screen; pausable; static under prefers-reduced-motion.
 */
export const FLUSH_STEPS = [
  { title: 'Tank releases water', line: 'Pressing the flush opens the tank and water drops through the inlet.' },
  { title: '4D flush sweeps the bowl', line: 'Water runs through the rim channel and jets around the bowl.' },
  { title: 'Siphon and full trapway', line: 'The siphon pulls water through the full trapway to the outlet.' },
  { title: 'Tank refills, bowl resets', line: 'The tank refills and the bowl returns to its water surface level.' },
]

// Label dots from the diagram, pulsed while their step is active
const pulses: { x: number; y: number; step: number }[] = [
  { x: 243, y: 190, step: 1 }, // water tank
  { x: 190, y: 436, step: 1 }, // inlet
  { x: 513, y: 610, step: 2 }, // 4D flush
  { x: 748, y: 531, step: 2 }, // toilet bowl
  { x: 543, y: 719, step: 3 }, // siphon
  { x: 197, y: 601, step: 3 }, // trapway
  { x: 279, y: 820, step: 3 }, // outlet
  { x: 243, y: 190, step: 4 }, // water tank
  { x: 600, y: 626, step: 4 }, // water surface area
]

export default function FlushAnimation({ image, alt }: { image?: Picture; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const playing = inView && !paused

  return (
    <div ref={ref} className={`flush ${playing ? 'flush--playing' : ''}`}>
      <div className="relative">
        <SmartImage
          image={image}
          sizes="(min-width: 768px) 55vw, 100vw"
          alt={alt}
          ratio="1167 / 898"
          imgClassName="!object-contain"
          tone="light"
          className="!bg-white"
        />
        <svg aria-hidden viewBox="0 0 1167 898" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="flush-tank-empty" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#67686a" />
              <stop offset="0.15" stopColor="#737476" />
              <stop offset="0.4" stopColor="#7b7b7d" />
              <stop offset="0.85" stopColor="#7a7b7c" />
              <stop offset="1" stopColor="#737476" />
            </linearGradient>
          </defs>

          {/* 1 + 4: tank level falls, then refills */}
          <rect className="flush-tank" x="106" y="157" width="156" height="281" fill="url(#flush-tank-empty)" />

          {/* 1 → 2: water from the inlet along the rim channel and out of the 4D jets into the bowl */}
          <path
            className="flush-flow flush-rim"
            d="M190 440 L190 468 Q192 482 240 482 L470 488 L700 494 Q770 500 745 525 L680 566"
          />
          {/* 2: swirl in the bowl */}
          <ellipse className="flush-flow flush-swirl" cx="500" cy="658" rx="44" ry="13" />
          {/* 3: siphon → trapway → outlet, following the diagram's arrows */}
          <path
            className="flush-flow flush-trap"
            d="M540 716 L455 707 L395 693 L335 660 L285 618 L240 592 L205 592 Q172 602 170 640 L190 690 L235 740 L270 812"
          />

          {pulses.map((p, i) => (
            <circle key={i} className={`flush-pulse flush-pulse--${p.step}`} cx={p.x} cy={p.y} r="10" />
          ))}
        </svg>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <ol className="grid flex-1 gap-2 sm:grid-cols-2">
          {FLUSH_STEPS.map((s, i) => (
            <li key={s.title} className={`flush-step flush-step--${i + 1} flex gap-3 rounded-xl px-3 py-2 text-ink`}>
              <span className="font-display text-sm text-kiwiBlue">0{i + 1}</span>
              <span>
                <span className="block text-[14px] font-semibold leading-snug">{s.title}</span>
                <span className="block text-[13px] leading-snug text-ink-soft">{s.line}</span>
              </span>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'Play the flush animation' : 'Pause the flush animation'}
          className="flush-toggle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:border-ink"
        >
          {paused ? <Play className="h-4 w-4" strokeWidth={2} /> : <Pause className="h-4 w-4" strokeWidth={2} />}
        </button>
      </div>
      <div aria-hidden className="mt-3 h-[2px] overflow-hidden rounded-full bg-line">
        <div className="flush-progress h-full origin-left bg-kiwiBlue" />
      </div>
    </div>
  )
}
