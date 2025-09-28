/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}", // alle App-Router Dateien
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "class", // für Dark Mode Toggle
  theme: {
    extend: {},
  },
  plugins: [],
};
