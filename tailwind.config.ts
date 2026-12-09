import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#faf5ff", 100: "#f3e8ff", 200: "#e9d5ff", 300: "#d8b4fe",
          400: "#c084fc", 500: "#a855f7", 600: "#9333ea", 700: "#7e22ce",
          800: "#6b21a8", 900: "#581c87", 950: "#2e1065",
        },
        ink: { 900: "#0b0713", 800: "#120b1f", 700: "#1a1030" },
      },
      fontFamily: { sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "sans-serif"] },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        spin360: { to: { transform: "rotate(360deg)" } },
        blink: { "50%": { opacity: "0" } },
      },
      animation: { float: "float 5s ease-in-out infinite", spin360: "spin360 6s linear infinite", blink: "blink 1s step-end infinite" },
    },
  },
  plugins: [],
};
export default config;
