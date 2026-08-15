/** @type {import('tailwindcss').Config} */
import { nextui } from "@nextui-org/react";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Garamond", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ivory: "#f6f1e7",
        parchment: "#fbf8f1",
        ink: "#1f1b16",
        brass: "#8a6a3b",
        burgundy: "#6e2a2a",
        hairline: "#d9cdb4",
      },
    },
  },
  darkMode: "class",
  plugins: [
    nextui({
      themes: {
        light: {
          colors: {
            background: "#f6f1e7",
            foreground: "#1f1b16",
            primary: { DEFAULT: "#1f1b16", foreground: "#fbf8f1" },
            secondary: { DEFAULT: "#8a6a3b", foreground: "#fbf8f1" },
            danger: { DEFAULT: "#6e2a2a", foreground: "#fbf8f1" },
            default: { DEFAULT: "#efe7d6", foreground: "#1f1b16" },
          },
          layout: { radius: { small: "2px", medium: "4px", large: "6px" } },
        },
      },
    }),
  ],
};
