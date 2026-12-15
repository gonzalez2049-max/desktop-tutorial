/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta institucional UBPC Integra: verde oscuro HUAP como color
        // principal (nex-800 = #103D30). Tonos claros para fondos y chips.
        nex: {
          50: '#f0f6f3',
          100: '#dcebe3',
          200: '#bcd8ca',
          300: '#90bfa8',
          400: '#5e9d80',
          500: '#3c8061',
          600: '#2a6b4e',
          700: '#1f5540',
          800: '#103D30',
          900: '#0c2e24',
        },
        // Acento verde menta para puntos de estado, brillos y hover.
        aqua: {
          300: '#7fe8b4',
          400: '#34d399',
          500: '#10b981',
        },
      },
      fontFamily: {
        // Tipografía del sistema (sin dependencias externas): funciona sin red
        // y respeta la fuente nativa de cada sistema operativo.
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        // Sombras suaves y en capas para dar profundidad sin dureza.
        soft: '0 1px 2px rgba(16, 61, 48, 0.05), 0 8px 24px -12px rgba(16, 61, 48, 0.16)',
        lift: '0 2px 4px rgba(16, 61, 48, 0.06), 0 22px 48px -18px rgba(16, 61, 48, 0.30)',
      },
    },
  },
  plugins: [],
};
