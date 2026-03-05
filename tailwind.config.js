/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        ink: '#0D0D0D',
        clay: '#C4673A',
        sage: '#6B7F5E',
        dust: '#B8B0A0',
      },
    },
  },
  plugins: [],
}
