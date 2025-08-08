// Tipos para la aplicación CatGifs

export interface IRespuesta<T> {
  Exito: boolean,
  Respuesta: T[],
  Mensaje: string
}

export interface IDatoGato {
  DatoAleatorio: string;
  GifUrl: string;
}

export interface IGifSolo {
  GifUrl: string;
}

export interface IHistorialItem {
  Id: {
    Timestamp: number;
    CreationTime: string;
  };
  Fecha: string;
  DatoGato: string;
  PalabrasClave: string[];
  UrlGif: string;
}

export interface EstadoAplicacion {
  datoActual: string;
  gifUrl: string;
  historial: IHistorialItem[];
  pestañaActiva: 'actual' | 'historial';
  cargandoDato: boolean;
  cargandoHistorial: boolean;
  error: string | null;
} 