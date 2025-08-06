/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js,vue}"],
  theme: {
    extend: {
      colors: {
        'sdu-red': {
          DEFAULT: '#9B0D14',
          dark: '#7A0A10',
          light: '#C41019',
          lightest: '#E8121D',
          darker: '#5A080C',
        },
        'mask': "rgb(128, 128, 128)"
      },
    },
  },
  variants: {
    extend: {
      backgroundColor: ['group-hover'],
      textColor: ['group-hover'],
    },
  },
  plugins: [],
}

