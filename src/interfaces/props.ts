// Interfaces para props de componentes

import type { IDatoGato, IHistorialItem } from '../tipos';

export interface PropsDatoActual {
  dato: IDatoGato | null;
  cargando: boolean;
  error: string | null;
  onRefrescarGif: () => void;
}

export interface PropsHistorialBusquedas {
  historial: IHistorialItem[];
  cargando: boolean;
  error: string | null;
}

export interface PropsAplicacionGatos {
  // Props para el componente principal si es necesario
} 