/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // South Florida Dawn — primary brand colors extracted from the signature gradient.
        navy: '#0B1B3F',
        'navy-deep': '#102449',
        royal: '#1D4ED8',
        sunrise: '#F97316',
        amber: '#FB923C',
        gold: '#FBBF24',
        teal: '#14B8A6',
        cyan: '#06B6D4',
        // Neutral UI palette.
        ink: '#0F172A',
        slate: '#64748B',
        mist: '#F1F5F9',
        cream: '#FBF3EA',
        // Functional.
        success: '#16A34A',
        warning: '#F59E0B',
        error: '#DC2626',
        info: '#0EA5E9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        mono: ['"SF Mono"', 'Monaco', 'monospace'],
      },
      fontSize: {
        display: ['4.5rem', { lineHeight: '1.05' }],
      },
      maxWidth: {
        content: '1200px',
        wide: '1400px',
        narrow: '900px',
      },
      boxShadow: {
        brand: '0 18px 40px -12px rgba(249, 115, 22, 0.45)',
        card: '0 12px 32px -12px rgba(15, 23, 42, 0.18)',
        'card-dark': '0 12px 40px -10px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'dawn-gradient':
          'linear-gradient(120deg, #0B1B3F 0%, #1D4ED8 22%, #F97316 52%, #FB923C 66%, #FBBF24 80%, #14B8A6 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.1)', opacity: '0' },
          '100%': { transform: 'scale(1.1)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.2s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.4,0,0.2,1) infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}
