/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './{services,pricing,verify-letter,resources,contact,esa-letter,psd-letter,how-it-works,blog}/**/*.html',
    './src/**/*.{js,html}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        wellness: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e'
        },
        accent: {
          400: '#1bd3c4',
          500: '#13978c',
          600: '#0f766e'
        },
        success: '#16a34a',
        warning: '#f59e0b',
        danger: '#dc2626',
        info: '#2563eb'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      spacing: {
        '4xs': '0.25rem',
        '3xs': '0.5rem',
        '2xs': '1rem',
        xs: '1.5rem',
        sm: '2rem',
        md: '3rem',
        lg: '4rem',
        xl: '6rem',
        '2xl': '8rem'
      },
      maxWidth: {
        content: '47.5rem'
      },
      borderRadius: {
        component: '1rem',
        image: '1.25rem'
      },
      boxShadow: {
        soft: '0 4px 8px rgba(15, 23, 42, 0.04)',
        card: '0 12px 28px rgba(15, 23, 42, 0.08)',
        hero: '0 20px 40px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
};
