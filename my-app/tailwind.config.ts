// tailwind.config.js
import typography from "@tailwindcss/typography"

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: '#132440',
        secondary: '#16476A',
        accent: '#3B9797',
        danger: '#BF092F',
      }
    }
  },

  plugins: [
    typography
  ],
}
