/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#7c3aed',
        brandHover: '#6d28d9',
        accent: '#f59e0b',
        secondary: '#06b6d4',
        surface: '#ffffff',
        background: '#faf5ff',
        textMain: '#0f172a',
        textMuted: '#64748b',
      }
    },
  },
  plugins: [],
}