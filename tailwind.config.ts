import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    // Scripts toggled at runtime keep their utility classes here.
    "./public/legacy/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f4f1ea",
        "on-paper": "#141414",
        ink: "#141414",
        "on-ink": "#f4f1ea",
        surface: "#fbfaf6",
        "on-surface": "#141414",
        "surface-muted": "#ece8df",
        "on-surface-muted": "#57534d",
        mute: "#615d56",
        "on-mute": "#fbfaf6",
        outline: "#d6d1c7",
        highlight: "#ffe066",
        "on-highlight": "#141414",
        primary: "#141414",
        "on-primary": "#f4f1ea",
        success: "#137a55",
        "on-success": "#ffffff",
        error: "#c92a2a",
        "on-error": "#ffffff",
        warning: "#b45309",
        "on-warning": "#ffffff",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "48px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ['"Inter Tight"', "sans-serif"],
        headline: ['"Inter Tight"', "sans-serif"],
        title: ['"Inter Tight"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        label: ['"Inter"', "sans-serif"],
      },
      fontSize: {
        "display-lg": ["72px", { lineHeight: "74px", letterSpacing: "-3.2px", fontWeight: "500" }],
        "display-lg-mobile": ["32px", { lineHeight: "34px", letterSpacing: "-1.4px", fontWeight: "500" }],
        "headline-lg": ["48px", { lineHeight: "52px", letterSpacing: "-1.6px", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "32px", letterSpacing: "-0.8px", fontWeight: "600" }],
        "title-lg": ["25px", { lineHeight: "22px", letterSpacing: "-1px", fontWeight: "700" }],
        "title-md": ["20px", { lineHeight: "26px", letterSpacing: "-0.4px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "24px", letterSpacing: "-0.1px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "21px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "500" }],
      },
      transitionDuration: {
        "spring-pop": "420ms",
        "ease-out-expo": "500ms",
        "state-change": "180ms",
      },
      transitionDelay: {
        "spring-pop": "0ms",
        "ease-out-expo": "0ms",
        "state-change": "0ms",
      },
      transitionTimingFunction: {
        "spring-pop": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "ease-out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "state-change": "ease-out",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")],
};

export default config;
