/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        rang: {
          50: '#fff7ef',
          100: '#ffe8cf',
          200: '#ffd09b',
          300: '#fcb166',
          400: '#f8943f',
          500: '#f07a1f',
          600: '#da6516',
          700: '#b24f12',
          800: '#8e4014',
          900: '#723613',
        },
        jamun: {
          50: '#f7f3fb',
          100: '#f0e8f8',
          200: '#dfcfef',
          300: '#c9aada',
          400: '#ae7fc3',
          500: '#955eab',
          600: '#7f4a92',
          700: '#693b75',
          800: '#57335f',
          900: '#492d50',
        },
        zariya: {
          50: '#ecf9f8',
          100: '#d2f0ee',
          200: '#a8e1dc',
          300: '#75cdc5',
          400: '#47b2ab',
          500: '#2f9692',
          600: '#267978',
          700: '#236162',
          800: '#214e50',
          900: '#1f4244',
        },
      },
      boxShadow: {
        aura: '0 16px 40px -24px rgba(105, 59, 117, 0.55)',
      },
    },
  },
  plugins: [],
}
