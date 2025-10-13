import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E90FF',
          foreground: '#FFFFFF',
        },
        navy: {
          DEFAULT: '#0D1B2A',
        },
        card: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          foreground: '#E6F1FF',
        },
        border: 'rgba(255,255,255,0.15)',
        muted: 'rgba(255,255,255,0.6)'
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'soft-blue-gradient': 'radial-gradient(1200px circle at 10% 10%, rgba(30,144,255,0.25), transparent 40%), radial-gradient(1000px circle at 90% 20%, rgba(30,144,255,0.15), transparent 45%), radial-gradient(900px circle at 50% 90%, rgba(13,27,42,0.8), rgba(13,27,42,1))',
      },
      boxShadow: {
        glass: '0 10px 40px rgba(0, 0, 0, 0.25)',
        glow: '0 0 40px rgba(30, 144, 255, 0.35)',
      },
      backdropBlur: {
        'glass': '20px',
      },
      transitionTimingFunction: {
        'soft': 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', ...fontFamily.sans],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s var(--ease-soft) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
