/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          hover: '#5a52d5',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#3D3B8E',
          foreground: '#ffffff',
        },
        dark: {
          DEFAULT: '#1F1E3D',
          lighter: '#2A2850',
          card: 'rgba(31, 30, 61, 0.7)',
        },
        accent: {
          purple: '#b026ff',
          cyan: '#00f3ff',
          pink: '#ff0099',
        },
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.1)',
          dark: 'rgba(0, 0, 0, 0.3)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #6C63FF 0deg, #00f3ff 180deg, #b026ff 360deg)',
      }
    },
  },
  plugins: [],
}
