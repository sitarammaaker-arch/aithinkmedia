/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: '#2563EB',
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        purple: {
          DEFAULT: '#7C3AED',
          50: '#F5F3FF',
          600: '#7C3AED',
          700: '#6D28D9',
        },
        green: {
          DEFAULT: '#10B981',
          50: '#ECFDF5',
          600: '#10B981',
          700: '#059669',
        },
        brand: {
          bg: '#F9FAFB',
          text: '#111827',
          muted: '#6B7280',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'Noto Sans Devanagari', 'sans-serif'],
        display: ['var(--font-bricolage)', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '14px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,.07), 0 4px 16px rgba(0,0,0,.05)',
        'card-hover': '0 4px 12px rgba(0,0,0,.10), 0 12px 32px rgba(0,0,0,.08)',
      },
    },
  },
  plugins: [],
}
