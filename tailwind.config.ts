import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background-rgb) / <alpha-value>)",
        "background-alt": "rgb(var(--background-alt-rgb) / <alpha-value>)",
        foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        cream: "rgb(var(--background-rgb) / <alpha-value>)",
        "cream-alt": "rgb(var(--background-alt-rgb) / <alpha-value>)",
        "green-deep": "rgb(var(--green-deep-rgb) / <alpha-value>)",
        "green-mid": "rgb(var(--green-mid-rgb) / <alpha-value>)",
        "green-light": "rgb(var(--green-light-rgb) / <alpha-value>)",
        amber: "rgb(var(--amber-rgb) / <alpha-value>)",
        "amber-soft": "rgb(var(--amber-soft-rgb) / <alpha-value>)",
        "amber-text": "rgb(var(--amber-text-rgb) / <alpha-value>)",
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05" }],
        "display-lg": ["3.5rem", { lineHeight: "1.08" }],
        "display-md": ["2.75rem", { lineHeight: "1.1" }],
        "display-sm": ["2.125rem", { lineHeight: "1.15" }],
        "heading-lg": ["1.625rem", { lineHeight: "1.25" }],
        "heading-md": ["1.25rem", { lineHeight: "1.35" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-md": ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        "body-xs": ["0.75rem", { lineHeight: "1.4" }],
      },
      spacing: {
        "section-y-sm": "64px",
        "section-y-md": "96px",
        "section-y-lg": "128px",
      },
      maxWidth: {
        "container-sm": "640px",
        "container-md": "960px",
        "container-lg": "1140px",
        "container-xl": "1320px",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "16px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
        "organic-inout": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        fast: "200ms",
        base: "400ms",
        slow: "800ms",
      },
    },
  },
  plugins: [],
};
export default config;
