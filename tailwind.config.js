/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8a3a91',
        secondary: '#3ba1ac',
        tertiary: '#dfd4e0',
        accent: '#36a3b3',
        light: '#f5f5f5',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};