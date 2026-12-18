import Button from '../components/Button'
import PageIntro from '../components/PageIntro'
import { Container, Section } from '../components/Layout'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', to: '/' }, { label: 'Not found' }]} title="This page doesn't exist.">
        <p className="mt-6 max-w-xl text-ink-soft">The link may be old, or the page may have moved.</p>
      </PageIntro>
      <Section className="!pt-0">
        <Container className="flex flex-wrap gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/collection" variant="dark">Signature Collection</Button>
        </Container>
      </Section>
    </>
  )
}
