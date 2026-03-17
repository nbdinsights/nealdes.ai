import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "var(--bg-primary)",
        "bg-surface": "var(--bg-surface)",
        "text-primary": "var(--text-primary)",
        "text-muted": "var(--text-muted)",
        "text-dim": "var(--text-dim)",
        "accent-blue": "var(--accent-blue)",
        "accent-blue-hi": "var(--accent-blue-hi)",
        "accent-amber": "var(--accent-amber)",
        "mono-green": "var(--mono-green)",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        hero: "clamp(64px, 8vw, 104px)",
        display: "clamp(36px, 4vw, 56px)",
        title: "24px",
      },
    },
  },
  plugins: [],
};

export default config;
