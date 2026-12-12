"use client";

import { useAppStore } from "./appStore";
import {
  aplicarTemaDOM,
  guardarTema,
  sanitizarTema,
  type ThemeMode,
} from "../lib/theme";

interface ThemeBroadcastMessage {
  type: "THEME_CHANGED";
  theme: ThemeMode;
}

const NOMBRE_CANAL = "experiencias-sync";
let channel: BroadcastChannel | null = null;

function asegurarCanal(): BroadcastChannel | null {
  if (typeof window === "undefined" || !("BroadcastChannel" in window)) {
    return null;
  }
  if (!channel) {
    try {
      channel = new BroadcastChannel(NOMBRE_CANAL);
      channel.onmessage = (event: MessageEvent<ThemeBroadcastMessage>) => {
        if (event.data?.type === "THEME_CHANGED") {
          const nuevoTema = sanitizarTema(event.data.theme);
          useAppStore.getState().setTheme(nuevoTema);
          aplicarTemaDOM(nuevoTema);
        }
      };
    } catch {
      channel = null;
    }
  }
  return channel;
}

if (typeof window !== "undefined") {
  asegurarCanal();
}

export function aplicarTemaVisualDOM(tema: ThemeMode): void {
  aplicarTemaDOM(tema);
}

/**
 * Conmuta el tema en Zustand, actualiza el DOM y sincroniza otras pestañas vía BroadcastChannel.
 */
export function changeTheme(theme: ThemeMode): void {
  const seguro = sanitizarTema(theme);
  guardarTema(seguro);
  useAppStore.getState().setTheme(seguro);
  aplicarTemaDOM(seguro);

  const activo = asegurarCanal();
  if (activo) {
    try {
      const payload: ThemeBroadcastMessage = { type: "THEME_CHANGED", theme: seguro };
      activo.postMessage(payload);
    } catch {
      // Canal cerrado o no disponible
    }
  }
}

export function closeThemeSync(): void {
  if (channel) {
    channel.close();
    channel = null;
  }
}
