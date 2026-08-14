export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#06080B',
          800: '#0A0E13',
          700: '#10161E',
          600: '#161E28',
          500: '#1E2833',
        },
        line: {
          DEFAULT: '#232E3B',
          bright: '#31404F',
        },
        fg: {
          DEFAULT: '#E7EEF5',
          muted: '#93A3B4',
          faint: '#61748A',
        },
        acid: '#C6F14B',
        js: '#F0DB4F',
        css: '#4FC3F7',
        git: '#F97045',
        good: '#3DD68C',
        bad: '#FF6B81',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '14px',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
