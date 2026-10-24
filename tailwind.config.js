/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Display — the huge condensed poster type (MEGABYTE, section titles)
        anton: ['var(--font-anton)', 'Impact', 'Arial Narrow', 'sans-serif'],
        // Editorial italic lines ("driven by passion,")
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        // Body copy and UI
        sans: ['var(--font-sans)', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        // Team accents — use sparingly, the site is black & white first.
        red: { DEFAULT: '#E5322D', text: '#FF4A3F' },
        green: { DEFAULT: '#23A55A', text: '#3CC777' },
        ink: { DEFAULT: '#000000', 2: '#070707', 3: '#111111' },
      },
      maxWidth: {
        site: '1440px',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.25' } },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(8px)' } },
      },
      animation: {
        blink: 'blink 1.3s infinite',
        bob: 'bob 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
