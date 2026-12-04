/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { 950: '#070a14', 900: '#0b1020', 800: '#121a30', 700: '#1b2542' },
        cyan: { glow: '#5fe3ff' },
        sakura: '#f7a8d8',
        violetx: '#a78bfa',
        gold: '#f5c76b',
      },
      fontFamily: {
        display: ['"Orbitron"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(95,227,255,.55)',
        pink: '0 0 40px -10px rgba(247,168,216,.55)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [],
};
