module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      sm: '375px',
      md: '500px',
      lg: '976px',
      xl: '1440px',
    },
    extend: {
      colors: {
        mediumWhite: '#FAFAFA',
        darkCyan: '#4d96a9',
        hoverCyan: '#71c0d4',
        lightCyan: '#8fe3f9',
        violet: '#855fb1',
        hoverViolet: '#b18bdd',
        lightViolet: '#d988ff',
        gray: '#87879d',
        darkGray: '#28283d',
      },
       fontFamily: {
        'red-hat': ['Red Hat Display', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
