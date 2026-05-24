/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "surface-container-lowest": "#ffffff",
        "on-surface-variant": "#3b494b",
        "primary": "#006970",
        "surface": "#f7f9fb",
        "primary-container": "#00f0ff",
        "on-primary-container": "#006970",
        "on-primary": "#ffffff",
        "outline-variant": "#b9cacb",
        "surface-container-low": "#f2f4f6",
        "surface-container": "#eceef0",
        "on-surface": "#191c1e",
      },
      fontFamily: { sans: ["Montserrat", "sans-serif"] },
      boxShadow: {
        'ambient': '0px 4px 6px -1px rgba(0, 0, 0, 0.05), 0px 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'ambient-hover': '0px 10px 15px -3px rgba(0, 0, 0, 0.08), 0px 4px 6px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}