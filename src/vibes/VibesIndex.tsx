import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { pad, useVibeMeta, VIBES } from './shared'

const LOOKS = [
  // a small swatch of each concept's palette, so the client can compare at a glance
  { bg: 'bg-porcelain', fg: 'text-ink', swatch: ['#F7F7F4', '#141414', '#78866B'], hint: 'Arch reveal · horizontal exhibition · words that light up' },
  { bg: 'bg-[#0B1A2A]', fg: 'text-white', swatch: ['#0B1A2A', '#5AA9F0', '#DCE8F5'], hint: 'Live crosshair · model comparator · trap finder' },
  { bg: 'bg-sage-deep', fg: 'text-white', swatch: ['#566350', '#E4E8DF', '#1C6CB5'], hint: 'Liquid hero · ripples · two-tap closet finder' },
]

export default function VibesIndex() {
  useVibeMeta('Three concepts')
  return (
    <div className="min-h-screen bg-porcelain px-5 pb-24 pt-10 text-ink sm:px-8 md:pt-14">
      <div className="mx-auto max-w-content">
        <div className="flex items-center justify-between">
          <Logo className="h-9 w-auto md:h-11" />
          <Link to="/" className="font-mono text-[12px] uppercase tracking-[0.12em] underline underline-offset-4">
            Current website
          </Link>
        </div>
        <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">Design directions · for review</p>
        <h1 className="mt-4 max-w-3xl font-display text-[44px] font-light leading-[1.02] tracking-[-0.02em] md:text-[76px]">
          Three ways Kiwi could feel.
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">
          Same products, same words, three different personalities. Open each one, scroll all the way down, and try the
          interactive parts.
        </p>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {VIBES.map((v, i) => (
            <m.li
              key={v.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/vibes/${v.slug}`}
                className={`group flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5 ${LOOKS[i].bg} ${LOOKS[i].fg}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[12px] tracking-[0.12em] opacity-70">CONCEPT {pad(i + 1)}</span>
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div>
                  <h2 className="font-display text-[48px] font-light leading-none">{v.name}</h2>
                  <p className="mt-3 text-[16px] leading-snug opacity-85">{v.line}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] opacity-70">{LOOKS[i].hint}</p>
                  <div className="mt-6 flex gap-2" aria-hidden>
                    {LOOKS[i].swatch.map((c) => (
                      <span key={c} className="h-6 w-6 rounded-full ring-1 ring-black/10" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </Link>
            </m.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
