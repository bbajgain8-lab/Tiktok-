/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0d59f2",
        "accent-cyan": "#00d4ff",
        "background-light": "#f5f6f8",
        "background-dark": "#000000",
        "slate-900-custom": "#101622",
      },
      fontFamily: {
        "display": ["Spline Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "full": "9999px"
      },
      boxShadow: {
        'glow': '0 0 20px rgba(13, 89, 242, 0.4)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'marquee': 'marquee 10s linear infinite',
        'ping-once': 'ping-once 0.5s cubic-bezier(0, 0, 0.2, 1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ping-once': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
