/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'near-black': '#1d1d1f',
        'off-white': '#f5f5f7',
        'text-secondary': '#86868b',
        accent: '#0071e3',
        'accent-hover': '#0077ed',
      },
      fontFamily: {
        sf: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'Inter',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      borderRadius: {
        pill: '980px',
        card: '28px',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.28, 0.11, 0.32, 1)',
      },
      maxWidth: {
        text: '1024px',
        grid: '1280px',
      },
      letterSpacing: {
        tight2: '-0.02em',
      },
    },
  },
  plugins: [],
};
