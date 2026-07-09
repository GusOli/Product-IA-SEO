import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050308",
        panel: "#120a1f",
        panel2: "#1b1030",
        line: "#2c1c47",
        violet: {
          deep: "#4c1d95",
          DEFAULT: "#8b5cf6",
          bright: "#a78bfa",
          light: "#d8ccfb",
        },
        mist: "#a99fc2",
        paper: "#f5f2fb",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "grad-cta": "linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #c084fc 100%)",
        "grad-radial": "radial-gradient(circle at 30% 20%, rgba(139,92,246,0.25), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(139,92,246,0.55)",
        "glow-sm": "0 0 18px -4px rgba(139,92,246,0.6)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(12px,-10px)" },
        },
        pulseline: {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-400" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        drift: "drift 9s ease-in-out infinite",
        pulseline: "pulseline 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
