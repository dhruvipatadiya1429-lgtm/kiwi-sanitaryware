import { Download } from 'lucide-react'
import Button from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Parallax } from '../components/ParallaxImage'
import { Reveal } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { CATALOGUE_SIZE_LABEL, CATALOGUE_URL } from '../config'
import { findImage } from '../lib/images'

const cover = findImage('site/catalogue-cover')

export default function Catalogue() {
  return (
    <Section labelledBy="catalogue-heading" className="hidden overflow-hidden md:block">
      <Container>
        <div className="grid items-center gap-10 rounded-[28px] bg-softGrey px-6 py-10 sm:px-10 md:grid-cols-12 md:gap-12 md:px-14 md:py-16">
          <Reveal className="md:col-span-5">
            {/* parallax drift on desktop; the 3D tilt flattens on hover */}
            <Parallax clip={false} amount={6}>
              <a
                href={CATALOGUE_URL}
                download
                aria-label="Download the Signature Collection catalogue (PDF)"
                className="group mx-auto block max-w-[300px] [perspective:1200px] md:max-w-[340px]"
              >
                <div className="relative transition-transform duration-500 ease-out [transform:rotateY(-10deg)_rotateX(2deg)] group-hover:[transform:rotateY(0deg)] motion-reduce:![transform:none]">
                  <SmartImage
                    image={cover}
                    alt="Cover of the Kiwi Signature Collection catalogue — sage green with flowing ceramic wave artwork"
                    ratio="1100 / 1556"
                    sizes="340px"
                    tone="sage"
                    className="rounded-l-sm rounded-r-xl shadow-[0_40px_60px_-30px_rgba(20,20,20,0.55),0_8px_16px_-8px_rgba(20,20,20,0.25)]"
                  />
                  <span aria-hidden className="absolute inset-y-0 left-0 w-3 rounded-l-sm bg-gradient-to-r from-black/25 to-transparent" />
                </div>
              </a>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <Eyebrow className="text-kiwiBlue">Catalogue</Eyebrow>
            <h2 id="catalogue-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-5xl">
              Download the Signature Collection Catalogue
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
              All fifteen one-piece closets with sizes, trap options and flush type, in one document to share with your team or clients.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href={CATALOGUE_URL} download icon={Download}>
                Download (PDF)
              </Button>
              <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-soft">{CATALOGUE_SIZE_LABEL}</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
