import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#0A7E84",
          dark: "#075F64",
          bright: "#1AA3AA",
          soft: "#B8E2E4",
        },
        slate: {
          DEFAULT: "#5F6368",
          dark: "#4B4F53",
        },
        offwhite: "#F7F8F8",
        aqua: "#048D96",
        navy: "#133B43",
        line: "#E1E5E5",
        danger: "#DC2626",
      },
      fontFamily: {
        serif: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
