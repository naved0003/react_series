/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0B0C',
        surface: '#111111',
        border: '#1F1F1F',
        accentBlue: '#4F9CF9',
        accentPurple: '#7C5CFF',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      gridTemplateColumns: {
        fluid12: 'repeat(12, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
};
