/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        monday: {
          DEFAULT: "#FF3D57",
          muted: "rgba(255, 61, 87, 0.12)",
          ring: "rgba(255, 61, 87, 0.35)",
        },
        surface: {
          deep: "#0F1117",
          card: "#141821",
        },
      },
      backgroundImage: {
        "leader-glow":
          "linear-gradient(135deg, rgba(56, 189, 248, 0.35) 0%, rgba(139, 92, 246, 0.45) 50%, rgba(56, 189, 248, 0.25) 100%)",
      },
      keyframes: {
        "tooltip-in": {
          "0%": { opacity: "0", transform: "translate(-50%, 6px)" },
          "100%": { opacity: "1", transform: "translate(-50%, 0)" },
        },
        "leader-pulse": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(56, 189, 248, 0.35)" },
          "50%": { opacity: "1", boxShadow: "0 0 36px rgba(139, 92, 246, 0.55)" },
        },
        "agent-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        "tooltip-in": "tooltip-in 0.18s ease-out forwards",
        "leader-pulse": "leader-pulse 3s ease-in-out infinite",
        "agent-float": "agent-float 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
