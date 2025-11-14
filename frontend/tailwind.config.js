/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        'ecis-dark': '#0B2E50',
        'ecis-celeste': '#27C5DA',
        'ecis-pastel': '#7A95D9',
        'ecis-turquesa': '#3AC0B8',
        'ecis-coral': '#EF5C52',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
