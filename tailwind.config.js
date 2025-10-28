import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: "var(--font-roboto)",
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [
    heroui({
      themes: {
        "custom-theme": {
          extend: "light", // Inherit from the default light theme
          colors: {
            background: "#e6f9ed", // Soft green background
            foreground: "#1f433a", // Dark green foreground
            primary: {
              50: "#f0fdf4",
              100: "#dcfce7",
              200: "#bbf7d0",
              300: "#86efac",
              400: "#4ade80",
              500: "#22c55e", // Primary green
              600: "#16a34a",
              700: "#15803d",
              800: "#166534",
              900: "#14532d",
              DEFAULT: "#22c55e",
              foreground: "#ffffff",
            },
            focus: "#4ade80", // Lighter green for focus
            secondary: {
              50: "#f5faf7",
              100: "#e7f4e9",
              200: "#cfe8d3",
              300: "#b4d3b4",
              400: "#94bb96",
              500: "#6ca775", // Secondary green
              600: "#57885d",
              700: "#456848",
              800: "#14532d",
              900: "#223122",
              DEFAULT: "#238531ff",
              foreground: "#ffffff",
            },
          },
          layout: {
            disabledOpacity: "0.4",
            radius: {
              small: "4px",
              medium: "6px",
              large: "10px",
            },
            borderWidth: {
              small: "1px",
              medium: "2px",
              large: "3px",
            },
          },
        },
      },
    }),
  ],
};
