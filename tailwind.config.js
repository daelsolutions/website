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
          dark: '#1D4ED8',
          light: '#3B82F6',
        },
        secondary: '#7C3AED',
        accent: '#06B6D4',
        dark: {
          DEFAULT: '#0F172A',
          secondary: '#1E293B',
          card: '#1a2540',
        },
        light: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
        'gradient-brand-hover': 'linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)',
        'grid-pattern': `linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)`,
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease both',
        fadeIn: 'fadeIn 0.5s ease both',
        float1: 'float1 8s ease-in-out infinite',
        float2: 'float2 10s ease-in-out infinite',
        float3: 'float3 12s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
        typewriter: 'typewriter 3s steps(30) forwards',
        blink: 'blink 1s step-end infinite',
        spinSlow: 'spin 8s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float1: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.15' },
          '50%': { transform: 'translate(30px, -40px) scale(1.1)', opacity: '0.25' },
        },
        float2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.1' },
          '50%': { transform: 'translate(-40px, 30px) scale(1.15)', opacity: '0.2' },
        },
        float3: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.08' },
          '50%': { transform: 'translate(20px, 20px) scale(1.05)', opacity: '0.15' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        card: '0 8px 32px rgba(0,0,0,0.4), 0 0 60px rgba(37,99,235,0.05)',
        glow: '0 0 30px rgba(37,99,235,0.35)',
        'glow-purple': '0 0 30px rgba(124,58,237,0.35)',
        'glow-cyan': '0 0 30px rgba(6,182,212,0.35)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
