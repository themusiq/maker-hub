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
        hub: {
          bg: "#0F100D",
          surface: "#161813",
          surfaceElevated: "#1F221B",
          border: "#2B2F25",
          text: "#F4F1E8",
          muted: "#A6A396",
          paper: "#F4F1E8",
          paperMuted: "#EAE5D9",
          ink: "#161813",
          accent: "#8BA870",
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
        serif: ['"Noto Serif KR"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
