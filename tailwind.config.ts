import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Dark slate scale — used for the top header and footer.
        brand: {
          50: "#eef0f2",
          100: "#cdd1d6",
          200: "#9aa1aa",
          300: "#6b7480",
          400: "#48515c",
          500: "#37475a", // secondary nav strip
          600: "#2c3a4a",
          700: "#232f3e", // primary header
          800: "#1a2332",
          900: "#0f1722",
          950: "#070d16",
        },
        // Neutral warm grays for body, borders, muted text.
        steel: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
          950: "#0c0a09",
        },
        // Yellow primary CTA (Add to Cart) and orange secondary CTA (Buy Now).
        accent: {
          DEFAULT: "#ffc83d",
          dark: "#e0ad22",
          orange: "#f59e0b",
          orangeDark: "#d97706",
        },
        // Inline link blue.
        link: {
          DEFAULT: "#0e7490",
          hover: "#c7510f",
        },
        // Deal red and rating gold.
        deal: "#cc0c39",
        rating: "#f59e0b",
      },
      borderRadius: {
        none: "0",
        sm: "2px",
        DEFAULT: "3px",
        md: "4px",
        lg: "6px",
        xl: "10px",
      },
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
