/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    // Esta línea es crucial para encontrar las clases en todos tus nuevos componentes
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bienza-turquesa': '#10CBDE', // [cite: 196]
        'bienza-azul': '#3E6CB4', // [cite: 203]
        'bienza-gris': '#8D8D8D', // [cite: 198]
        'bienza-oscuro': '#575756', // [cite: 201]
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      fontFamily: {
        title: ['var(--font-title)'],
        'sub-title': ['var(--font-sub-title)'],
        body: ['var(--font-body)'],
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 25s linear infinite',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
