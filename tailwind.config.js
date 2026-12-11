/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C2C',
          light: '#1B2D44',
          dark: '#0A121D',
        },
        gold: {
          DEFAULT: '#C69B5B',
          light: '#D7B37A',
          dark: '#A87F43',
        },
        ivory: '#F7F5F0',
        stone: {
          line: '#EAE8E2',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 4px 24px -4px rgba(16, 28, 44, 0.06)',
        elevated: '0 16px 40px -12px rgba(16, 28, 44, 0.14)',
      },
    },
  },
  plugins: [],
};
