import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // AirStruct brand palette (pulled from the Figma export)
        navy: "#1a2744",
        "navy-dark": "#0f1a30",
        red: "#e63946",
        "red-dark": "#c62837",
        bg: "#f8f9fc",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
