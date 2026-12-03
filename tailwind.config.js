/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        arc: {
          dark: '#070e1a',
          panel: '#0f1c30',
          border: '#1e3a5f',
          blue: '#0078d4',
          cyan: '#50e6ff',
          gold: '#fbbf24',
          holly: '#10b981',
          crimson: '#ef4444',
        },
      },
      animation: {
        'float-up': 'floatUp 2.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) scale(0.8)', opacity: '1' },
          '80%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-220px) scale(1.35)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
