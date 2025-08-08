import { useState, useEffect, useCallback, useRef } from 'react';
import type { EstadoAplicacion } from '../tipos';
import { GatoServicio } from '../servicios/gatoServicio';
import { obtenerPrimerasTresPalabras } from '../utilidades/formateo';

export const useGatoControlador = () => {
    const gatoServicio = GatoServicio.obtenerInstancia();

    const [estado, setEstado] = useState<EstadoAplicacion>({
        datoActual: '',
        gifUrl: '',
        historial: [],
        pestañaActiva: 'actual',
        cargandoDato: false,
        cargandoHistorial: false,
        error: null,
    });

    const haCargadoInicialRef = useRef(false);

    const establecerCargandoDato = useCallback((cargando: boolean) => {
        setEstado(prev => ({ ...prev, cargandoDato: cargando, error: null }));
    }, []);

    const establecerCargandoHistorial = useCallback((cargando: boolean) => {
        setEstado(prev => ({ ...prev, cargandoHistorial: cargando, error: null }));
    }, []);

    const establecerError = useCallback((error: string) => {
        setEstado(prev => ({ ...prev, error, cargandoDato: false, cargandoHistorial: false }));
    }, []);

    const cambiarPestaña = useCallback((pestaña: 'actual' | 'historial') => {
        if (pestaña === 'actual') {
            setEstado(prev => ({ ...prev, historial: [] }));
        }
        setEstado(prev => ({ ...prev, pestañaActiva: pestaña }));
    }, []);

    const cargarDatoInicial = useCallback(async () => {
        try {
            establecerCargandoDato(true);
            const respuestaConsultaFact = await gatoServicio.obtenerFact();
            if (respuestaConsultaFact.Exito && respuestaConsultaFact.Respuesta.length > 0) {
                const datoGato = respuestaConsultaFact.Respuesta[0];
                const palabrasClave = obtenerPrimerasTresPalabras(datoGato);
                const respuestaConsultaGif = await gatoServicio.obtenerSoloGif(palabrasClave);
                
                if (respuestaConsultaGif.Exito && respuestaConsultaGif.Respuesta.length > 0) {
                    const gifUrl = respuestaConsultaGif.Respuesta[0].GifUrl;
                    
                    // Guardar en historial después de obtener el GIF exitosamente
                    await gatoServicio.guardarHistorial(
                        datoGato,
                        gifUrl,
                        palabrasClave.split(' ')
                    );

                    setEstado(prev => ({
                        ...prev,
                        datoActual: datoGato,
                        gifUrl: gifUrl,
                        cargandoDato: false,
                        historial: []
                    }));
                } else {
                    establecerError(respuestaConsultaGif.Mensaje);
                }
            }
        } catch (error) {
            establecerError(error instanceof Error ? error.message : 'Error desconocido');
        }
    }, [establecerCargandoDato, establecerError, gatoServicio]);

    const refrescarGif = useCallback(async () => {
        if (!estado.datoActual) return;

        try {
            establecerCargandoDato(true);
            const palabrasClave = obtenerPrimerasTresPalabras(estado.datoActual);
            const respuestaConsulta = await gatoServicio.obtenerSoloGif(palabrasClave);
            if (respuestaConsulta.Exito && respuestaConsulta.Respuesta.length > 0) {
                const nuevoGifUrl = respuestaConsulta.Respuesta[0].GifUrl;
                
                // Guardar en historial después de obtener el GIF exitosamente
                await gatoServicio.guardarHistorial(
                    estado.datoActual,
                    nuevoGifUrl,
                    palabrasClave.split(' ')
                );

                setEstado(prev => ({
                    ...prev,
                    gifUrl: nuevoGifUrl,
                    cargandoDato: false,
                }));
            }
            else if (!respuestaConsulta.Exito && respuestaConsulta.Respuesta.length === 0 && respuestaConsulta.Mensaje !== '') {
                establecerError(respuestaConsulta.Mensaje);
            }
        } catch (error) {
            establecerError(error instanceof Error ? error.message : 'Error al refrescar GIF');
        }
    }, [estado.datoActual, establecerCargandoDato, establecerError, gatoServicio]);

    const cargarHistorial = useCallback(async () => {
        try {
            establecerCargandoHistorial(true);
            const respuestaConsulta = await gatoServicio.obtenerHistorial();
            if (respuestaConsulta.Exito && respuestaConsulta.Respuesta.length > 0) {
                setEstado(prev => ({ ...prev, historial: respuestaConsulta.Respuesta, cargandoHistorial: false }));
            } else {
                establecerError(respuestaConsulta.Mensaje);
            }
        } catch (error) {
            establecerError(error instanceof Error ? error.message : 'Error al cargar historial');
        }
    }, [establecerCargandoHistorial, establecerError, gatoServicio]);

    useEffect(() => {
        if (haCargadoInicialRef.current) return;
        haCargadoInicialRef.current = true;
        cargarDatoInicial();
    }, [cargarDatoInicial]);

    useEffect(() => {
        if (estado.pestañaActiva === 'historial') {
            cargarHistorial();
        }
    }, [estado.pestañaActiva, cargarHistorial]);

    return { estado, cambiarPestaña, refrescarGif };
};