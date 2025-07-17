/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],

  theme: {
    extend: {
      keyframes: {
        blink: {
          "0%, 100%": { color: "#16a34a", background: "none" },
          // "50%": { color: "#dc2626", background: "none" },
        },
        blinkDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        blink: "blink 1s infinite",
        "blink-dot": "blinkDot 1s infinite",
      },
    },
  },

  plugins: [require("tailwind-scrollbar")],
};
