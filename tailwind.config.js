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
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(47, 100%, 50%)',
        border: 'hsl(240, 6%, 16%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 8%, 8%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 64%)',
        primaryHover: 'hsl(142, 76%, 28%)',
        surfaceHover: 'hsl(240, 8%, 12%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 10%, 0%, 0.24)',
        'glow': '0 0 20px hsla(142, 76%, 36%, 0.3)',
        'elevated': '0 8px 32px hsla(240, 10%, 0%, 0.32)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}