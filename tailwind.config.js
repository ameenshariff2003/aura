/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C97A',
          pale:    '#F5E3B0',
          dark:    '#A8872E',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          2:       '#F0EDE6',
          3:       '#E8E3D8',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          2:       '#141414',
          3:       '#1E1C18',
          4:       '#2A2820',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['"Jost"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem,8vw,7rem)',   { lineHeight: '1.02', letterSpacing: '-0.01em' }],
        'display-lg': ['clamp(2.8rem,5vw,5rem)',   { lineHeight: '1.05' }],
        'display-md': ['clamp(2rem,3.5vw,3.2rem)', { lineHeight: '1.1'  }],
        'display-sm': ['clamp(1.5rem,2.5vw,2rem)', { lineHeight: '1.2'  }],
      },
      spacing: {
        section: '6rem',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        scrollDown: {
          '0%, 100%': { opacity: '1',   transform: 'scaleY(1)'   },
          '50%':      { opacity: '0.3', transform: 'scaleY(0.5)' },
        },
        marqueeLTR: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'scroll-line': 'scrollDown 2s ease-in-out infinite',
        'marquee':     'marqueeLTR 40s linear infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #C9A84C 100%)',
      },
    },
  },
  plugins: [],
}
