/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#FAFAF9',
          surface: '#F4F4F2',
          card: '#FFFFFF',
          border: '#E5E5E0',
          borderStrong: '#D1D1C7',
          ink: '#111827',
          body: '#334155',
          muted: '#57534E',
          accent: '#3730A3',
          accentHover: '#312E81',
          accentSoft: '#EEF2FF',
          accentBorder: '#C7D2FE',
          ok: '#065F46',
          okSoft: '#ECFDF5',
          warn: '#92400E',
          warnSoft: '#FFFBEB',
          err: '#991B1B',
          errSoft: '#FEF2F2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Code', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
