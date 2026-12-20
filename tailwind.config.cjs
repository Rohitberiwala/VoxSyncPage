/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './languages.html',
    './use-cases.html',
    './privacy.html',
    './terms.html',
    './logs.html',
    './404.html',
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--gl-bg) / <alpha-value>)',
        foreground: 'rgb(var(--gl-fg) / <alpha-value>)',
        card: 'rgb(var(--gl-card) / <alpha-value>)',
        'card-foreground': '#ffffff',
        primary: '#ffffff',
        'primary-foreground': '#08090a',
        secondary: '#1a1b1e',
        muted: 'rgb(var(--gl-muted) / <alpha-value>)',
        'muted-foreground': '#a3a3a3',
        accent: 'rgb(var(--gl-accent) / <alpha-value>)',
        'accent-cool': '#38bdf8',
        'accent-green': '#22c55e',
        brand: '#0052FF',
        border: 'rgb(var(--gl-border) / var(--gl-border-alpha, 1))',
        subtle: 'rgb(var(--gl-border) / var(--gl-border-alpha, 1))',
        input: 'rgba(255, 255, 255, 0.1)',
        ring: 'rgba(255, 255, 255, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'Courier New', 'monospace'],
      },
      animation: {
        'state-pulse': 'state-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'state-pulse': {
          '0%, 100%': { opacity: '0.85', boxShadow: '0 0 10px 1px oklch(0.62 0.19 260 / 30%)' },
          '50%': { opacity: '1', boxShadow: '0 0 18px 3px oklch(0.62 0.19 260 / 30%)' },
        },
      },
    },
  },
  plugins: [],
};
