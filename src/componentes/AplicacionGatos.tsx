import React, { useDeferredValue, useState } from 'react';
import {
  Container,
  Tabs,
  Tab,
  Box,
  Typography,
  AppBar,
  Toolbar,
} from '@mui/material';
import { DatoActual } from './DatoActual';
import { HistorialBusquedas } from './HistorialBusquedas';
import { useGatoControlador } from '../controladores/useGatoControlador';

interface PropsTabPanel {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: PropsTabPanel) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export const AplicacionGatos: React.FC = () => {
  const { estado, cambiarPestaña, refrescarGif } = useGatoControlador();

  const [valorTab, setValorTab] = useState<number>(0);
  const [mostrarHistorial, setMostrarHistorial] = useState<boolean>(false);
  const historialDiferido = useDeferredValue(estado.historial);

  const manejarCambioTab = (event: React.SyntheticEvent, nuevoValor: number) => {
    setValorTab(nuevoValor);

    if (nuevoValor === 1) {
      // Pinta el tab primero; monta el contenido y dispara la carga en el siguiente frame
      requestAnimationFrame(() => {
        setMostrarHistorial(true);
        cambiarPestaña('historial');
      });
    } else {
      // Al volver, oculta contenido pesado y cambia pestaña
      setMostrarHistorial(false);
      requestAnimationFrame(() => cambiarPestaña('actual'));
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar color='primary' position="static">
        <Toolbar>
          <Typography variant="h6" component="div" color='white' >
            CatGifs - Datos Curiosos de Gatos
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Box>
          <Tabs
            value={valorTab}
            onChange={manejarCambioTab}
            aria-label="pestañas de la aplicación"
            centered
            selectionFollowsFocus
            TabIndicatorProps={{ sx: { transition: 'none' } }}
          >
            <Tab label="Resultado Actual" disableRipple disableFocusRipple />
            <Tab label="Historial de Búsquedas" disableRipple disableFocusRipple />
          </Tabs>
        </Box>

        <TabPanel value={valorTab} index={0}>
          <DatoActual
            dato={{ DatoAleatorio: estado.datoActual, GifUrl: estado.gifUrl }}
            cargando={estado.cargandoDato}
            error={estado.error}
            onRefrescarGif={refrescarGif}
          />
        </TabPanel>

        <TabPanel value={valorTab} index={1}>
          {mostrarHistorial && (
            <HistorialBusquedas
              historial={historialDiferido}
              cargando={estado.cargandoHistorial}
              error={estado.error}
            />
          )}
        </TabPanel>
      </Container>
    </Box>
  );
}; 