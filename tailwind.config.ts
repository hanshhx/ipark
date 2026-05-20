import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 따뜻한 아이보리 — 화이트보다 살짝 톤다운
        cream: {
          50: "#fbf8f1",
          100: "#f7f2e6",
          200: "#ede5d0",
          300: "#dccfb0",
        },
        // 진중한 네이비 (따뜻한 톤)
        navy: {
          50: "#eef2f8",
          100: "#d4dde9",
          200: "#9eb2cd",
          300: "#5d779f",
          400: "#2f4a70",
          500: "#1c3556",
          600: "#142944",
          700: "#0e1f33",
          800: "#091628",
          900: "#040b16",
        },
        // 따뜻한 브론즈/카퍼 (포인트)
        bronze: {
          DEFAULT: "#b8804a",
          50: "#faf3ea",
          100: "#f0dfc6",
          200: "#dcb98a",
          300: "#c79a5e",
          400: "#b8804a",
          500: "#9c6a3a",
          600: "#7a522d",
        },
        // CTA — 와인톤 레드 (강하지 않게)
        accent: {
          DEFAULT: "#a8344b",
          light: "#c14964",
          dark: "#7a2335",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Helvetica Neue",
          "Segoe UI",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(14, 31, 51, 0.16)",
        card: "0 16px 48px -16px rgba(14, 31, 51, 0.22)",
        glow: "0 0 0 4px rgba(184, 128, 74, 0.15)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        "fade-in": "fadeIn 0.7s ease-out both",
        "slide-up": "slideUp 0.5s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
