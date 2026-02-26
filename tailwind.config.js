/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Map Tailwind color utilities to CSS variables for easy theming
        bg:           'var(--bg)',
        surface:      'var(--surface)',
        surface2:     'var(--surface2)',
        surface3:     'var(--surface3)',
        border:       'var(--border)',
        'border-strong': 'var(--border-strong)',
        text:         'var(--text)',
        text2:        'var(--text2)',
        text3:        'var(--text3)',
        primary:      'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        'primary-light': 'var(--primary-light)',
        'primary-dark':  'var(--primary-dark)',
        accent:       'var(--accent)',
        'accent-light': 'var(--accent-light)',
      },
      fontFamily: {
        sans:  ['DM Sans', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        mono:  ['JetBrains Mono', 'monospace'],
        arabic: ['Noto Sans Arabic', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
