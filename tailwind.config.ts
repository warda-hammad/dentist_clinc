import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          50: '#f8fafc',
          100: '#ffffff',
        },
        navy: {
          700: '#1e293b',
          800: '#0f172a',
          900: '#0a192f',
        },
        silver: {
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1', // Light silver
          500: '#94a3b8', // Darker silver/grey
          600: '#64748b',
        },
        gold: {
           400: '#fbbf24',
           500: '#f59e0b',
        },
        teal: {
            500: '#14b8a6',
            600: '#0d9488', // Primary action color
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/images/hero-bg.jpg')", // Placeholder
      }
    },
  },
  plugins: [],
};
export default config;
