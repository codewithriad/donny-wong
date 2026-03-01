/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          50: '#1a3a5c',
          100: '#0f2d4d',
          200: '#0B1F3A',
          300: '#081830',
          400: '#051020',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#D4B96A',
          dark: '#B8953A',
        },
        charcoal: {
          DEFAULT: '#1C1C1E',
          light: '#2C2C2E',
        },
        cream: {
          DEFAULT: '#F8F6F1',
          dark: '#F0EDE5',
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': 'clamp(2.5rem, 5vw, 5rem)',
        'h2': 'clamp(1.75rem, 3vw, 3rem)',
      },
      maxWidth: {
        'content': '1200px',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(11, 31, 58, 0.08)',
        'card-hover': '0 8px 30px rgba(11, 31, 58, 0.15)',
        'nav': '0 2px 20px rgba(11, 31, 58, 0.1)',
      },
      borderRadius: {
        'brand': '8px',
      },
      lineHeight: {
        'body': '1.75',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(37, 211, 102, 0.4)' },
          '50%': { boxShadow: '0 0 20px rgba(37, 211, 102, 0.6)' },
        },
      },
      animation: {
        'bounce-slow': 'bounce-slow 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
