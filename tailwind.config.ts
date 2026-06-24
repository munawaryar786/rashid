import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          yellow: "#FACC15",
          green: "#006B3F",
          ink: "#111827",
          muted: "#64748B",
          soft: "#F8FAFC",
          border: "#E5E7EB",
        },
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
        urdu: ["Noto Nastaliq Urdu", "Noto Sans Arabic", "serif"],
      },
      boxShadow: {
        premium: "0 24px 70px rgba(17, 24, 39, 0.12)",
        glow: "0 18px 45px rgba(250, 204, 21, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
