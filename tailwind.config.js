/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        surface: "#FFFFFF",
        muted: "#E2E8F0",
        accent: "#14B8A6",
        danger: "#EF4444",
        success: "#22C55E",
        warning: "#F59E0B",
        background: "#F8FAFC",
        text: "#0F172A"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      },
      borderRadius: {
        card: "16px",
        pill: "999px"
      }
    },
  },
  plugins: [],
}

