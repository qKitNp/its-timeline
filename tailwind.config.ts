import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#211c19",
        cream: "#fff6df",
        butter: "#ffe579",
        coral: "#ff7a6b",
        mint: "#a8e6cf",
        skysoft: "#9bd7ff",
        lilacsoft: "#d9c7ff",
        paper: "#fffaf0"
      },
      boxShadow: {
        brutal: "8px 8px 0 #211c19",
        "brutal-sm": "4px 4px 0 #211c19",
        "brutal-lg": "12px 12px 0 #211c19"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at 1px 1px, rgba(33,28,25,0.12) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
