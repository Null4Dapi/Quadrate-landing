"use client";

import { useQuery } from "@tanstack/react-query";
import { getCocherasCatalogo, getCocherasLocales, getExperiences } from "./api";
import type { CatalogoFiltros } from "./types";

/** Tiempo de frescura en memoria: 2 minutos (120,000 ms). */
export const TIEMPO_FRESCURA_CACHE_MS = 1000 * 60 * 2;

export function useCocherasQuery({
  pagina = 1,
  distrito = "Todos",
  busqueda = "",
}: CatalogoFiltros = {}) {
  return useQuery({
    queryKey: ["cocheras-catalogo", { pagina, distrito, busqueda }] as const,
    queryFn: () => getCocherasCatalogo({ pagina, distrito, busqueda }),
    placeholderData: () => getCocherasLocales({ pagina, distrito, busqueda }),
    staleTime: TIEMPO_FRESCURA_CACHE_MS,
  });
}

export function useExperiences(pagina = 1) {
  return useQuery({
    queryKey: ["experiences", pagina] as const,
    queryFn: () => getExperiences(pagina),
    staleTime: TIEMPO_FRESCURA_CACHE_MS,
  });
}
