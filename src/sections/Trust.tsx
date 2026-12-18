import { Container, Eyebrow, Section } from '../components/Layout'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import CountUp from '../components/CountUp'
import { imagesIn } from '../lib/images'

const pillars = [
  { title: 'Made in Bharat', line: 'Designed and manufactured in India.' },
  { title: 'Modern ceramics R&D', line: 'Research-driven development and precision manufacturing.' },
  { title: 'Domestic + export supply', line: 'Fair pricing across domestic and international markets.' },
  { title: 'Dealer & distributor partnerships', line: 'Long-term, profitable partnerships with our trade network.' },
]

/**
 * Certification logos: ONLY files Kiwi has supplied, placed in src/assets/certifications/.
 * Nothing renders until a file exists. File name → alt text ("bis-isi.png" → "BIS ISI certification").
 */
const certifications = imagesIn('certifications')
const certAlt = (name: string) =>
  `${name
    .split(/[-_\s]+/)
    .map((w) => (w.length <= 4 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ')} certification`

export default function Trust() {
  return (
    <Section tone="white" labelledBy="trust-heading" className="hidden md:block">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <Eyebrow className="text-kiwiBlue">Trust &amp; credentials</Eyebrow>
            <h2 id="trust-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-5xl">
              Made in Bharat. Built for the long term.
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="grid gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2 md:col-span-8">
            {pillars.map((p, i) => (
              <RevealItem as="li" key={p.title} className="bg-white p-6 md:p-8">
                <CountUp to={i + 1} className="font-display text-sm text-kiwiBlue" />
                <h3 className="mt-6 font-display text-2xl font-light leading-tight">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{p.line}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {certifications.length > 0 && (
          <Reveal className="mt-14 border-t border-line pt-10">
            <h3 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">Certifications</h3>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
              {certifications.map((c) => (
                <li key={c.key}>
                  <picture>
                    <source type="image/webp" srcSet={c.srcSet} sizes="160px" />
                    <img src={c.fallback} alt={certAlt(c.name)} loading="lazy" decoding="async" className="h-14 w-auto object-contain md:h-16" />
                  </picture>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </Container>
    </Section>
  )
}
