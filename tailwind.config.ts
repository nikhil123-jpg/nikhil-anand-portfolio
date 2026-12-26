import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      colors: {
        ink: "#080811",
        panel: "#10101d",
        violet: { 400: "#a78bfa", 500: "#8b5cf6", 600: "#7c3aed" },
        electric: "#60a5fa"
      },
      boxShadow: {
        glow: "0 0 70px rgba(139, 92, 246, .18)"
      }
    }
  },
  plugins: []
};

export default config;
