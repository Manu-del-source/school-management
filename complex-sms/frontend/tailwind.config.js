/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'complex-teal': '#005F73',
        'complex-coral': '#EE6C4D',
        'complex-dark': '#0A252E',
      },
      backgroundImage: {
        'complex-gradient': 'linear-gradient(135deg, #005F73 0%, #EE6C4D 100%)',
      }
    },
  },
  plugins: [],
}
