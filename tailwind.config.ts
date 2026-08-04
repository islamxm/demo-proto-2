import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        heading: ["Fraunces", "serif"],
      },
      // colors: {
      //   white: "#f4efdd",
      //   brand: {
      //     light: "#e2e8f0",
      //     dark: "#0f172a",
      //   },
      // },
    },
  },
  plugins: [],
};

export default config;
