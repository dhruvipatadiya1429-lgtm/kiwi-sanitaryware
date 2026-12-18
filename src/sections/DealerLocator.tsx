import { Globe2, MapPin, Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import Button from '../components/Button'
import { Container, Eyebrow, Section } from '../components/Layout'
import { Reveal } from '../components/Reveal'
import { DEALER_REGIONS } from '../config'
import { useSiteState } from '../lib/SiteState'

/**
 * Find a Dealer → opens the enquiry form pre-filled with the city and a
 * "Dealer enquiry" subject. Coverage regions come from DEALER_REGIONS in config.
 */
export default function DealerLocator() {
  const { startEnquiry } = useSiteState()
  const [city, setCity] = useState('')
  const [error, setError] = useState('')

  const onFind = (e: FormEvent) => {
    e.preventDefault()
    const where = city.trim()
    if (where.length < 2) {
      setError('Please enter your city.')
      return
    }
    setError('')
    startEnquiry(`I'm looking for an authorized Kiwi dealer in ${where}.`, { subject: 'Dealer enquiry', city: where })
  }

  return (
    <Section id="dealers" tone="white" labelledBy="dealers-heading">
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-6">
            <Eyebrow className="text-kiwiBlue">Dealers</Eyebrow>
            <h2 id="dealers-heading" className="font-display text-4xl font-light leading-[1.05] tracking-[-0.015em] md:text-5xl">
              Buy From Authorized Kiwi Dealers.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
              Tell us your city and our team will connect you with an authorized Kiwi dealer.
            </p>

            <form onSubmit={onFind} className="mt-8 max-w-lg" role="search" aria-label="Find a dealer" noValidate>
              <label htmlFor="dealer-city" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                Your city
              </label>
              <div
                className={`mt-2 flex items-center gap-2 rounded-full border bg-porcelain py-1.5 pl-5 pr-1.5 transition-colors focus-within:border-kiwiBlue ${
                  error ? 'border-red-600' : 'border-line'
                }`}
              >
                <Search aria-hidden className="h-4 w-4 shrink-0 text-ink-soft" strokeWidth={1.75} />
                <input
                  id="dealer-city"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter your city"
                  autoComplete="address-level2"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'dealer-city-err' : undefined}
                  className="w-0 min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-ink-soft/70"
                />
                <Button type="submit" className="!min-h-[44px] !px-5" icon={null}>
                  Find a Dealer
                </Button>
              </div>
              {error && (
                <p id="dealer-city-err" className="mt-2 pl-5 text-[13px] text-red-700">
                  {error}
                </p>
              )}
            </form>

            <div className="mt-10 border-t border-line pt-8">
              <p className="font-display text-xl font-light">Want to stock Kiwi?</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">We build long-term partnerships with dealers and distributors.</p>
              <div className="mt-5">
                <Button
                  variant="dark"
                  onClick={() =>
                    startEnquiry(`I'm interested in becoming a Kiwi dealer / distributor${city.trim() ? ` in ${city.trim()}` : ''}.`, {
                      subject: 'Become a dealer',
                      city: city.trim() || undefined,
                    })
                  }
                >
                  Become a Dealer
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="hidden md:col-span-6 md:block">
            <div className="rounded-[24px] bg-sage-deep p-7 text-white sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">Coverage</p>
              <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
                <li className="flex gap-5 py-6">
                  <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-white/80" strokeWidth={1.5} />
                  <div>
                    <p className="font-display text-2xl font-light">India</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-white/80">Domestic supply through authorized dealers and distributors.</p>
                    {DEALER_REGIONS.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Regions served">
                        {DEALER_REGIONS.map((r) => (
                          <li key={r} className="rounded-full border border-white/30 px-3 py-1 text-[12px] font-medium">
                            {r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Globe2 aria-hidden className="mt-1 h-5 w-5 shrink-0 text-white/80" strokeWidth={1.5} />
                  <div>
                    <p className="font-display text-2xl font-light">International</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-white/80">Export supply with fair pricing for international markets.</p>
                  </div>
                </li>
              </ul>
              <p className="mt-6 text-[13px] leading-relaxed text-white/75">
                Not sure who supplies your area? Search your city and our team will point you to the nearest authorized dealer.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
