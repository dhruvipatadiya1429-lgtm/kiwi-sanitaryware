import { useEffect, useRef, useState } from 'react'

/**
 * scrolled: past `solidAt` px → header turns solid and compact
 * hidden:   scrolling down past `hideAt` px → header slides away; any upward scroll reveals it
 */
export function useHeaderState(solidAt = 80, hideAt = 400) {
  const [state, setState] = useState({ scrolled: false, hidden: false })
  const last = useRef(0)

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      const delta = y - last.current
      last.current = y
      if (delta === 0) return
      const scrolled = y > solidAt
      const hidden = y > hideAt && delta > 0
      setState((s) => (s.scrolled === scrolled && s.hidden === hidden ? s : { scrolled, hidden }))
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    setState({ scrolled: window.scrollY > solidAt, hidden: false })
    last.current = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [solidAt, hideAt])

  return state
}
