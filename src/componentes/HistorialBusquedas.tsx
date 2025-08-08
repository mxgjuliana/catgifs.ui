import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import type { PropsHistorialBusquedas } from '../interfaces/props';
import { formatearFecha } from '../utilidades/formateo';

export const HistorialBusquedas: React.FC<PropsHistorialBusquedas> = ({
  historial,
  cargando,
  error,
}) => {


  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  if (cargando) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card sx={{ mx: 'auto', mt: 2 }}>
      <CardContent>
        {historial.length === 0 ? (
          <Typography variant="body1" textAlign="center" sx={{ py: 4 }}>
            No hay búsquedas en el historial
          </Typography>
        ) : (
          <TableContainer component={Paper} sx={{ maxHeight: '60vh' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Fecha de Búsqueda</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Dato del Gato</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Palabras Clave</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>URL del GIF</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {historial.map((item, index) => (
                  <TableRow key={index} hover>
                    <TableCell>
                      {formatearFecha(item.Fecha)}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 300 }}>
                      <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                        {item.DatoGato}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" gap={0.5} flexWrap="wrap">
                        {item.PalabrasClave.map((palabra, idx) => (
                          <Chip
                            key={idx}
                            label={palabra}
                            size="small"
                            variant="outlined"
                            sx={{ mb: 0.5 }}
                          />
                        ))}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 200 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          wordBreak: 'break-all',
                          fontSize: '0.75rem',
                          color: 'text.secondary',
                        }}
                      >
                        {item.UrlGif}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}; 