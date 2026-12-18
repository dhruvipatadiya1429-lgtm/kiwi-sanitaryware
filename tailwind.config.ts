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
        kenburns: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.08)' },
        },
        scrollhint: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(340%)' },
        },
      },
      animation: {
        // 1.0 → 1.08 across the 6s slide duration
        kenburns: 'kenburns 6s linear forwards',
        scrollhint: 'scrollhint 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
