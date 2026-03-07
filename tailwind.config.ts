import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  mode: "jit",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        trueGray: colors.neutral,
        primary: "#26619c",
        "background-light": "#f6f7f8",
        "background-dark": "#0D1B2A",
        "navy-muted": "#1a2e42",
        "navy-border": "#2c3e50",
        mint: "#2BEE6C",
      },
    },
    fontFamily: {
      display: ["Inter", "sans-serif"],
      sans: ["Inter", ...defaultTheme.fontFamily.sans],
      stock: [...defaultTheme.fontFamily.sans],
    },
    borderRadius: {
      DEFAULT: "12px",
      lg: "12px",
      xl: "1.5rem",
      full: "9999px",
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};

export default config;
