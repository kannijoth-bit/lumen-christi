import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#f5efe4",
        cream: "#faf6ec",
        ivory: "#fbf8f1",
        ink: "#1a1410",
        umber: "#3a2e22",
        ochre: "#a8794a",
        gold: "#c19a52",
        dusk: "#22252e",
        moss: "#3f4a36",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        display: ["var(--font-display)", "EB Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.18em",
        widest2: "0.28em",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 1.2s ease-out forwards",
        fadeIn: "fadeIn 1.8s ease-out forwards",
        slowZoom: "slowZoom 18s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
