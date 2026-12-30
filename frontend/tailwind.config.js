/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090d1c",
        panel: "#111a30",
        violet: "#9b6cff",
        cyan: "#6bdcff"
      },
      boxShadow: {
        glow: "0 0 35px rgba(155,108,255,.18)"
      }
    }
  },
  plugins: []
};
