"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { guardarTema, type ThemeMode } from "../lib/theme";

export type TipoNotificacion =
  | "ingreso"
  | "salida"
  | "reserva_eta"
  | "tarifa_dinamica"
  | "aforo_critico"
  | "operativo"
  | string;

export interface Notice {
  id: string;
  tipo?: TipoNotificacion;
  nombreCochera?: string;
  timestamp?: string;
  message: string;
  createdAt: string;
}

export interface AppState {
  theme: ThemeMode;
  notifications: Notice[];
  setTheme: (theme: ThemeMode) => void;
  addNotification: (notice: Notice) => void;
  clearNotifications: () => void;
}

/**
 * Store global con Zustand y persistencia selectiva en localStorage.
 * Solo persiste `theme` mediante `partialize`; las notificaciones son efímeras en memoria.
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "light",
      notifications: [],
      setTheme: (theme) => {
        guardarTema(theme);
        set({ theme });
      },
      addNotification: (notice) =>
        set((state) => ({
          notifications: [notice, ...state.notifications].slice(0, 20),
        })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: "experiencias-app-store",
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
