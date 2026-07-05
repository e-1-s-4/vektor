import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0D0C0B",
        surface: "#141312",
        "surface-raised": "#1C1A18",
        border: "#2A2825",
        "text-primary": "#F5F0E8",
        "text-secondary": "#8C8580",
        "text-tertiary": "#4A4642",
        accent: "#E8B84B",
        "accent-dim": "#3D2F0F",
        destructive: "#C0392B",
      },
      fontFamily: {
        serif: ['"DM Serif Display"', "Georgia", "serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
        mono: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: [
          "clamp(3.25rem, 7vw, 6rem)",
          { lineHeight: "0.96", letterSpacing: "-0.04em" },
        ],
        display: [
          "clamp(2.1rem, 3.4vw, 3.35rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
        stat: [
          "clamp(2.8rem, 5.4vw, 4.5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.05em" },
        ],
      },
      spacing: {
        section: "clamp(7.5rem, 10vw, 10rem)",
        container: "clamp(1rem, 4vw, 2rem)",
      },
      maxWidth: {
        content: "1280px",
        narrow: "760px",
      },
      gridTemplateColumns: {
        editorial: "repeat(12, minmax(0, 1fr))",
        four: "repeat(4, minmax(0, 1fr))",
      },
      borderRadius: {
        panel: "1.125rem",
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
      },
      boxShadow: {
        "panel-inner": "inset 0 1px 0 rgba(245, 240, 232, 0.05)",
        accent: "0 0 0 4px rgba(232, 184, 75, 0.2)",
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle at 1px 1px, rgba(74, 70, 66, 0.55) 1px, transparent 0)",
        "line-grid":
          "linear-gradient(rgba(42,40,37,0.42) 1px, transparent 1px), linear-gradient(90deg, rgba(42,40,37,0.42) 1px, transparent 1px)",
        "glow-amber":
          "radial-gradient(circle at center, rgba(232, 184, 75, 0.1) 0%, rgba(232, 184, 75, 0.02) 35%, transparent 72%)",
      },
      backgroundSize: {
        "dot-grid": "18px 18px",
        "line-grid": "72px 72px",
      },
    },
  },
  plugins: [],
};

export default config;
