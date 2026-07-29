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
        // CRY WITHIN Brand Colors
        background: "#080808",
        surface: "#111111",
        card: "#181818",
        primary: {
          DEFAULT: "#8B0000",
          hover: "#A11C24",
          light: "#C0392B",
          dark: "#6B0000",
          muted: "#4A0000",
        },
        text: {
          DEFAULT: "#F5F5F5",
          secondary: "#9A9A9A",
          muted: "#6A6A6A",
          inverse: "#080808",
        },
        border: {
          DEFAULT: "rgba(139, 0, 0, 0.3)",
          subtle: "rgba(255, 255, 255, 0.05)",
          strong: "rgba(139, 0, 0, 0.6)",
        },
        glass: {
          DEFAULT: "rgba(17, 17, 17, 0.7)",
          light: "rgba(24, 24, 24, 0.5)",
          dark: "rgba(8, 8, 8, 0.85)",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-cinzel)", "serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        "display-2xl": ["4.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-xl": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-md": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "display-sm": ["1.875rem", { lineHeight: "1.25" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "88": "22rem",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(139, 0, 0, 0.4)",
        "glow-md": "0 0 20px rgba(139, 0, 0, 0.5)",
        "glow-lg": "0 0 40px rgba(139, 0, 0, 0.6)",
        "glow-xl": "0 0 60px rgba(139, 0, 0, 0.7)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.6)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(139, 0, 0, 0.2)",
        "inner-glow": "inset 0 0 30px rgba(139, 0, 0, 0.15)",
        "text-glow": "0 0 20px rgba(139, 0, 0, 0.8)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "horror-gradient": "linear-gradient(to bottom, #080808, #0d0000, #080808)",
        "blood-gradient": "linear-gradient(135deg, #8B0000, #4A0000)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
        "card-gradient": "linear-gradient(145deg, #181818, #111111)",
        "surface-gradient": "linear-gradient(180deg, #111111 0%, #080808 100%)",
        "vignette": "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)",
      },
      keyframes: {
        "flicker": {
          "0%, 100%": { opacity: "1" },
          "20%": { opacity: "0.95" },
          "40%": { opacity: "1" },
          "60%": { opacity: "0.9" },
          "80%": { opacity: "0.98" },
        },
        "blood-drip": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "100%": { transform: "scaleY(1)", transformOrigin: "top" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 10px rgba(139, 0, 0, 0.4)" },
          "50%": { boxShadow: "0 0 30px rgba(139, 0, 0, 0.8)" },
        },
        "text-reveal": {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0% 0 0)" },
        },
        "loading-bar": {
          "0%": { width: "0%", opacity: "0" },
          "5%": { opacity: "1" },
          "95%": { opacity: "1" },
          "100%": { width: "100%", opacity: "0.8" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "horror-shake": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "10%": { transform: "translate(-2px, -1px) rotate(-0.5deg)" },
          "20%": { transform: "translate(2px, 1px) rotate(0.5deg)" },
          "30%": { transform: "translate(-1px, 2px) rotate(-0.3deg)" },
          "40%": { transform: "translate(1px, -2px) rotate(0.3deg)" },
          "50%": { transform: "translate(-2px, 1px) rotate(-0.5deg)" },
          "60%": { transform: "translate(2px, -1px) rotate(0.5deg)" },
          "70%": { transform: "translate(-1px, -2px) rotate(-0.3deg)" },
          "80%": { transform: "translate(1px, 2px) rotate(0.3deg)" },
          "90%": { transform: "translate(-2px, -1px) rotate(-0.5deg)" },
        },
      },
      animation: {
        "flicker": "flicker 4s infinite",
        "blood-drip": "blood-drip 1.5s ease-out forwards",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "text-reveal": "text-reveal 1s ease-out forwards",
        "loading-bar": "loading-bar 3s ease-in-out forwards",
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "shimmer": "shimmer 2.5s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "horror-shake": "horror-shake 0.8s ease-in-out",
      },
      transitionTimingFunction: {
        "horror": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "bounce-in": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
      backdropBlur: {
        "xs": "2px",
      },
      zIndex: {
        "60": "60",
        "70": "70",
        "80": "80",
        "90": "90",
        "100": "100",
      },
      screens: {
        "xs": "375px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};

export default config;
