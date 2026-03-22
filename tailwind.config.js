/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          900: '#020617', // Azul muy oscuro/negro
          800: '#0f172a', // Fondo de tarjetas
          accent: '#06b6d4', // Cian
          purple: '#8b5cf6', // Violeta
        }
      },
    },
  },
  plugins: [],
}