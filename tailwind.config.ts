import type { Config } from "tailwindcss";

const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "0",
        sm: "2rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        display: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        ink: color("ink"),
        espresso: color("espresso"),
        surface: color("surface"),
        cream: color("cream"),
        orange: color("orange"),
        border: "rgb(var(--cream) / 0.12)",
        input: "rgb(var(--cream) / 0.38)",
        ring: color("orange"),
        background: color("ink"),
        foreground: color("cream"),
        primary: {
          DEFAULT: color("orange"),
          foreground: color("ink"),
        },
        secondary: {
          DEFAULT: color("muted-text"),
          foreground: color("ink"),
        },
        destructive: {
          DEFAULT: color("orange"),
          foreground: color("ink"),
        },
        muted: {
          DEFAULT: color("espresso"),
          foreground: color("muted-text"),
        },
        accent: {
          DEFAULT: color("orange"),
          foreground: color("ink"),
        },
        popover: {
          DEFAULT: color("surface"),
          foreground: color("cream"),
        },
        card: {
          DEFAULT: color("surface"),
          foreground: color("cream"),
        },
        sidebar: {
          DEFAULT: color("surface"),
          foreground: color("cream"),
          primary: color("orange"),
          "primary-foreground": color("ink"),
          accent: color("espresso"),
          "accent-foreground": color("cream"),
          border: "rgb(var(--cream) / 0.12)",
          ring: color("orange"),
        },
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--muted-text))",
            "--tw-prose-headings": "rgb(var(--cream))",
            "--tw-prose-lead": "rgb(var(--muted-text))",
            "--tw-prose-links": "rgb(var(--orange))",
            "--tw-prose-bold": "rgb(var(--cream))",
            "--tw-prose-counters": "rgb(var(--muted-text))",
            "--tw-prose-bullets": "rgb(var(--muted-text))",
            "--tw-prose-hr": "rgb(var(--cream) / 0.12)",
            "--tw-prose-quotes": "rgb(var(--cream))",
            "--tw-prose-quote-borders": "rgb(var(--orange))",
            "--tw-prose-captions": "rgb(var(--muted-text))",
            "--tw-prose-code": "rgb(var(--cream))",
            "--tw-prose-pre-code": "rgb(var(--cream))",
            "--tw-prose-pre-bg": "rgb(var(--surface))",
            "--tw-prose-th-borders": "rgb(var(--cream) / 0.12)",
            "--tw-prose-td-borders": "rgb(var(--cream) / 0.12)",
          },
        },
      },
      borderRadius: {
        button: "var(--radius-button)",
        card: "var(--radius-card)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
