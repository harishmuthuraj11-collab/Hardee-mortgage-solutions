/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05070B',
        graphite: {
          950: '#080B11',
          900: '#0D111A',
          800: '#141A26',
          700: '#1E2738',
        },
        gold: {
          DEFAULT: '#DEC936',
          bright: '#EAD84E',
          muted: '#8E7F47',
          soft: 'rgba(222, 201, 54, 0.14)',
        },
        electric: {
          DEFAULT: '#60A5FA',
          glow: 'rgba(59, 130, 246, 0.22)',
        },
        stone: {
          50: '#F6F5F0',
          100: '#ECEAE2',
          200: '#DCD8CC',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Manrope"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
    },
  },
  plugins: [],
};
