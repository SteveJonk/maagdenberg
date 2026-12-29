tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'] },
      colors: {
        navy:  { DEFAULT: '#112370', deep: '#0A1B5C99', ink: '#0C1A52' },
        blue:   '#1766B5',
        sky: { DEFAULT: '#79B8F2', dark: '#1766B5', soft: '#DCEAFB' },
        lime:  { DEFAULT: '#B9DC1E', dark: '#A2C413', deep: '#5E7300', soft: '#F7FBDF' },
        mist:  '#E9F1FB',
        slate2:'#4E5C78',
      },
      borderRadius: { '4xl': '2rem' },
      maxWidth: { page: '1180px' },
    }
  }
}
