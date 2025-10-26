/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 95%)',
        error: 'hsl(0, 70%, 50%)',
        muted: 'hsl(240, 5%, 50%)',
        accent: 'hsl(142, 76%, 50%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(120, 70%, 40%)',
        surface: 'hsl(240, 10%, 8%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'modal': '0 12px 36px hsla(240, 10%, 4%, 0.2)',
        'glow': '0 0 20px hsla(142, 76%, 50%, 0.3)',
        'glow-strong': '0 0 40px hsla(142, 76%, 50%, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}