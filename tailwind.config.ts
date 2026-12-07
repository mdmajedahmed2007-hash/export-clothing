import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        plum: { 950: "#1C0626", 900: "#2A0A3D", 800: "#3A1150", 700: "#4B1A63", 600: "#5E2378", 100: "#EADCF2", 50: "#F6EEFA" },
        gold: { 300: "#E3C766", 400: "#D4AF37", 500: "#C9A227", 600: "#A9861F" },
        ivory: { DEFAULT: "#FAF6EF", deep: "#F1E9DA", card: "#FFFFFF" },
        ink: { DEFAULT: "#221626", soft: "#2E2233", muted: "#6E6470" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-bangla)", "system-ui", "sans-serif"],
      },
      animation: { marquee: "marquee 30s linear infinite" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
