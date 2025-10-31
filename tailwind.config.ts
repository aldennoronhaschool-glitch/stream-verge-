import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#e11d48',
          dark: '#0b0b0f'
        }
      },
      boxShadow: {
        glow: '0 0 20px rgba(225, 29, 72, 0.45)'
      }
    }
  },
  plugins: []
};

export default config;

