/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        xs: "450px",
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-ibm-plex)", "system-ui", "arial"],
        heading: ["var(--font-space-grotesk)", "system-ui", "arial"],
        mono: ["var(--font-jetbrains)", "Menlo", "monospace"],
      },
      colors: {
        tertiary: "#0d0d0d",
        "black-100": "#0a0a0a",
        "black-200": "#060606",
        "white-100": "#f3f3f3",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "shine-pulse": {
          "0%": { "background-position": "0% 0%" },
          "50%": { "background-position": "100% 100%" },
          to: { "background-position": "0% 0%" },
        },
        "border-beam": {
          "100%": { "offset-distance": "100%" },
        },
        "spin-around": {
          "0%": { transform: "translateZ(0) rotate(0)" },
          "15%, 35%": { transform: "translateZ(0) rotate(90deg)" },
          "65%, 85%": { transform: "translateZ(0) rotate(270deg)" },
          "100%": { transform: "translateZ(0) rotate(360deg)" },
        },
        slide: {
          to: { transform: "translate(calc(100cqw - 100%), 0)" },
        },
        // --- New animations replacing Framer Motion ---
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          from: { opacity: "0", transform: "translateY(-20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "slide-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        "slide-down": {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "nudge-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "expand-height": {
          from: { "grid-template-rows": "0fr" },
          to: { "grid-template-rows": "1fr" },
        },
        "collapse-height": {
          from: { "grid-template-rows": "1fr" },
          to: { "grid-template-rows": "0fr" },
        },
        // --- Design remap: new animation vocabulary ---
        "reveal-blur": {
          from: { opacity: "0", filter: "blur(8px)", transform: "translateY(12px)" },
          to: { opacity: "1", filter: "blur(0)", transform: "translateY(0)" },
        },
        "tilt-in": {
          from: {
            opacity: "0",
            transform: "perspective(800px) rotateX(8deg) translateY(24px)",
          },
          to: {
            opacity: "1",
            transform: "perspective(800px) rotateX(0deg) translateY(0)",
          },
        },
        "gradient-pan": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "1", filter: "drop-shadow(0 0 2px rgba(34, 211, 238, 0.4))" },
          "50%": { opacity: "0.75", filter: "drop-shadow(0 0 10px rgba(34, 211, 238, 0.8))" },
        },
        aurora: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, -30px) scale(1.15)" },
          "100%": { transform: "translate(-30px, 20px) scale(0.95)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
        "spin-around": "spin-around calc(var(--speed) * 2) infinite linear",
        slide: "slide var(--speed) ease-in-out infinite alternate",
        // --- New animations replacing Framer Motion ---
        "fade-in": "fade-in 0.5s ease-out forwards",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "fade-in-down": "fade-in-down 0.5s ease-out forwards",
        "fade-in-left": "fade-in-left 0.5s ease-out forwards",
        "fade-in-right": "fade-in-right 0.5s ease-out forwards",
        "scale-in": "scale-in 0.5s ease-out forwards",
        "slide-up": "slide-up 0.3s ease-out forwards",
        "slide-down": "slide-down 0.3s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        blink: "blink 1s linear infinite",
        "nudge-x": "nudge-x 1.5s ease-in-out infinite",
        "spin-slow": "spin-slow 10s linear infinite",
        "expand-height": "expand-height 0.3s ease-out forwards",
        "collapse-height": "collapse-height 0.2s ease-out forwards",
        // --- Design remap: new animation vocabulary ---
        "reveal-blur": "reveal-blur 0.7s ease-out forwards",
        "tilt-in": "tilt-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "gradient-pan": "gradient-pan 6s ease infinite",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        aurora: "aurora 14s ease-in-out infinite alternate",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    //require("@tailwindcss/aspect-ratio"),
  ],
};
