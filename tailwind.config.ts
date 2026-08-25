import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        black: "#000000",
        "surface-2": "#141518",
        "surface-3": "#1E2024",
        white: "#FFFFFF",
        paper: "#F5F6F7",
        "text-on-dark": "#FFFFFF",
        "text-on-dark-muted": "#B4B8BF",
        "text-on-light": "#0A0A0A",
        "text-on-light-muted": "#4A4F55",
        "border-dark": "rgba(255, 255, 255, 0.10)",
        "border-light": "#E6E8EB",
        accent: {
          DEFAULT: "#ED1C24",
          hover: "#C6141B",
          soft: "rgba(237, 28, 36, 0.10)",
        },
        "signal-up": "#16A34A",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        vietnam: ["var(--font-be-vietnam)", "sans-serif"],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        pill: "9999px",
      },
      boxShadow: {
        'card-light': "0 8px 24px rgba(10, 10, 10, 0.06)",
        'glow-red': "0 0 60px rgba(237, 28, 36, 0.18)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
