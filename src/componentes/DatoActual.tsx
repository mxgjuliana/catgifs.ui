import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import type { PropsDatoActual } from '../interfaces/props';

export const DatoActual: React.FC<PropsDatoActual> = ({
  dato,
  cargando,
  error,
  onRefrescarGif,
}) => {
  if (!dato) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card sx={{ maxWidth: 800, mx: 'auto', mt: 2 }}>
      <CardContent>
        <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3} alignItems="center">
          {/* GIF a la izquierda */}
          <Box flex="1" display="flex" justifyContent="center" alignItems="center" minHeight="300px">
            {cargando ? (
              <CircularProgress />
            ) : error ? (
              <Alert severity="error" sx={{ maxWidth: '100%' }}>
                {error}
              </Alert>
            ) : (
              <img
                src={dato.GifUrl}
                alt="GIF de gato"
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  borderRadius: '8px',
                }}
              />
            )}
          </Box>

          {/* Texto a la derecha */}
          <Box flex="1" display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="300px" textAlign="center">
            <Typography variant="h6" component="h2" gutterBottom sx={{ mb: 3 }}>
              Dato Curioso del Gato
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                mb: 3,
                lineHeight: 1.6,
                fontSize: '1.1rem',
              }}
            >
              {dato.DatoAleatorio}
            </Typography>

            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={onRefrescarGif}
              disabled={cargando}
              sx={{ mt: 2 }}
              color="primary"
            >
              {cargando ? 'Refrescando...' : 'Refrescar GIF'}
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}; 