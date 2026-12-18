import ImageTile from '../components/ImageTile'
import { Container, Section } from '../components/Layout'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'

const homeImage = findImage('site/tile-home')
/** src/assets/trade.jpg — a project, showroom or dealer photo. Absent → ink text panel. */
const tradeImage = findImage('trade')

export default function AudienceTiles() {
  const { startEnquiry } = useSiteState()
  return (
    <Section labelledBy="audience-heading" className="!pt-0">
      <Container>
        <h2 id="audience-heading" className="sr-only">
          Who we make for
        </h2>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <div className="animate-rise" style={{ animationDelay: '240ms' }}>
            <ImageTile
              to="/collection"
              kicker="Homeowners"
              title="For Your Home"
              body="One-piece closets with calm silhouettes and easy-clean surfaces, crafted for discerning homeowners."
              cta="Explore the collection"
              image={homeImage}
              priority
              alt="Kiwi pedestal wash basin, vessel basin and wall-hung WC in white ceramic on a sage green set"
            />
          </div>
          <div className="animate-rise" style={{ animationDelay: '320ms' }}>
            <ImageTile
              href="/#enquiry"
              onClick={(e) => {
                e.preventDefault()
                startEnquiry("We're architects / dealers and would like to discuss working with Kiwi Sanitaryware.", {
                  subject: 'Architect / project',
                })
              }}
              kicker="Trade & specification"
              title="For Architects & Dealers"
              body="Precision-made ceramics, fair pricing across domestic and international markets, and long-term partnerships."
              cta="Partner with Kiwi"
              image={tradeImage}
              panelLines={['Fair pricing.', 'Long-term partnerships.', 'Domestic & export supply.']}
              alt="Kiwi Sanitaryware products specified in an architectural project"
            />
          </div>
        </div>
      </Container>
    </Section>
  )
}
