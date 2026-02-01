/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#eab308',
        'primary-light': '#fde047',
        'primary-soft': 'rgba(234, 179, 8, 0.12)',
        bg: '#0c0c0c',
        'bg-card': '#18181b',
        'bg-elevated': '#1f1f23',
        text: '#fafaf9',
        'text-muted': '#a8a29e',
        'text-subtle': '#78716c',
        border: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '56rem',
      },
    },
  },
  plugins: [],
}
