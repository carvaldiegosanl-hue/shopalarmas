/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './404.html'],
  darkMode: 'class',
  // Clases que solo aparecen desde JavaScript y que Tailwind no puede detectar
  // leyendo el HTML.
  safelist: ['text-brand-cyan', 'text-brand-red'],
  theme: {
    extend: {
      colors: {
        'surface-container-low': '#f2f4f6',
        'surface-container-lowest': '#ffffff',
        'on-surface-variant': '#44474d',
        surface: '#f7f9fb',
        'on-surface': '#191c1e',
        'outline-variant': '#c5c6cd',
        // Un poco mas oscuro que el rojo del logo (#EF233C) para que el texto
        // blanco de los botones se lea bien (contraste minimo 4,5:1).
        'brand-red': '#D91E36',
        'brand-red-dark': '#B3172B',
        'brand-navy': '#0d1c32',
        'brand-cyan': '#50d9fe',
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.25rem',
        xl: '0.5rem',
        // Ojo: 'full' es el token de Tailwind para circulos y pildoras.
        // Debe quedarse en 9999px; sobrescribirlo deforma todo lo redondo del sitio.
      },
      spacing: {
        'margin-desktop': '48px',
        'margin-mobile': '16px',
        'container-max': '1280px',
        gutter: '24px',
      },
      maxWidth: {
        'container-max': '1280px',
      },
      fontFamily: {
        'headline-md': ['Inter', 'system-ui', 'sans-serif'],
        'body-lg': ['Inter', 'system-ui', 'sans-serif'],
        'headline-lg': ['Inter', 'system-ui', 'sans-serif'],
        'body-md': ['Inter', 'system-ui', 'sans-serif'],
        'label-md': ['Inter', 'system-ui', 'sans-serif'],
        'display-lg': ['Inter', 'system-ui', 'sans-serif'],
        'label-sm': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.05em', fontWeight: '500' }],
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
