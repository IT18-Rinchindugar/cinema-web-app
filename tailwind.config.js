/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: (theme) => ({
        ...theme('colors'),
      }),
    },
    colors: {
      transparent: "transparent",
      primary: "var(--primary)",
      secondary: "var(--secondary)",
      background: "var(--background)",
      "color-2": "var(--color-2)",
      "color-1": "var(--color-1)",
      green: "var(--green)",
      grey: "var(--grey)",
      white: "var(--white)",
    },
  },
  plugins: [],
}