"use client";

import { useEffect, useRef, useState } from "react";
import { DATOS_COCHERAS_INICIALES } from "../../features/catalog/datos-cocheras";
import type { CocheraEnriquecida } from "../../features/catalog/types";
import { useAppStore } from "../../store/appStore";
import { aplicarTemaVisualDOM } from "../../store/syncChannel";
import { CatalogoRemoto } from "./CatalogoRemoto";
import { ContenedorLive } from "./ContenedorLive";
import {
  TelemetriaDrawerZustand,
  ToastNotificacionZustand,
  type EstadoWebSocket,
} from "./NotificacionesPanel";
import { SimuladorReserva } from "./SimuladorReserva";

interface TelemetriaPayload {
  tipo?: string;
  cocheraId?: string;
  nombreCochera?: string;
  timestamp?: string;
  mensaje?: string;
  message?: string;
}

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

function resolverUrlWebSocket(): string | null {
  const configured = process.env.NEXT_PUBLIC_WS_URL?.trim();
  if (!configured || configured.includes("api-ejemplo.quadrate.pe")) {
    return null;
  }
  return configured;
}

export function QuadrateLiveApp() {
  const [cocheraSeleccionada, setCocheraSeleccionada] = useState<CocheraEnriquecida | null>(null);
  const [estadoWs, setEstadoWs] = useState<EstadoWebSocket>("conectando");
  const [cocheraActualizadaId, setCocheraActualizadaId] = useState<string | null>(null);
  const [estaPausado, setEstaPausado] = useState<boolean>(false);

  const socketRef = useRef<WebSocket | null>(null);
  const estaPausadoRef = useRef<boolean>(estaPausado);
  const indiceSimulacionRef = useRef<number>(0);

  // Mantiene el estado de pausa en un ref para NO cerrar ni reabrir el WebSocket al pausar.
  useEffect(() => {
    estaPausadoRef.current = estaPausado;
  }, [estaPausado]);

  // Sincronización del tema visual (Zustand + BroadcastChannel)
  const temaStore = useAppStore((state) => state.theme);
  useEffect(() => {
    aplicarTemaVisualDOM(temaStore);
  }, [temaStore]);

  const wsUrl = resolverUrlWebSocket();

  // Ciclo de vida único de conexión WebSocket: conectar al montar, limpiar al desmontar.
  useEffect(() => {
    if (!wsUrl) {
      setEstadoWs("simulado");
      return;
    }

    let activo = true;
    let ws: WebSocket | null = null;
    let reconexionTimer: ReturnType<typeof setTimeout> | null = null;
    let highlightTimer: ReturnType<typeof setTimeout> | null = null;
    let intentos = 0;

    const conectarWebSocket = () => {
      if (!activo) return;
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

            if (dato.cocheraId) {
              setCocheraActualizadaId(dato.cocheraId);
              if (highlightTimer) clearTimeout(highlightTimer);
              highlightTimer = setTimeout(() => setCocheraActualizadaId(null), 2500);
            }
          } catch {
            // Trama JSON malformada ignorada de forma segura
          }
        };

        ws.onclose = () => {
          if (!activo) return;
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

    conectarWebSocket();

    return () => {
      activo = false;
      if (reconexionTimer) clearTimeout(reconexionTimer);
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
          cocheraSeleccionada && (
            <SimuladorReserva
              cochera={cocheraSeleccionada}
              onCerrar={() => setCocheraSeleccionada(null)}
            />
          )
        }
      >
        <CatalogoRemoto
          cocheraSeleccionada={cocheraSeleccionada}
          onSeleccionarCochera={(cochera) => setCocheraSeleccionada(cochera)}
          cocheraActualizadaId={cocheraActualizadaId}
        />
      </ContenedorLive>
    </>
  );
}
