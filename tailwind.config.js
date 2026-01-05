/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2563EB",
        "primary-dark": "#1D4ED8",
        "secondary": "#1E3A5F",
        "background-light": "#F8FAFC",
        "background-dark": "#111621",
        "success": "#10B981",
        "surface-white": "#FFFFFF",
        "text-main": "#0F172A",
        "text-sub": "#64748B",
        "border-color": "#E2E8F0"
      },
      fontFamily: {
        "display": ["Inter", "Noto Sans KR", "sans-serif"],
        "sans": ["Inter", "Noto Sans KR", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "full": "9999px"
      },
      boxShadow: {
        "card": "0 4px 20px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
}
