import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        noir: '#0A0A0A',
        'curtain-red': '#8B1A1A',
        'spotlight-gold': '#D4A853',
        'stage-cream': '#F2E8D5',
        'backstage-blue': '#1A2744',
        'warm-white': '#FFF8F0',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
