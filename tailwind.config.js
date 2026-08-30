/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF6F0',
          dark: '#F3EDE2',
        },
        ivory: '#FFFDF9',
        pastelPink: {
          light: '#FFF0F5',
          DEFAULT: '#FCE7F0',
          dark: '#F7C5D9',
        },
        softRed: '#E56B6F',
        warmBrown: {
          light: '#A08276',
          DEFAULT: '#6D4C41',
          dark: '#4A342C',
        },
        beige: '#F5EBE0',
      },
      fontFamily: {
        script: ['Caveat', 'Dancing Script', 'cursive'],
        handwritten: ['Dancing Script', 'cursive'],
        sans: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        'book': '0 20px 40px -15px rgba(109, 76, 65, 0.25), 0 0 15px rgba(0,0,0,0.05)',
        'polaroid': '0 8px 20px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.08)',
        'letter': '0 10px 30px rgba(109, 76, 65, 0.15)',
      }
    },
  },
  plugins: [],
}
