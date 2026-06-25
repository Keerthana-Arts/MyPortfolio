import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        keel: {
          peach: '#FFDAB9',
          'peach-dark': '#FFB380',
          mint: '#A8E6CF',
          'mint-dark': '#7FD4C1',
          lavender: '#C7CEEA',
          'lavender-dark': '#A8B0E0',
          butter: '#FFF8B3',
          'butter-dark': '#FFEB80',
          cream: '#FFFDF5',
          rose: '#FFB7C5',
          'rose-dark': '#FF9AA8',
          sage: '#BCE4C6',
          'sage-dark': '#9DD1A8',
        },
      },
      fontFamily: {
        cute: ['var(--font-quicksand)', 'system-ui', 'sans-serif'],
        display: ['var(--font-nunito)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'tail-sway': 'tail-sway 2s ease-in-out infinite',
        'ear-twitch': 'ear-twitch 4s ease-in-out infinite',
        'blink': 'blink 4s ease-in-out infinite',
        'purr': 'purr 0.5s ease-in-out infinite',
        'walk': 'walk 0.6s steps(4) infinite',
        'pop-in': 'pop-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up': 'slide-up 0.4s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'tail-sway': {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'ear-twitch': {
          '0%, 90%, 100%': { transform: 'rotate(0deg)' },
          '95%': { transform: 'rotate(-15deg)' },
        },
        blink: {
          '0%, 90%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
        purr: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        walk: {
          '0%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(2px) rotate(-2deg)' },
          '50%': { transform: 'translateX(0)' },
          '75%': { transform: 'translateX(-2px) rotate(2deg)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config