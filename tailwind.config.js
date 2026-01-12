/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#fafafa",
        text: "#111111",
        muted: "#6b7280",
        surface: "#ffffff",
        border: "#e5e7eb",
      },
    },
  },
  plugins: [],
};
