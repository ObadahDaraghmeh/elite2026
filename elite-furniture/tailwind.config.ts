import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["ui-sans-serif", "system-ui", "Segoe UI", "Inter", "Arial"],
        body: ["ui-sans-serif", "system-ui", "Segoe UI", "Inter", "Arial"]
      },
      colors: {
        elite: {
          ink: "rgb(var(--elite-ink) / <alpha-value>)",
          paper: "rgb(var(--elite-paper) / <alpha-value>)",
          gold: "rgb(var(--elite-gold) / <alpha-value>)",
          mist: "rgb(var(--elite-mist) / <alpha-value>)",
          auburn: "rgb(var(--elite-auburn) / <alpha-value>)"
        }
      },
      boxShadow: {
        "glow": "0 0 0 1px rgba(255,255,255,0.06), 0 24px 80px rgba(0,0,0,0.55)",
        "glow-sm": "0 0 0 1px rgba(255,255,255,0.08), 0 16px 48px rgba(0,0,0,0.45)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-40%)" },
          "100%": { transform: "translateX(140%)" }
        },
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        }
      },
      animation: {
        shimmer: "shimmer 1.8s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;
