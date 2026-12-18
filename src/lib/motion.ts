import type { Transition, Variants } from 'framer-motion'

export const EASE_OUT: Transition['ease'] = [0.22, 1, 0.36, 1]

/** Section reveal: opacity 0→1, y 32→0, 600ms ease-out */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

/** Grid parent: 70ms stagger per child */
export const stagger = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren } },
})

/** Triggered at 15% in viewport, animate once */
export const inView = { once: true, amount: 0.15 } as const
