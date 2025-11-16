/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'rec-teal': '#00AAA2',   // Real Estate Care groen
        'rec-ink': '#293439',    // tekstkleur
        'rec-slate': '#475E6C',  // middenblauw
        'rec-bg': '#F7FAFC',     // lichte achtergrond
      }
    }
  },
  plugins: []
}
