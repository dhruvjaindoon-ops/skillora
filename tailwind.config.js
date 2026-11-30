export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#060919', 900: '#0A0F2C', 800: '#111846', 700: '#1B2563' },
        brand: { 300: '#C4B5FD', 400: '#A78BFA', 500: '#8B5CF6', 600: '#7C3AED', 700: '#6D28D9' }
      },
      fontFamily: { display: ['Sora', 'sans-serif'], sans: ['"DM Sans"', 'sans-serif'] }
    }
  },
  plugins: []
}
