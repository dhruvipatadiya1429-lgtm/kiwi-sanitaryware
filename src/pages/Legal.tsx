import type { ReactNode } from 'react'
import { Container, Section } from '../components/Layout'
import PageIntro from '../components/PageIntro'
import { EMAIL, SITE_URL } from '../config'
import { usePageTitle } from '../hooks/usePageTitle'

/**
 * Plain-language policies describing what THIS website actually does.
 * ⚠ Have Kiwi's legal advisor review before launch.
 */
const UPDATED = '18 December 2026'

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms of Use'
  usePageTitle(title)
  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', to: '/' }, { label: title }]} title={title}>
        <p className="mt-6 text-[13px] text-ink-soft">Last updated {UPDATED}</p>
      </PageIntro>
      <Section className="!pt-4">
        <Container>
          <div className="max-w-2xl space-y-8 text-[16px] leading-relaxed text-ink-soft">{kind === 'privacy' ? <Privacy /> : <Terms />}</div>
        </Container>
      </Section>
    </>
  )
}

const H = ({ children }: { children: ReactNode }) => <h2 className="font-display text-2xl font-light text-ink">{children}</h2>

function Privacy() {
  return (
    <>
      <div>
        <H>What we collect</H>
        <p className="mt-3">
          When you send an enquiry, we receive the details you enter: name, business or firm, city, phone, email, your message, the subject you chose and whether you selected the India or Export market. We do not use
          advertising trackers on this website.
        </p>
      </div>
      <div>
        <H>How we use it</H>
        <p className="mt-3">Only to respond to your enquiry, connect you with an authorized dealer, or follow up on a service request. We do not sell your details.</p>
      </div>
      <div>
        <H>Services involved</H>
        <p className="mt-3">
          Enquiries are delivered to our team by email through a form service. WhatsApp links open WhatsApp, which handles your messages under its own privacy policy. Fonts are loaded from Google Fonts. Your India / Export
          choice is remembered in your browser only.
        </p>
      </div>
      <div>
        <H>Your choices</H>
        <p className="mt-3">
          To see, correct or delete the details you sent us, write to{' '}
          <a className="text-kiwiBlue underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      </div>
    </>
  )
}

function Terms() {
  return (
    <>
      <div>
        <H>About this website</H>
        <p className="mt-3">{SITE_URL.replace(/^https?:\/\//, '')} is operated by Kiwi Sanitaryware to present its products and receive enquiries.</p>
      </div>
      <div>
        <H>Product information</H>
        <p className="mt-3">
          Sizes, trap options and images are provided for guidance. Please confirm the exact specification for your site with our team or an authorized dealer before purchase and installation.
        </p>
      </div>
      <div>
        <H>Brand and content</H>
        <p className="mt-3">The Kiwi name, logo, photography and text on this site belong to Kiwi Sanitaryware and may not be reused without permission.</p>
      </div>
      <div>
        <H>Contact</H>
        <p className="mt-3">
          Questions about these terms:{' '}
          <a className="text-kiwiBlue underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      </div>
    </>
  )
}
