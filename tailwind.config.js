/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif']
      },
      colors: {
        emergency: '#EF4444',
        safe: '#14B8A6'
      },
      boxShadow: {
        sos: '0 0 40px rgba(239,68,68,0.65), 0 0 100px rgba(239,68,68,0.25)'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};
