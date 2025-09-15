import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6941c6',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#907cff',
      contrastText: '#ffffff'
    },
    success: {
      main: '#12b76a',
      light: '#039855',
      contrastText: '#ffffff'
    },
    info: {
      main: '#069afc',
      contrastText: '#ffffff'
    },
    text: {
      primary: '#181d27',
      secondary: '#535862'
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff'
    },
    error: {
      main: '#d92d20'
    },
    grey: {
      400: '#a4a7ae'
    }
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: {
      fontSize: '60px',
      fontWeight: 600,
      letterSpacing: '-1.20px',
      lineHeight: '72px'
    },
    h4: {
      fontSize: '36px',
      fontWeight: 600,
      letterSpacing: '-0.72px'
    },
    h5: {
      fontSize: '30px',
      fontWeight: 600
    },
    h6: {
      fontSize: '20px',
      fontWeight: 600,
      letterSpacing: '1px'
    },
    subtitle1: {
      fontSize: '20px',
      fontWeight: 500,
      lineHeight: '30px'
    },
    body1: {
      fontSize: '16px',
      fontWeight: 600
    },
    body2: {
      fontSize: '14px',
      fontWeight: 500
    },
    caption: {
      fontSize: '12px',
      fontWeight: 600
    }
  },
  shape: {
    borderRadius: 12
  }
});

export default theme;