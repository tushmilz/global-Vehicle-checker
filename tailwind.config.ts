// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        brand: { 400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 900: "#1e3a8a" },
        dark: { 700: "#334155", 800: "#1e293b", 900: "#0f172a", 950: "#030712" },
        accent: "#f59e0b",
        tealAccent: "#06b6d4",
      },
    },
  },
  plugins: [],
};

export default config;
