import CurveDivider from '../components/CurveDivider'
import { usePageTitle } from '../hooks/usePageTitle'
import Catalogue from '../sections/Catalogue'
import DealerLocator from '../sections/DealerLocator'
import Engineering from '../sections/Engineering'
import Enquiry from '../sections/Enquiry'
import Hero from '../sections/Hero'
import InstagramStrip from '../sections/InstagramStrip'
import Manufacturing from '../sections/Manufacturing'
import SignatureCollection from '../sections/SignatureCollection'
import TheIndex from '../sections/TheIndex'
import Trust from '../sections/Trust'
import WarrantySupport from '../sections/WarrantySupport'

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <CurveDivider tight className="bg-porcelain" />
      <TheIndex />
      <Manufacturing />
      <SignatureCollection />
      <Engineering />
      <Trust />
      <Catalogue />
      <DealerLocator />
      <CurveDivider className="bg-porcelain pt-10" flip />
      <Enquiry />
      <InstagramStrip />
      <WarrantySupport />
    </>
  )
}
