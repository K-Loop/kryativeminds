/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#F59A00',
        gold: '#FBBF24',
        charcoal: '#171717',
        ivory: '#FFF9F1',
        cream: '#F8EBDD',
        ink: '#24201D',
        brand: {
          orange: '#F59A00',
          gold: '#FBBF24',
          charcoal: '#171717',
          ivory: '#FFF9F1',
          cream: '#F8EBDD',
          text: '#24201D',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(36, 32, 29, 0.08)',
        luxury: '0 20px 50px -12px rgba(36, 32, 29, 0.10)',
        'luxury-hover': '0 24px 60px -12px rgba(245, 154, 0, 0.18)',
      },
    },
  },
  plugins: [],
};
