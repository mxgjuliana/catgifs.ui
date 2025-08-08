// Utilidades para colores del tema

export const PALETA_COLORES = {
  primary: {
    main: '#55ae81',
    light: '#64b5f6',
    dark: '#1976d2',
  },
  secondary: {
    main: '#2f8359',
    light: '#ffb74d',
    dark: '#f57c00',
  },
  background: {
    default: '#f5f5f5',
    paper: '#ffffff',
  },
  text: {
    primary: '#333333',
    secondary: '#666666',
    white: '#ffffff',
  },
} as const;

export const obtenerColor = (categoria: keyof typeof PALETA_COLORES, variante: string = 'main') => {
  return PALETA_COLORES[categoria][variante as keyof typeof PALETA_COLORES[typeof categoria]];
}; 