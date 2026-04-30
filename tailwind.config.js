/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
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
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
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
        // Pinball theme colors
        playfield: "#0A0A0F",
        chrome: "#C0C0C8",
        "neon-blue": "#00D4FF",
        "neon-magenta": "#FF0080",
        "amber-gold": "#FFB800",
        "deep-purple": "#2D1B4E",
        "electric-white": "#F0F0F5",
        "dim-text": "#8A8A99",
        "bumper-red": "#E60039",
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "neon-blue": "0 0 10px rgba(0,212,255,0.5), 0 0 20px rgba(0,212,255,0.3)",
        "neon-magenta": "0 0 10px rgba(255,0,128,0.5), 0 0 20px rgba(255,0,128,0.3)",
        "neon-amber": "0 0 10px rgba(255,184,0,0.5), 0 0 20px rgba(255,184,0,0.3)",
        "bumper-glow": "0 0 20px rgba(0,212,255,0.6), inset 0 0 10px rgba(0,212,255,0.3)",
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
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,212,255,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(0,212,255,0.8), 0 0 60px rgba(255,0,128,0.4)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "bounce-arrow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" },
        },
        "roll-pinball": {
          "0%": { transform: "translateX(-20px) rotate(0deg)" },
          "100%": { transform: "translateX(calc(100vw + 20px)) rotate(720deg)" },
        },
        "light-streak": {
          "0%": { transform: "translateX(-100vw)" },
          "100%": { transform: "translateX(100vw)" },
        },
        "spinner-rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "blink": "blink 1s ease-in-out infinite",
        "bounce-arrow": "bounce-arrow 1.5s ease-in-out infinite",
        "roll-pinball": "roll-pinball 30s linear infinite",
        "light-streak": "light-streak 20s linear infinite",
        "spinner-rotate": "spinner-rotate 20s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
