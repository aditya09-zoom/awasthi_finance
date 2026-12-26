/** @type {import('tailwindcss').Config} */
const tailwindConfig = {
  content: [
    './src/app/**/*.{js,jsx,ts,tsx,mdx}',
    './src/components/**/*.{js,jsx,ts,tsx,mdx}',
    './src/data/**/*.{js,jsx,ts,tsx}',
    './src/lib/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1B3F',
          light: '#132A5C',
          dark: '#07122B',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E3C45A',
          dark: '#B59226',
          muted: '#FBF7E8',
        },
        surface: {
          DEFAULT: '#F8FAFC',
          white: '#FFFFFF',
        },
        slatepro: {
          DEFAULT: '#64748B',
          dark: '#475569',
          light: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-plus-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(11, 27, 63, 0.06), 0 2px 8px -2px rgba(11, 27, 63, 0.04)',
        'card-hover': '0 16px 36px -8px rgba(11, 27, 63, 0.12), 0 4px 12px -2px rgba(212, 175, 55, 0.12)',
        'gold': '0 8px 24px -4px rgba(212, 175, 55, 0.35)',
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [],
};

export default tailwindConfig;
