import { LazyMotion, MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import WhatsAppFloat from './components/WhatsAppFloat'
import { SiteStateProvider } from './lib/SiteState'
import { SmoothScrollProvider } from './lib/SmoothScroll'
import Home from './pages/Home'

// Inner routes are code-split: the homepage doesn't download them.
const Collection = lazy(() => import('./pages/Collection'))
const Explore = lazy(() => import('./pages/Explore'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))
const loadMotionFeatures = () => import('./lib/motionFeatures').then((r) => r.default)

export default function App() {
  return (
    // reducedMotion="user": transforms are dropped for reduced-motion users, opacity fades stay
    <MotionConfig reducedMotion="user">
      {/* animation features load in a separate chunk after first paint */}
      <LazyMotion features={loadMotionFeatures} strict>
      <SmoothScrollProvider>
        <SiteStateProvider>
          <Header />
          <main id="main">
            <Suspense fallback={<div className="min-h-screen bg-porcelain" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collection" element={<Collection />} />
                <Route path="/collection/:category" element={<Explore />} />
                <Route path="/privacy" element={<Legal kind="privacy" />} />
                <Route path="/terms" element={<Legal kind="terms" />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <WhatsAppFloat />
        </SiteStateProvider>
      </SmoothScrollProvider>
      </LazyMotion>
    </MotionConfig>
  )
}
