module.exports = {
    content: [
      "./pages/*.{html,js}",
      "./index.html",
      "./js/*.js",
      "./components/*.{html,js}"
    ],
    theme: {
      extend: {
        colors: {
          // Primary Colors - Medical blue for trust and clinical authority
          primary: {
            50: "#EFF6FF", // blue-50
            100: "#DBEAFE", // blue-100
            500: "#3B82F6", // blue-500
            600: "#2563EB", // blue-600
            700: "#1D4ED8", // blue-700
            DEFAULT: "#2563EB", // blue-600
          },
          // Secondary Colors - Professional slate for neutral grounding
          secondary: {
            100: "#F1F5F9", // slate-100
            200: "#E2E8F0", // slate-200
            400: "#94A3B8", // slate-400
            500: "#64748B", // slate-500
            600: "#475569", // slate-600
            DEFAULT: "#64748B", // slate-500
          },
          // Accent Colors - Positive emerald for success states
          accent: {
            50: "#ECFDF5", // emerald-50
            100: "#D1FAE5", // emerald-100
            500: "#10B981", // emerald-500
            600: "#059669", // emerald-600
            DEFAULT: "#059669", // emerald-600
          },
          // Background Colors
          background: "#FAFBFC", // custom-background
          surface: "#FFFFFF", // white
          // Text Colors
          text: {
            primary: "#1E293B", // slate-800
            secondary: "#64748B", // slate-500
          },
          // Status Colors
          success: {
            50: "#ECFDF5", // emerald-50
            100: "#D1FAE5", // emerald-100
            500: "#10B981", // emerald-500
            DEFAULT: "#10B981", // emerald-500
          },
          warning: {
            50: "#FFFBEB", // amber-50
            100: "#FEF3C7", // amber-100
            500: "#F59E0B", // amber-500
            DEFAULT: "#F59E0B", // amber-500
          },
          error: {
            50: "#FEF2F2", // red-50
            100: "#FEE2E2", // red-100
            600: "#DC2626", // red-600
            DEFAULT: "#DC2626", // red-600
          },
        },
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
          inter: ['Inter', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
          data: ['JetBrains Mono', 'monospace'],
        },
        fontSize: {
          'xs': ['0.75rem', { lineHeight: '1rem' }],
          'sm': ['0.875rem', { lineHeight: '1.25rem' }],
          'base': ['1rem', { lineHeight: '1.5rem' }],
          'lg': ['1.125rem', { lineHeight: '1.75rem' }],
          'xl': ['1.25rem', { lineHeight: '1.75rem' }],
          '2xl': ['1.5rem', { lineHeight: '2rem' }],
          '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
          '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        },
        spacing: {
          '18': '4.5rem',
          '88': '22rem',
        },
        borderRadius: {
          'lg': '8px',
          'xl': '12px',
        },
        boxShadow: {
          'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          'base': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          'medical': '0 1px 3px rgba(0,0,0,0.1)',
        },
        animation: {
          'fade-in': 'fadeIn 300ms ease-out',
          'slide-up': 'slideUp 300ms ease-out',
          'pulse-gentle': 'pulseGentle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          'loading': 'loading 1.5s infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0', transform: 'translateY(10px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          slideUp: {
            '0%': { opacity: '0', transform: 'translateY(20px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          pulseGentle: {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0.8' },
          },
          loading: {
            '0%': { backgroundPosition: '200% 0' },
            '100%': { backgroundPosition: '-200% 0' },
          },
        },
        transitionDuration: {
          '200': '200ms',
          '250': '250ms',
        },
        transitionTimingFunction: {
          'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
          'medical': 'cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    plugins: [
      function({ addUtilities }) {
        const newUtilities = {
          '.transition-micro': {
            transition: 'all 200ms cubic-bezier(0, 0, 0.2, 1)',
          },
          '.transition-smooth': {
            transition: 'all 300ms cubic-bezier(0, 0, 0.2, 1)',
          },
          '.text-balance': {
            textWrap: 'balance',
          },
        }
        addUtilities(newUtilities)
      }
    ],
  }