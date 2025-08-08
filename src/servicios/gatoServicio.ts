import axios from 'axios';
import type { IDatoGato, IGifSolo, IHistorialItem, IRespuesta } from '../tipos';

const URL_BASE = 'https://localhost:7147/api/Gato';

export class GatoServicio {
  private static instancia: GatoServicio;

  private constructor() {}

  public static obtenerInstancia(): GatoServicio {
    if (!GatoServicio.instancia) {
      GatoServicio.instancia = new GatoServicio();
    }
    return GatoServicio.instancia;
  }

  async obtenerFact(): Promise<IRespuesta<string>> {
    try {
      const respuesta = await axios.get<IRespuesta<string>>(`${URL_BASE}/fact`);
      return respuesta.data;
    } catch (error) {
      throw new Error('Error al obtener el dato');
    }
  }

  async obtenerSoloGif(palabrasClave: string): Promise<IRespuesta<IGifSolo>> {
    try {
      const respuesta = await axios.get<IRespuesta<IGifSolo>>(`${URL_BASE}/gif?query=${encodeURIComponent(palabrasClave)}`);
      return respuesta.data;
    } catch (error) {
      throw new Error('Error al obtener solo el GIF');
    }
  }

  async obtenerHistorial(): Promise<IRespuesta<IHistorialItem>> {
    try {
      const respuesta = await axios.get<IRespuesta<IHistorialItem>>(`${URL_BASE}/history`);
      return respuesta.data;
    } catch (error) {
      throw new Error('Error al obtener el historial');
    }
  }

  async guardarHistorial(datoGato: string, urlGif: string, palabrasClave: string[]): Promise<void> {
    try {
      await axios.post(`${URL_BASE}/guardarhistorial`, {
        DatoGato: datoGato,
        UrlGif: urlGif,
        PalabrasClave: palabrasClave,
      });
    } catch (error) {
      throw new Error('Error al guardar el historial');
    }
  }
} 