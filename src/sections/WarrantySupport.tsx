import { Mail, ShieldCheck, Wrench } from 'lucide-react'
import { WhatsAppIcon } from '../components/BrandIcons'
import Button from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import { EMAIL, WARRANTY_TEXT, isSet, whatsappLink } from '../config'

const serviceMail = `mailto:${EMAIL}?subject=${encodeURIComponent('Service request')}&body=${encodeURIComponent(
  'Model (e.g. K 104X):\nCity:\nWhat needs attention:\n\n(Please attach a photo if you can.)',
)}`

export default function WarrantySupport() {
  // WARRANTY_TEXT is client input (src/config.ts). Empty → that card is simply left out.
  const items = [
    isSet(WARRANTY_TEXT) && { icon: ShieldCheck, title: 'Product warranty', body: WARRANTY_TEXT },
    {
      icon: Wrench,
      title: 'Installation guidance',
      body: 'Share your model and trap distance (S-Trap 100 / 225 / 300 mm or P-Trap 180 mm) and our team will guide you or your plumber on fitting.',
    },
    {
      icon: Mail,
      title: 'Raise a service request',
      body: 'Message us on WhatsApp or email with your model number, city and a photo. Our team will take it from there.',
    },
  ].filter(Boolean) as { icon: typeof Mail; title: string; body: string }[]

  return (
    <Section tone="porcelain" labelledBy="support-heading" className="hidden md:block">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <Eyebrow className="text-kiwiBlue">{items.length === 3 ? 'Warranty & support' : 'Support'}</Eyebrow>
            <h2 id="support-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-5xl">
              Here after the sale, too.
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <Button href={whatsappLink('Hi Kiwi Sanitaryware, I would like to raise a service request. Model: ')} icon={null}>
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </span>
              </Button>
              <Button href={serviceMail} variant="dark" icon={Mail}>
                Email us
              </Button>
            </div>
          </Reveal>
          <RevealGroup as="ul" className={`grid gap-px overflow-hidden rounded-[20px] bg-line md:col-span-8 ${items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {items.map(({ icon: Icon, title, body }) => (
              <RevealItem as="li" key={title} className="bg-porcelain p-6 md:p-8">
                <Icon aria-hidden className="h-7 w-7 text-kiwiBlue" strokeWidth={1.25} />
                <h3 className="mt-6 font-display text-2xl font-light leading-tight">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  )
}
