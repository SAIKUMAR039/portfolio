import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#060606',
        foreground: '#F4F4F2',
        bg: '#060606',
        surface: '#0C0C0C',
        'surface-2': '#121212',
        'surface-3': '#1A1A1A',
        ink: {
          DEFAULT: '#F4F4F2',
          secondary: '#C7C7C2',
          muted: '#8F8F8A',
          dim: '#575753',
        },
        brand: {
          DEFAULT: '#F4F4F2',
          purple: '#D4D4D8',
          accent: '#E4E4E7',
          light: '#FFFFFF',
        },
        slate: '#8F8F8A',
        text: '#F4F4F2',
        card: {
          DEFAULT: '#0C0C0C',
          foreground: '#F4F4F2',
        },
        popover: {
          DEFAULT: '#0C0C0C',
          foreground: '#F4F4F2',
        },
        primary: {
          DEFAULT: '#F4F4F2',
          foreground: '#060606',
        },
        secondary: {
          DEFAULT: '#121212',
          foreground: '#F4F4F2',
        },
        muted: {
          DEFAULT: '#121212',
          foreground: '#8F8F8A',
        },
        accent: {
          DEFAULT: '#1A1A1A',
          foreground: '#F4F4F2',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'rgba(255, 255, 255, 0.09)',
        input: '#121212',
        ring: 'rgba(255, 255, 255, 0.35)',
        chart: {
          '1': '#F4F4F2',
          '2': '#A1A1AA',
          '3': '#71717A',
          '4': '#52525B',
          '5': '#27272A',
        },
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
