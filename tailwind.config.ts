import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        deep: "rgb(var(--deep) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        slate: "rgb(var(--slate) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "system-ui", "sans-serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1180px" },
    },
  },
  plugins: [],
};
export default config;
