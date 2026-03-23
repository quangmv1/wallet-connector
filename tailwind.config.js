/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0b0c',
        surface: '#111112',
        gold: {
          DEFAULT: '#f5c542',
          light: '#ffdf8d',
          dark: '#c49b2c',
        },
      },
      boxShadow: {
        'gold-glow': '0 0 15px -3px rgba(245, 197, 66, 0.3)',
        'gold-glow-lg': '0 0 25px -5px rgba(245, 197, 66, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}


