import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18211f",
        clinical: {
          50: "#f5faf8",
          100: "#dceee9",
          500: "#2f8b7f",
          700: "#1f635b",
          900: "#153f3a",
        },
        caution: {
          50: "#fff8e7",
          100: "#f7e6b2",
          600: "#9b6a13",
        },
      },
      boxShadow: {
        panel: "0 16px 45px rgba(24, 33, 31, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
