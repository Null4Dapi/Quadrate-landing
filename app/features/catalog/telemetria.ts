import destinoConfig from "../../../config/destino.json";
import type { CocheraEnriquecida, EstadoAforo } from "./types";

export interface AforoEnVivo {
  plazasDisponibles: number;
  estadoAforo: EstadoAforo;
  tarifaHora?: number;
}

export interface TelemetriaDatos {
  plazasDisponibles?: number;
  plazasLibres?: number;
  porcentajeOcupacion?: number;
  estadoAforo?: string;
  tarifaHora?: number;
}

export interface TelemetriaPayload {
  tipo?: string;
  cocheraId?: string;
  nombreCochera?: string;
  distrito?: string;
  timestamp?: string;
  mensaje?: string;
  message?: string;
  titulo?: string;
  datos?: TelemetriaDatos;
}

const MODOS_SIMULADOS = new Set(["simulado", "local", "off", "disabled"]);

/**
 * Convierte la URL base `/ws` de Cloud Run al endpoint dedicado `/ws-telemetria`.
 */
export function aUrlTelemetria(wsUrl: string): string {
  return wsUrl.replace(/\/ws\/?$/, "/ws-telemetria");
}

/**
 * Resuelve el endpoint WebSocket: prioriza `NEXT_PUBLIC_WS_URL` si es real,
 * permite desactivarlo explícitamente con `simulado`/`off` y usa `config/destino.json` como respaldo.
 */
export function resolverUrlWebSocket(
  envUrl?: string,
  destinoWsUrl: string = destinoConfig.wsUrl
): string | null {
  const configured = envUrl?.trim();
  if (configured) {
    if (MODOS_SIMULADOS.has(configured.toLowerCase())) {
      return null;
    }
    if (!configured.includes("api-ejemplo.quadrate.pe")) {
      return configured;
    }
  }

  const fallback = destinoWsUrl?.trim();
  return fallback ? aUrlTelemetria(fallback) : null;
}

/**
 * Extrae y normaliza los campos de aforo en vivo emitidos por `/ws-telemetria`.
 */
export function extraerAforoEnVivo(
  payload: TelemetriaPayload,
  plazasTotalesFallback = 100
): AforoEnVivo | null {
  const datos = payload.datos;
  if (!datos) return null;

  const plazasRaw =
    typeof datos.plazasDisponibles === "number"
      ? datos.plazasDisponibles
      : datos.plazasLibres;

  if (typeof plazasRaw !== "number" || !Number.isFinite(plazasRaw)) {
    return null;
  }

  const plazasDisponibles = Math.max(0, Math.round(plazasRaw));
  const estadoAforo: EstadoAforo =
    datos.estadoAforo === "critico" ||
    datos.estadoAforo === "medio" ||
    datos.estadoAforo === "disponible"
      ? datos.estadoAforo
      : plazasDisponibles <= 5
        ? "critico"
        : plazasDisponibles / Math.max(1, plazasTotalesFallback) < 0.2
          ? "medio"
          : "disponible";

  const tarifaHora =
    typeof datos.tarifaHora === "number" &&
    Number.isFinite(datos.tarifaHora) &&
    datos.tarifaHora > 0
      ? datos.tarifaHora
      : undefined;

  return { plazasDisponibles, estadoAforo, tarifaHora };
}

/**
 * Fusiona los valores de aforo en vivo sobre una cochera del catálogo sin mutar la base.
 */
export function aplicarAforoEnVivo(
  cochera: CocheraEnriquecida,
  vivo?: AforoEnVivo
): CocheraEnriquecida {
  if (!vivo) return cochera;

  const plazasDisponibles = Math.min(
    cochera.plazasTotales,
    Math.max(0, vivo.plazasDisponibles)
  );

  return {
    ...cochera,
    plazasDisponibles,
    estadoAforo: vivo.estadoAforo,
    tarifaHora: vivo.tarifaHora ?? cochera.tarifaHora,
  };
}
