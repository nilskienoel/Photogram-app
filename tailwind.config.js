module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter_400Regular"],
        medium: ["Inter_600SemiBold"],
        bold: ["Inter_700Bold"],
        extrabold: ["Inter_800ExtraBold"],
      },
      colors: {
        brand: { DEFAULT: "#F97316", 
        dark: "#EA580C", 
        light: "#FFEDD5" },
        ink: {
          DEFAULT: "#111827", // your dark color, for text and dark backgrounds
          soft: "#1f2937", // slightly lighter dark, for cards on dark
        },
        black: "#030712", // near-black
        white: "#FFFFFF",
        paper: "#F9FAFB", // off-white page background
        muted: "#6B7280", // secondary text
        field: "#F3F4F6", // input background
        line: "#0A0A0A", // borders and dividers
      },
    },
  },
  plugins: [],
};
