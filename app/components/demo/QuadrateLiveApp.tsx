"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { DATOS_COCHERAS_INICIALES } from "../../features/catalog/datos-cocheras";
import {
  aplicarAforoEnVivo,
  extraerAforoEnVivo,
  resolverUrlWebSocket,
  type AforoEnVivo,
  type TelemetriaPayload,
} from "../../features/catalog/telemetria";
import type { CocheraEnriquecida } from "../../features/catalog/types";
import { useAppStore } from "../../store/appStore";
import { aplicarTemaVisualDOM } from "../../store/syncChannel";
import { CatalogoRemoto } from "./CatalogoRemoto";
import { ContenedorLive } from "./ContenedorLive";
import { ToastNotificacionZustand, type EstadoWebSocket } from "./NotificacionesPanel";

const SimuladorReserva = dynamic(
  () => import("./SimuladorReserva").then((mod) => mod.SimuladorReserva),
  { ssr: false }
);

const TelemetriaDrawerZustand = dynamic(
  () => import("./NotificacionesPanel").then((mod) => mod.TelemetriaDrawerZustand),
  { ssr: false }
);

const EVENTOS_SIMULADOS = [
  {
    tipo: "ingreso",
    cocheraId: "cochera-begonias",
    nombreCochera: "Playa Las Begonias Central",
    mensaje: "Lectura LPR en Portón 1: ingreso validado, 13 plazas disponibles.",
  },
  {
    tipo: "aforo_critico",
    cocheraId: "cochera-larco",
    nombreCochera: "Estacionamiento Larco Miraflores",
    mensaje: "Aforo crítico alcanzado (91%): quedan 4 plazas activas.",
  },
  {
    tipo: "reserva_eta",
    cocheraId: "cochera-polo",
    nombreCochera: "Cochera Polo Hunt",
    mensaje: "Reserva dinámica ETA 10 min bloqueada sin costo previo.",
  },
  {
    tipo: "salida",
    cocheraId: "cochera-canaval",
    nombreCochera: "Estacionamiento Canaval y Moreyra",
    mensaje: "Checkout fraccionado 1h 15m completado (S/ 11.25).",
  },
] as const;

export function QuadrateLiveApp() {
  const [cocheraSeleccionada, setCocheraSeleccionada] = useState<CocheraEnriquecida | null>(null);
  const [estadoWs, setEstadoWs] = useState<EstadoWebSocket>("conectando");
  const [cocheraActualizadaId, setCocheraActualizadaId] = useState<string | null>(null);
  const [estaPausado, setEstaPausado] = useState<boolean>(false);
  const [aforoEnVivo, setAforoEnVivo] = useState<Record<string, AforoEnVivo>>({});

  const socketRef = useRef<WebSocket | null>(null);
  const estaPausadoRef = useRef<boolean>(estaPausado);
  const indiceSimulacionRef = useRef<number>(0);

  useEffect(() => {
    estaPausadoRef.current = estaPausado;
  }, [estaPausado]);

  const temaStore = useAppStore((state) => state.theme);
  useEffect(() => {
    aplicarTemaVisualDOM(temaStore);
  }, [temaStore]);

  const wsUrl = resolverUrlWebSocket(process.env.NEXT_PUBLIC_WS_URL);

  useEffect(() => {
    if (!wsUrl) {
      setEstadoWs("simulado");
      return;
    }

    let activo = true;
    let ws: WebSocket | null = null;
    let reconexionTimer: ReturnType<typeof setTimeout> | null = null;
    let highlightTimer: ReturnType<typeof setTimeout> | null = null;
    let segundoPlanoTimer: ReturnType<typeof setTimeout> | null = null;
    let intentos = 0;

    const limpiarTimers = () => {
      if (reconexionTimer) {
        clearTimeout(reconexionTimer);
        reconexionTimer = null;
      }
      if (segundoPlanoTimer) {
        clearTimeout(segundoPlanoTimer);
        segundoPlanoTimer = null;
      }
    };

    const conectarWebSocket = () => {
      if (!activo || document.hidden) return;
      if (
        socketRef.current &&
        (socketRef.current.readyState === WebSocket.OPEN ||
          socketRef.current.readyState === WebSocket.CONNECTING)
      ) {
        return;
      }

      setEstadoWs(intentos > 0 ? "reconectando" : "conectando");

      try {
        ws = new WebSocket(wsUrl);
        socketRef.current = ws;

        ws.onopen = () => {
          if (!activo) return;
          intentos = 0;
          setEstadoWs("en vivo");
        };

        ws.onmessage = (evento: MessageEvent<string>) => {
          if (!activo || estaPausadoRef.current) return;

          try {
            const dato = JSON.parse(evento.data) as TelemetriaPayload;
            const aforo = dato.cocheraId ? extraerAforoEnVivo(dato) : null;

            if (dato.cocheraId && aforo) {
              const id = dato.cocheraId;
              setAforoEnVivo((prev) => ({ ...prev, [id]: aforo }));
            }

            const esSincronizacionInicial = dato.tipo === "conexion" && Boolean(dato.cocheraId);
            if (!esSincronizacionInicial) {
              const idItem = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
              useAppStore.getState().addNotification({
                id: idItem,
                tipo: dato.tipo || "operativo",
                nombreCochera: dato.nombreCochera || "",
                timestamp: dato.timestamp || new Date().toLocaleTimeString("es-PE"),
                message: String(
                  dato.mensaje ||
                    dato.message ||
                    `Evento operativo: Cochera ${dato.cocheraId || "Lima"}`
                ),
                createdAt: new Date().toISOString(),
              });
            }

            if (dato.cocheraId && dato.tipo !== "conexion") {
              setCocheraActualizadaId(dato.cocheraId);
              if (highlightTimer) clearTimeout(highlightTimer);
              highlightTimer = setTimeout(() => setCocheraActualizadaId(null), 2500);
            }
          } catch {
            // Trama JSON malformada ignorada de forma segura
          }
        };

        ws.onclose = (evento: CloseEvent) => {
          if (socketRef.current === ws) {
            socketRef.current = null;
          }
          if (!activo) return;

          if (evento.code === 4002 || document.hidden) {
            setEstadoWs("desconectado");
            return;
          }

          if (evento.code === 1008) {
            setEstadoWs("desconectado");
            useAppStore.getState().addNotification({
              id: `${Date.now()}-ws-1008`,
              tipo: "operativo",
              nombreCochera: "Cloud Run WS",
              timestamp: new Date().toLocaleTimeString("es-PE"),
              message:
                "Conexión rechazada por origen (código 1008): autorizá este dominio en ALLOWED_ORIGINS.",
              createdAt: new Date().toISOString(),
            });
            return;
          }

          if (evento.code === 4000) {
            intentos = 0;
            setEstadoWs("reconectando");
            reconexionTimer = setTimeout(conectarWebSocket, 1000);
            return;
          }

          if (intentos < 3) {
            intentos += 1;
            setEstadoWs("reconectando");
            reconexionTimer = setTimeout(conectarWebSocket, 3000 * intentos);
          } else {
            setEstadoWs("desconectado");
          }
        };

        ws.onerror = () => {
          if (!activo) return;
          setEstadoWs("desconectado");
          ws?.close();
        };
      } catch {
        setEstadoWs("desconectado");
      }
    };

    const manejarVisibilidad = () => {
      if (!activo) return;
      if (document.hidden) {
        if (segundoPlanoTimer) clearTimeout(segundoPlanoTimer);
        segundoPlanoTimer = setTimeout(() => {
          if (document.hidden && socketRef.current && socketRef.current.readyState <= WebSocket.OPEN) {
            socketRef.current.close(4002, "segundo plano");
          }
        }, 60_000);
      } else {
        if (segundoPlanoTimer) {
          clearTimeout(segundoPlanoTimer);
          segundoPlanoTimer = null;
        }
        if (!socketRef.current || socketRef.current.readyState === WebSocket.CLOSED) {
          intentos = 0;
          conectarWebSocket();
        }
      }
    };

    document.addEventListener("visibilitychange", manejarVisibilidad);
    conectarWebSocket();

    return () => {
      activo = false;
      document.removeEventListener("visibilitychange", manejarVisibilidad);
      limpiarTimers();
      if (highlightTimer) clearTimeout(highlightTimer);
      if (ws) {
        ws.onclose = null;
        ws.onerror = null;
        ws.close();
      }
      socketRef.current = null;
    };
  }, [wsUrl]);

  const simularEventoGarita = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ accion: "simular_evento" }));
      return;
    }

    if (estaPausadoRef.current) return;

    const plantilla =
      EVENTOS_SIMULADOS[indiceSimulacionRef.current % EVENTOS_SIMULADOS.length] ??
      EVENTOS_SIMULADOS[0];
    indiceSimulacionRef.current += 1;

    const cocheraFallback = DATOS_COCHERAS_INICIALES[0];
    const cocheraId = plantilla.cocheraId || cocheraFallback.id;

    useAppStore.getState().addNotification({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tipo: plantilla.tipo,
      nombreCochera: plantilla.nombreCochera,
      timestamp: new Date().toLocaleTimeString("es-PE"),
      message: plantilla.mensaje,
      createdAt: new Date().toISOString(),
    });

    setCocheraActualizadaId(cocheraId);
    window.setTimeout(() => setCocheraActualizadaId(null), 2500);
  };

  const cocheraSeleccionadaActiva = cocheraSeleccionada
    ? aplicarAforoEnVivo(cocheraSeleccionada, aforoEnVivo[cocheraSeleccionada.id])
    : null;

  return (
    <>
      <ToastNotificacionZustand />

      <ContenedorLive
        titulo="Playas de Estacionamiento en Lima"
        subtitulo="Consultá disponibilidad en vivo, tarifas dinámicas por hora y asegurá tu plaza al instante."
        feedTelemetria={
          <TelemetriaDrawerZustand
            estaPausado={estaPausado}
            onAlternarPausa={() => setEstaPausado((p) => !p)}
            onSimularEvento={simularEventoGarita}
            estadoWs={estadoWs}
            wsEndpointLabel={wsUrl || "modo-simulado://quadrate-local"}
          />
        }
        panelDetalle={
          cocheraSeleccionadaActiva && (
            <SimuladorReserva
              cochera={cocheraSeleccionadaActiva}
              onCerrar={() => setCocheraSeleccionada(null)}
            />
          )
        }
      >
        <CatalogoRemoto
          cocheraSeleccionada={cocheraSeleccionadaActiva}
          onSeleccionarCochera={(cochera) => setCocheraSeleccionada(cochera)}
          cocheraActualizadaId={cocheraActualizadaId}
          aforoEnVivo={aforoEnVivo}
        />
      </ContenedorLive>
    </>
  );
}
