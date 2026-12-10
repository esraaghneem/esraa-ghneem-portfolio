import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
      },
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        rose: "rgb(var(--rose) / <alpha-value>)",
        "rose-soft": "rgb(var(--rose-soft) / <alpha-value>)",
        lilac: "rgb(var(--lilac) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        "on-rose": "rgb(var(--on-rose) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgb(var(--shadow) / 0.35)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        drift: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(18px,-12px) scale(1.06)" } },
      },
      animation: { float: "float 7s ease-in-out infinite", drift: "drift 14s ease-in-out infinite" },
    },
  },
  plugins: [],
} satisfies Config;
