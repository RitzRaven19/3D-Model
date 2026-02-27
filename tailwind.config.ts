import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "vl-ink": "#060706",
        "vl-olive": "#5f6c53",
        "vl-bone": "#efe9dc",
        "vl-sage": "#ccd6bf"
      },
      boxShadow: {
        cube: "0 36px 80px -40px rgba(0, 0, 0, 0.55)"
      }
    }
  },
  plugins: []
};

export default config;
