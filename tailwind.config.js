/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(216, 85%, 54%)",
        accent: "hsl(343, 85%, 54%)",
        background: "hsl(220, 20%, 98%)",
        surface: "hsl(0, 0%, 100%)",
        "text-primary": "hsl(220, 20%, 15%)",
        "text-secondary": "hsl(220, 20%, 40%)",
        // Dark theme colors
        "dark-bg": "hsl(220, 30%, 8%)",
        "dark-surface": "hsl(220, 25%, 12%)",
        "dark-text": "hsl(220, 20%, 95%)",
        "dark-text-secondary": "hsl(220, 20%, 70%)",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },
      spacing: {
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
      },
      boxShadow: {
        card: "0 4px 6px hsla(220, 20%, 15%, 0.08), 0 2px 4px hsla(220, 20%, 15%, 0.06)",
        modal: "0 12px 28px hsla(220, 20%, 15%, 0.12), 0 8px 16px hsla(220, 20%, 15%, 0.1)",
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'pulse-glow': {
          '0%': { 'box-shadow': '0 0 20px rgba(59, 130, 246, 0.3)' },
          '100%': { 'box-shadow': '0 0 40px rgba(59, 130, 246, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}