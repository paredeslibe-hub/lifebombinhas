import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D9488",
          light: "#14B8A6",
          dark: "#0F766E",
        },
        dark: "#0A2540",
        accent: {
          DEFAULT: "#F59E0B",
          dark: "#D97706",
        },
        light: "#F8FFFE",
      },
    },
  },
  plugins: [],
};
export default config;
