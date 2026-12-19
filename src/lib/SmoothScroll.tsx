import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const HEADER_OFFSET = -72

type Ctx = {
  lenis: Lenis | null
  /** Scroll to "#id" on the home page, navigating there first if needed */
  goTo: (hash: string) => void
}

const SmoothScrollContext = createContext<Ctx>({ lenis: null, goTo: () => {} })

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return // native scrolling for reduced-motion users
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    })
    lenisRef.current = instance
    setLenis(instance)
    // hold scrolling while the loading intro covers the page (see src/intro/introHtml.ts)
    const resume = () => instance.start()
    if (document.documentElement.classList.contains('intro-hold')) {
      instance.stop()
      window.addEventListener('kiwi:intro-done', resume, { once: true })
    }
    return () => {
      window.removeEventListener('kiwi:intro-done', resume)
      instance.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [])

  const scrollToHash = useCallback((hash: string, immediate = false) => {
    const el = document.querySelector<HTMLElement>(hash)
    if (!el) return false
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: HEADER_OFFSET, immediate })
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
      window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' })
    }
    return true
  }, [])

  // On route change: scroll to hash if present, else to top.
  useEffect(() => {
    if (location.hash) {
      // wait a frame so the target section is mounted
      const id = requestAnimationFrame(() => scrollToHash(location.hash))
      return () => cancelAnimationFrame(id)
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [location.pathname, location.hash, scrollToHash])

  const goTo = useCallback(
    (hash: string) => {
      // Scroll on this page if the section exists here, otherwise go to the homepage section
      if (scrollToHash(hash)) {
        window.history.replaceState(null, '', `${location.pathname}${hash}`)
      } else {
        navigate(`/${hash}`)
      }
    },
    [location.pathname, navigate, scrollToHash],
  )

  return <SmoothScrollContext.Provider value={{ lenis, goTo }}>{children}</SmoothScrollContext.Provider>
}

export const useSmoothScroll = () => useContext(SmoothScrollContext)
