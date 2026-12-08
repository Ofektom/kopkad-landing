/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // The suite's neutral ground and text; each product brings its own colours.
        mist: '#e9efec',
        ink: '#0d262c',
      },
    },
  },
  plugins: [],
};
