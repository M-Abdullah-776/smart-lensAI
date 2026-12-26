/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        canvas: 'var(--paper)',
        background: 'var(--paper)',
        surface: {
          DEFAULT: 'var(--surface)',
          secondary: 'var(--surface)',
          glass: 'var(--surface)',
          elevated: 'var(--surface)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          secondary: 'var(--ink)',
          muted: 'var(--muted)',
        },
        foreground: 'var(--ink)',
        muted: 'var(--muted)',
        line: {
          DEFAULT: 'var(--line)',
          strong: 'var(--line)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
        },
        'on-accent': 'var(--on-accent)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.375rem',
      },
      boxShadow: {
        'glass-sm': '0 1px 3px -1px var(--shadow)',
        'glass': '0 8px 24px -16px var(--shadow)',
        'glass-lg': '0 16px 40px -20px var(--shadow)',
        'glass-hover': '0 14px 32px -16px var(--shadow)',
        'brand': '0 8px 22px -12px var(--shadow)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scale-in 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
