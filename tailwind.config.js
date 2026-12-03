/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#5425B8',
          'purple-dark': '#3F1A91',
          blue: '#2878FF',
          'blue-dark': '#1A5FD6',
          yellow: '#FFD447',
          lavender: '#F4F0FF',
          ink: '#1B1338'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Baloo 2"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(84, 37, 184, 0.25)',
        card: '0 20px 45px -20px rgba(27, 19, 56, 0.35)',
        glow: '0 12px 35px -10px rgba(40, 120, 255, 0.55)',
        'btn-3d': '0 5px 0 0 #3F1A91'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem'
      }
    }
  },
  plugins: []
};
