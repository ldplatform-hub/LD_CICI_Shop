import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F5',
        sand: '#F1EAE2',
        ink: '#171310',
        ash: '#6F6459',
        rose: '#B5495B',
        roselight: '#F3E2E4',
        gold: '#B08D5B',
      },
      fontFamily: {
        display: ['"Noto Serif SC"', 'Georgia', '"Songti SC"', 'serif'],
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.18em' },
    },
  },
  plugins: [],
};

export default config;
