/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(225 6% 98%)',
        'accent': 'hsl(170 80% 45%)',
        'primary': 'hsl(220 85% 50%)',
        'surface': 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 15% 20%)',
        'text-secondary': 'hsl(220 15% 40%)',
        'dark-bg': 'hsl(220 15% 12%)',
        'dark-surface': 'hsl(220 15% 18%)',
        'dark-text-primary': 'hsl(220 15% 92%)',
        'dark-text-secondary': 'hsl(220 15% 70%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0px 4px 16px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 40px hsla(0, 0%, 0%, 0.16)',
        'dropdown': '0 6px 16px hsla(0, 0%, 0%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.21, 1, 0.59, 0.91)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.21, 1, 0.59, 0.91)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}