/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          red: '#E52B0A',
          crimson: '#B9230B',
          deep: '#080808',
          main: '#242424',
          card: '#303030',
          border: '#414141',
          text: '#F2F0EB',
          muted: '#A6A6A6',
        },
        // Remap semantic tokens so every dashboard page inherits Red + Black + White
        navy: {
          950: '#080808',
          900: '#242424',
          800: '#303030',
          700: '#414141',
        },
        electric: {
          600: '#B9230B',
          500: '#E52B0A',
          400: '#FF4B2B',
          300: '#F2F0EB',
        },
        cyanaccent: {
          500: '#E52B0A',
          400: '#FF5733',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Sora', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px rgba(0, 0, 0, 0.55)',
        card: '0 6px 24px rgba(0, 0, 0, 0.4)',
        glow: '0 10px 35px rgba(229, 43, 10, 0.35)',
      },
    },
  },
  plugins: [],
};
