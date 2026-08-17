/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0a0f2c',
          deep: '#060924',
        },
        gold: {
          DEFAULT: '#d4af37',
          soft: '#e8c96a',
        },
        cream: '#f5ecd7',
      },
    },
  },
  plugins: [],
};
