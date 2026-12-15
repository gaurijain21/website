export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        oat: "#F5F1E8",
        card: "#FFFDF8",
        line: "#E3DCCD",
        ink: "#22222A",
        muted: "#4F4B45",
        slateblue: "#3F587A",
        sage: "#6F8A5B",
        plum: "#75608F",
        clay: "#9A4330",
        butter: "#E7C96B",
        marker: "#F1D97E",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', "Inter", "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
};
