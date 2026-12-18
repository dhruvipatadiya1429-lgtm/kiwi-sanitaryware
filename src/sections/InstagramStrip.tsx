import { FacebookIcon, InstagramIcon } from '../components/BrandIcons'
import { Container, Section } from '../components/Layout'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config'
import { imagesIn } from '../lib/images'

/** Real post images from src/assets/social/ (first six). No images → section hidden. */
const posts = imagesIn('social').slice(0, 6)
const mdCols = ['', 'md:grid-cols-1', 'md:grid-cols-2', 'md:grid-cols-3', 'md:grid-cols-4', 'md:grid-cols-5', 'md:grid-cols-6']

export default function InstagramStrip() {
  if (posts.length === 0) return null
  return (
    <Section tone="white" labelledBy="instagram-heading">
      <Container>
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-kiwiBlue">Social</p>
            <h2 id="instagram-heading" className="font-display text-3xl font-light tracking-[-0.01em] md:text-5xl">
              Follow{' '}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-[6px] hover:text-kiwiBlue">
                @{INSTAGRAM_HANDLE}
              </a>
            </h2>
          </div>
          <div className="flex gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Kiwi Sanitaryware on Instagram" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white">
              <InstagramIcon />
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Kiwi Sanitaryware on Facebook" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white">
              <FacebookIcon />
            </a>
          </div>
        </Reveal>

        <RevealGroup as="ul" className={`grid grid-cols-3 gap-2 sm:gap-3 ${mdCols[posts.length]}`}>
          {posts.map((p, i) => (
            <RevealItem as="li" key={p.key}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl">
                <SmartImage
                  image={p}
                  alt={`Kiwi Sanitaryware on Instagram, post ${i + 1}`}
                  ratio="1 / 1"
                  sizes="(min-width: 768px) 16vw, 33vw"
                  imgClassName="motion-safe:group-hover:scale-105"
                  zoomMs={500}
                />
                <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink/0 text-white opacity-0 transition-all duration-300 group-hover:bg-ink/40 group-hover:opacity-100">
                  <InstagramIcon className="h-6 w-6" />
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
