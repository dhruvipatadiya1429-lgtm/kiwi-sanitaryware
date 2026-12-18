import { Droplets, Factory, Route, Waves, type LucideIcon } from 'lucide-react'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import CountUp from '../components/CountUp'
import FlushAnimation from '../components/FlushAnimation'
import { findImage } from '../lib/images'

/** Optional real video from Kiwi: drop it in src/assets/engineering/how-it-works.mp4 and it replaces the animation. */
const videos = import.meta.glob('/src/assets/engineering/how-it-works.mp4', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const flushVideo = videos['/src/assets/engineering/how-it-works.mp4']
const diagram = findImage('site/how-it-works')
const diagramAlt =
  'Cross-section diagram of a Kiwi one-piece closet showing water tank, inlet, 4D flush, toilet bowl, water surface area, siphon, trapway and outlet'

const features: { icon: LucideIcon; title: string; line: string }[] = [
  { icon: Waves, title: 'Rimless Wash-Down & 4D Flush', line: 'Powerful, hygienic flushing.' },
  { icon: Route, title: 'Full Trapway, Fewer Clogs', line: 'A computer-designed full trapway.' },
  { icon: Droplets, title: 'Easy-Clean Skirted Design', line: 'Large water surface, smooth skirt.' },
  { icon: Factory, title: 'Modern Ceramics, Made in Bharat', line: 'Precision manufacturing.' },
]

export default function Engineering() {
  return (
    <Section id="engineering" tone="sage" labelledBy="engineering-heading" className="relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-5">
            <Eyebrow className="text-white/80">Engineering</Eyebrow>
            <h2 id="engineering-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-6xl">
              Engineered for Everyday Life.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/85">
              What sits beneath the glaze matters as much as the silhouette. Here is how a Kiwi one-piece closet moves
              water.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <figure className="rounded-[24px] bg-white p-4 sm:p-6">
              {flushVideo ? (
                <video
                  src={flushVideo}
                  poster={diagram?.fallback}
                  controls
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={diagramAlt}
                  className="aspect-[1167/898] w-full rounded-xl bg-white object-contain"
                />
              ) : (
                <FlushAnimation image={diagram} alt={diagramAlt} />
              )}
              <figcaption className="mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-soft">
                How it works — cross-section
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <RevealGroup as="ul" className="mt-10 grid gap-px overflow-hidden rounded-[20px] bg-white/15 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, line }, i) => (
            <RevealItem as="li" key={title} className="bg-sage-deep p-5 md:p-8">
              <div className="flex items-center justify-between">
                <Icon aria-hidden className="h-7 w-7 text-white md:h-8 md:w-8" strokeWidth={1.1} />
                <CountUp to={i + 1} className="font-display text-sm text-white/60" />
              </div>
              <h3 className="mt-4 font-display text-xl font-light leading-tight md:mt-8 md:text-2xl">{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/80">{line}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
