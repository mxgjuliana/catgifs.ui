import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AplicacionGatos } from './componentes/AplicacionGatos';
import { tema } from './configuracion/tema';

function App() {
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      <AplicacionGatos />
    </ThemeProvider>
  );
}

export default App;
