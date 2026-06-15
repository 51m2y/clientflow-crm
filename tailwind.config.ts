import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cf: {
          bg: "#F9FAFB",
          surface: "#FFFFFF",
          border: "#E5E7EB",
          text: "#111827",
          muted: "#6B7280",
          blue: "#2563EB",
          "blue-hover": "#1D4ED8",
          "blue-light": "#EFF6FF",
          green: "#16A34A",
          red: "#DC2626",
          amber: "#D97706",
          purple: "#7C3AED",
          "dark-bg": "#0F1117",
          "dark-surface": "#1A1D27",
          "dark-border": "#2D3148",
          "dark-text": "#F3F4F6",
          "dark-muted": "#9CA3AF"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
