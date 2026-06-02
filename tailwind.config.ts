import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0f0f0f',
          softblack: '#1a1a1a',
          offwhite: '#f0ece4',
          olive: '#4a5d23',
          denim: '#2c4a6e',
          grey: '#6b6b6b',
          warmgrey: '#8a8278',
          filmburn: '#d4a373',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slow-zoom': 'slowZoom 12s ease-in-out infinite alternate',
        'grain-shift': 'grainShift 0.5s infinite steps(6)',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1) translateY(0)' },
          '100%': { transform: 'scale(1.06) translateY(-2%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
