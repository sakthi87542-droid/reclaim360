/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: '#0B0B0D',
          surface: '#202124',
          card: '#292929',
          border: '#3A3A3A',
          grey: '#707070',
          muted: '#A6A6A6',
          text: '#FFFFFF',
          secondary: '#D9D9D9',
        },
        // Remap existing semantic tokens so all dashboards harmonize seamlessly
        navy: {
          950: '#0B0B0D',
          900: '#202124',
          800: '#292929',
          700: '#3A3A3A',
        },
        electric: {
          600: '#FFFFFF',
          500: '#E5E5E5',
          400: '#D9D9D9',
          300: '#A6A6A6',
        },
        cyanaccent: {
          500: '#A6A6A6',
          400: '#D9D9D9',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px rgba(0, 0, 0, 0.45)',
        card: '0 4px 24px rgba(0, 0, 0, 0.35)',
        glow: '0 8px 30px rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
};
