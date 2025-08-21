/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Agregar todas las carpetas que necesite usar tailwind css
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./presentation/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}

