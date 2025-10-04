import { createTheme } from '@mui/material/styles';

// A custom luxury theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1a1a1a', // Sophisticated black
      light: '#2d2d2d',
      dark: '#000000',
    },
    secondary: {
      main: '#c9a668', // Elegant gold
      light: '#dbb876',
      dark: '#b8954e',
    },
    background: {
      default: '#ffffff',
      paper: '#fafafa',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: [
      '"Cormorant Garamond"',
      '"Playfair Display"',
      'Georgia',
      'serif',
    ].join(','),
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.05em',
      fontSize: '4rem',
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.05em',
      fontSize: '3rem',
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: '0.03em',
      fontSize: '2.5rem',
    },
    h4: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: '0.03em',
      fontSize: '2rem',
    },
    h5: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: '0.02em',
      fontSize: '1.5rem',
    },
    h6: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      fontSize: '0.875rem',
    },
    body1: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '1rem',
      lineHeight: 1.8,
      letterSpacing: '0.01em',
    },
    body2: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '0.875rem',
      lineHeight: 1.6,
      letterSpacing: '0.01em',
    },
    button: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '12px 32px',
          transition: 'all 0.3s ease',
        },
        outlined: {
          borderWidth: '1px',
          '&:hover': {
            borderWidth: '1px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: 'none',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
          },
        },
      },
    },
  },
});

export default theme;
