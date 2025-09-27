/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        priority: {
          high: '#fef2f2',
          medium: '#fffbeb',
          low: '#f0fdf4'
        },
        border: {
          high: '#dc2626',
          medium: '#d97706',
          low: '#16a34a'
        },
        text: {
          high: '#dc2626',
          medium: '#d97706',
          low: '#16a34a'
        }
      }
    },
  },
  plugins: [],
}