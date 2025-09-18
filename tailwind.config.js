/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.html", './src/index.html'],
  theme: {
    extend: {},
    screens: {
      'xs3': '200px',
      'xs2': '340px',
      'xs': '540px',
      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      'lg2': '1100px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }
      'xl2': '1440px',
      '10xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
  },
  plugins: [],
}

