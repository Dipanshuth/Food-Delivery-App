/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#045c43', // Deep green from image
          dark: '#034532',
          light: '#0a7d5b',
        },
        secondary: {
          DEFAULT: '#fca311', // Yellow/Orange accent
        },
        background: '#f8fdfa', // Off white with green tint
      }
    },
  },
  plugins: [],
}
