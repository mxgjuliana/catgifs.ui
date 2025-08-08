import { createTheme } from '@mui/material/styles';
import { PALETA_COLORES } from '../utilidades/colores';

export const tema = createTheme({
  palette: {
    primary: {
      main: PALETA_COLORES.primary.main,
      light: PALETA_COLORES.primary.light,
      dark: PALETA_COLORES.primary.dark,
    },
    secondary: {
      main: PALETA_COLORES.secondary.main,
      light: PALETA_COLORES.secondary.light,
      dark: PALETA_COLORES.secondary.dark,
    },
    background: {
      default: PALETA_COLORES.background.default,
      paper: PALETA_COLORES.background.paper,
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 400,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 12,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
          color: PALETA_COLORES.text.white,
          '&:hover': {
            backgroundColor: PALETA_COLORES.secondary.main,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': {
            outline: 'none',
          },
          '&:focus': {
            outline: 'none',
          },
          '&.Mui-selected': {
            outline: 'none',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTabs-indicator': {
            backgroundColor: PALETA_COLORES.primary.main,
          },
        },
      },
    },
  },
}); 