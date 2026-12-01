/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "Georgia", "serif"],
        sans: ["'Manrope'", "system-ui", "sans-serif"],
      },
      colors: {
        cream: { DEFAULT: "#FBF6F0", soft: "#F5EDE4", line: "#E9DDD0" },
        plum: { DEFAULT: "#2A1B2E", soft: "#4A3350", mute: "#7A6A7E" },
        rose: { DEFAULT: "#D64570", deep: "#B2325A", blush: "#F9E3EA" },
        teal: { DEFAULT: "#1F8A8A", soft: "#DDF1F0" },
        gold: { DEFAULT: "#E8A33D", soft: "#FCEBD2" },
      },
      boxShadow: {
        card: "0 20px 50px -24px rgba(42, 27, 46, 0.28)",
        glow: "0 0 0 1px rgba(214,69,112,0.12), 0 24px 60px -20px rgba(214,69,112,0.35)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        blob: {
          "0%,100%": { borderRadius: "58% 42% 60% 40% / 55% 45% 55% 45%" },
          "50%": { borderRadius: "42% 58% 38% 62% / 48% 60% 40% 52%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        spinSlow: "spinSlow 24s linear infinite",
        marquee: "marquee 36s linear infinite",
        blob: "blob 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
