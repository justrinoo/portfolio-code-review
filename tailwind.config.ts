import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pixel: {
          dark: "#0a0a0f",
          card: "#1a1a2e",
          border: "#2a2a3e",
          green: "#00ff41",
          cyan: "#00fff7",
          purple: "#b026ff",
          yellow: "#ffcc00",
          red: "#ff3355",
          muted: "#6b7280",
          blue: "#3b82f6",
          orange: "#ff8c00",
        },
      },
      fontFamily: {
        pixel: ["'Press Start 2P'", "cursive"],
        terminal: ["'VT323'", "monospace"],
      },
      keyframes: {
        tickerScroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scanline: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
        pixelFade: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)", opacity: "0.3" },
          "50%": { transform: "translateY(-30px) rotate(180deg)", opacity: "0.7" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulse: {
          "0%, 100%": { boxShadow: "0 0 5px #00ff41" },
          "50%": { boxShadow: "0 0 20px #00ff41, 0 0 40px #00ff41" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { textShadow: "0 0 4px #00ff41, 0 0 8px #00ff41" },
          "50%": { textShadow: "0 0 8px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41" },
        },
      },
      animation: {
        "ticker-scroll": "tickerScroll 30s linear infinite",
        scanline: "scanline 8s linear infinite",
        "pixel-fade": "pixelFade 0.6s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        blink: "blink 1.5s step-end infinite",
        pulse: "pulse 2s ease-in-out infinite",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
