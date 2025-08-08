// Utilidades para formateo de datos

export const formatearFecha = (fecha: string): string => {
  return new Date(fecha).toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const obtenerPrimerasTresPalabras = (texto: string): string => {
  return texto.split(' ').slice(0, 3).join(' ');
}; 