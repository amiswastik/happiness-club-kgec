/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './scripts/**/*.js', './config/**/*.js'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        linen: '#FFFFFF',
        sand: '#EBE6DF',
        oat: '#F2EFE9',
        sage: {
          DEFAULT: '#7A9E7E',
          hover: '#648668',
          deep: '#08140A',
          muted: '#466749',
        },
        terracotta: {
          DEFAULT: '#E09F7D',
          tint: '#FDF6F2',
          pill: '#FBECE3',
          text: '#7A4226',
        },
        charcoal: '#2C302E',
        slate: '#636966',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        ambient: '0 8px 24px -4px rgba(44, 48, 46, 0.045)',
        'ambient-hover': '0 14px 32px -4px rgba(44, 48, 46, 0.085)',
        'terracotta-soft': '0 8px 24px -4px rgba(224, 159, 125, 0.14)',
        'terracotta-hover': '0 14px 32px -4px rgba(224, 159, 125, 0.22)',
      },
    },
  },
  plugins: [],
};
