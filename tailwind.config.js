/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // ← Important
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "maintybe" : "#1C1C1C",
        "maintykely": "#2c2c2c",
        "fotsykely": "fafafa",
        "maintymatroka": "#5A5A5A"
      },
      keyframes: {
        'slide-down-up':{
          '0%, 100%': {transform: 'translateY(0)'},
          '50%': {transform: 'translateY(20px)'}
        },
        'slide-up-down':{
          '100%, 0%': {transform: 'translateY(20px)'},
          '50%': {transform: 'translateY(0)'}
        },
        scrollLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        'bounce-y': 'slide-down-up 2s ease-in-out infinite',
        'bounce-z': 'slide-up-down 2s ease-in-out infinite',
        'scroll-left': 'scrollLeft 20s linear infinite',
        'marquee': 'marquee 20s linear infinite',
      }
    },
  },
  plugins: [],
}