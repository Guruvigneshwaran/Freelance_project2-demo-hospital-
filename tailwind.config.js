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
          DEFAULT: '#2563EB',
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        secondary: {
          DEFAULT: '#0EA5E9',
          50:  '#F0F9FF',
          100: '#E0F2FE',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
        },
        accent: {
          DEFAULT: '#14B8A6',
          50:  '#F0FDFA',
          100: '#CCFBF1',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
        },
        surface: '#F8FAFC',
        dark: '#0F172A',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body:    ['Inter',   'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        card:       '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover':'0 16px 48px rgba(37,99,235,0.14)',
        glow:       '0 0 24px rgba(37,99,235,0.35)',
        'glow-teal':'0 0 24px rgba(20,184,166,0.35)',
        'glow-sky': '0 0 24px rgba(14,165,233,0.35)',
        inner:      'inset 0 2px 8px rgba(0,0,0,0.06)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg,#2563EB 0%,#0EA5E9 100%)',
        'gradient-accent':  'linear-gradient(135deg,#0EA5E9 0%,#14B8A6 100%)',
        'gradient-hero':    'linear-gradient(135deg,#1E3A8A 0%,#1D4ED8 35%,#0284C7 65%,#0D9488 100%)',
        'gradient-cta':     'linear-gradient(135deg,#1E40AF 0%,#2563EB 50%,#0EA5E9 100%)',
        'mesh-bg':          'radial-gradient(at 40% 20%,rgba(37,99,235,0.08) 0,transparent 50%),radial-gradient(at 80% 0%,rgba(14,165,233,0.08) 0,transparent 50%),radial-gradient(at 0% 50%,rgba(20,184,166,0.08) 0,transparent 50%)',
      },
      animation: {
        'float':          'float 6s ease-in-out infinite',
        'float-delayed':  'float 6s ease-in-out 2s infinite',
        'float-slow':     'float 8s ease-in-out 1s infinite',
        'pulse-slow':     'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow':      'spin 20s linear infinite',
        'spin-reverse':   'spin-reverse 25s linear infinite',
        'bounce-gentle':  'bounce-gentle 3s ease-in-out infinite',
        'shimmer':        'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-20px)' },
        },
        'bounce-gentle': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to:   { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
