import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        academy: {
          red: "#9f1239",
          gold: "#b7791f",
          navy: "#0f2a43",
          ink: "#162033",
          mist: "#f7f8fb"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 42, 67, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
