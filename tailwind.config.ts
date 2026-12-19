import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: '#F7F7F4', // page base
        ink: {
          DEFAULT: '#141414', // text
          soft: '#5C5C58', // secondary text (6.2:1 on porcelain)
        },
        kiwiBlue: {
          DEFAULT: '#1C6CB5', // primary / CTA
          deep: '#14548F', // hover / pressed
        },
        sage: {
          DEFAULT: '#78866B', // editorial accent (decorative; not for small white text)
          deep: '#566350', // text-carrying bands — white text passes AA (6.4:1)
          mist: '#E4E8DF',
        },
        softGrey: '#EDEEEA', // card backgrounds
        line: '#DCDDD7',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        content: '1280px',
      },
      spacing: {
        section: '96px',
        'section-sm': '56px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        rise: 'rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config
