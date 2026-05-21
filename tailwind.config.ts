import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette — derived from BIA wordmark (royal blue + steel arrow).
        navy: {
          DEFAULT: "#1E3A8A",
          deep: "#172554",
          bright: "#2563EB",
        },
        steel: {
          DEFAULT: "#6B7280",
          dark: "#374151",
          light: "#D1D5DB",
        },
        amber: {
          DEFAULT: "#F59E0B",
          deep: "#B45309",
        },
        paper: {
          DEFAULT: "#F8FAFC",
          card: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#0F172A",
          70: "rgba(15,23,42,0.7)",
          40: "rgba(15,23,42,0.4)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
