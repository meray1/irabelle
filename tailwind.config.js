/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF7F2",
        blush: "#FFE3EC",
        rose: "#FFB6C7",
        petal: "#FF94B1",
        bloom: "#F0759A",
        wine: "#A8345C",
        ink: "#5C2238",
        gold: "#E8B86E",
      },
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(240, 117, 154, 0.35)",
        glow: "0 0 60px -10px rgba(255, 148, 177, 0.6)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        wiggle: "wiggle 0.6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};
