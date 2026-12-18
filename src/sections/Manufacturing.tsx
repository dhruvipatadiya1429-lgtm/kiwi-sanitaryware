import { TextLink } from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Parallax } from '../components/ParallaxImage'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { imagesIn } from '../lib/images'
import { useSmoothScroll } from '../lib/SmoothScroll'

const principles = [
  'Research-driven, precision manufacturing',
  'Fair pricing across domestic and international markets',
  'Long-term dealer and distributor partnerships',
]

/** First photo in src/assets/about/. None → full-width text layout. */
const aboutImage = imagesIn('about')[0]

export default function Manufacturing() {
  const { goTo } = useSmoothScroll()
  const discover = (
    <TextLink
      href="/#engineering"
      onClick={(e) => {
        e.preventDefault()
        goTo('#engineering')
      }}
    >
      Discover Our Craft
    </TextLink>
  )
  const heading = (
    <h2 id="about-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-5xl">
      Crafted in Modern Ceramics — Made in Bharat.
    </h2>
  )
  const intro =
    'Kiwi Sanitaryware is driven by research and precision manufacturing, with deep expertise in modern ceramics. Our designers and technical specialists shape every silhouette, proportion and surface for discerning homeowners and architects.'
  const vision = 'Looking ahead to 2028, our vision is to be a widely trusted name in bathroom solutions.'

  if (!aboutImage) {
    // ── Full-width editorial text layout ──
    return (
      <Section id="about" labelledBy="about-heading">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <Reveal className="md:col-span-6">
              <Eyebrow className="text-kiwiBlue">About Kiwi</Eyebrow>
              <h2 id="about-heading" className="font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] md:text-6xl lg:text-7xl">
                Crafted in Modern Ceramics — Made in Bharat.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 md:pt-12">
              <p className="text-[17px] leading-relaxed text-ink-soft">{intro}</p>
              <div className="mt-8">{discover}</div>
            </Reveal>
          </div>
          <RevealGroup as="ul" className="mt-14 hidden gap-px overflow-hidden rounded-[20px] bg-line md:mt-20 md:grid md:grid-cols-3">
            {principles.map((p, i) => (
              <RevealItem as="li" key={p} className="bg-porcelain p-6 md:p-8">
                <span className="font-display text-sm text-kiwiBlue tabular-nums">0{i + 1}</span>
                <p className="mt-6 font-display text-2xl font-light leading-snug">{p}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-14 hidden md:mt-20 md:block">
            <blockquote className="mx-auto max-w-4xl border-t border-sage pt-10 text-center font-display text-2xl font-light leading-snug text-ink md:text-4xl">
              {vision}
            </blockquote>
          </Reveal>
        </Container>
      </Section>
    )
  }

  // ── Image + text layout (when a photo is supplied) ──
  return (
    <Section id="about" labelledBy="about-heading">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-6">
            <Parallax className="aspect-[4/5] rounded-[24px]">
              <SmartImage image={aboutImage} alt="Kiwi Sanitaryware ceramic manufacturing in India" className="h-full w-full" sizes="(min-width: 768px) 50vw, 100vw" />
            </Parallax>
          </Reveal>
          <div className="md:col-span-6 md:pl-6 lg:col-span-5 lg:col-start-8 lg:pl-0">
            <Reveal>
              <Eyebrow className="text-kiwiBlue">About Kiwi</Eyebrow>
              {heading}
              <p className="mt-6 text-[16px] leading-relaxed text-ink-soft">{intro}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {principles.map((p, i) => (
                  <li key={p} className="flex items-baseline gap-5 py-4 text-[15px]">
                    <span className="font-display text-sm text-kiwiBlue tabular-nums">0{i + 1}</span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <blockquote className="mt-8 border-l-2 border-sage pl-5 font-display text-xl font-light leading-snug text-ink">{vision}</blockquote>
              <div className="mt-9">{discover}</div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
