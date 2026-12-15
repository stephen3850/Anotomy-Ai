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
        pageBg: '#F7FAFC',
        cardBg: '#FFFFFF',
        textPrimary: '#17324D',
        textSecondary: '#526174',
        brandTeal: '#0D9488',
        softTeal: '#E9F6F3',
        warmCoral: '#E8A087',
        borderLight: '#E2E8F0',
        mutedBg: '#F1F5F9',
        navy: {
          900: '#0B1120',
          800: '#111C30',
          700: '#17324D',
          600: '#243757',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-soft': '0 4px 20px -2px rgba(23, 50, 77, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 12px 30px -5px rgba(13, 148, 136, 0.15), 0 4px 12px -2px rgba(0, 0, 0, 0.05)',
        'teal-glow': '0 0 25px rgba(13, 148, 136, 0.25)',
      },
    },
  },
  plugins: [],
};
