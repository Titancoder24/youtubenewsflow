/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF0033',
          hover: '#E6002E',
          dark: '#D1001F',
          soft: '#FFF0F2',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          muted: '#6B7280',
          subtle: '#9CA3AF',
          faint: '#D1D5DB',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          raised: '#FAFAFA',
          sunken: '#F4F4F5',
          border: '#E5E7EB',
        },
        state: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#3B82F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        '2xl': '24px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10,10,10,0.04), 0 1px 3px rgba(10,10,10,0.06)',
        card: '0 2px 4px rgba(10,10,10,0.04), 0 4px 12px rgba(10,10,10,0.06)',
        pop: '0 8px 24px rgba(10,10,10,0.08), 0 2px 6px rgba(10,10,10,0.04)',
      },
    },
  },
  plugins: [],
};
