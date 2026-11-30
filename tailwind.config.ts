import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        accentHover: 'var(--accent-hover)',
        accentInk: 'var(--accent-text)',
        onAccent: 'var(--on-accent)',
        surfaceDark: 'var(--surface-dark)',
        onDark: 'var(--on-dark)',
        line: 'var(--line)',
        lineDark: 'var(--line-dark)',
      },
      fontFamily: {
        sans: ['Inter Variable', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Newsreader Variable', 'ui-serif', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['clamp(3.25rem, 0.6rem + 8vw, 9rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        h1: ['clamp(2.5rem, 1rem + 4.2vw, 4.75rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        h2: ['clamp(2rem, 0.8rem + 2.4vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h3: ['clamp(1.35rem, 0.9rem + 1.1vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        body: ['clamp(1rem, 0.96rem + 0.2vw, 1.125rem)', { lineHeight: '1.6' }],
        small: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
      },
      maxWidth: {
        page: '80rem',
      },
      spacing: {
        section: 'var(--section-gap)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        DEFAULT: 'var(--duration)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease)',
      },
    },
  },
  plugins: [],
} satisfies Config
