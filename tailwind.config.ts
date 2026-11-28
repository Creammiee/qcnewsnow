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
        qc: {
          blue: "#0B3C84",
          "blue-dark": "#072654",
          "blue-light": "#1A56B3",
          gold: "#E5A823",
          "gold-light": "#FAD06C",
          red: "#C5221F",
          emerald: "#0E7A4E",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
