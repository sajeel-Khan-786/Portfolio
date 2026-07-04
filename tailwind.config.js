/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F1115",
        surface: "#171A21",
        surface2: "#1E222B",
        line: "#2A2E38",
        paper: "#F3F1EC",
        muted: "#98A0AC",
        gold: {
          DEFAULT: "#C9A15A",
          light: "#E3C583",
          dark: "#9C7B3C",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-3deg)" },
          "50%": { transform: "translateY(-10px) rotate(-3deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.5s ease-in-out infinite",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,161,90,0.4), 0 20px 60px -20px rgba(201,161,90,0.35)",
      },
    },
  },
  plugins: [],
}
