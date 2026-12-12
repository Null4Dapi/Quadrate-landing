import { CATALOGO_EXPANDIDO_LIMA } from "./datos-cocheras";
import type {
  CatalogoFiltros,
  CatalogoResponse,
  CocheraEnriquecida,
} from "./types";

interface RemotePost {
  id?: number | string;
  title?: string;
}

const ENDPOINT_FALLBACK = "https://jsonplaceholder.typicode.com/posts";
const REGISTROS_POR_PAGINA = 3;

function obtenerEndpointCatalogo(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (baseUrl && !baseUrl.includes("api-ejemplo.quadrate.pe")) {
    return `${baseUrl.replace(/\/$/, "")}/v1/aforo`;
  }
  return ENDPOINT_FALLBACK;
}

/**
 * Filtra y pagina el catálogo maestro de Lima de forma síncrona (0 ms).
 * Se usa como `placeholderData` en TanStack Query para eliminar latencia percibida
 * al abrir `/demo` o cambiar filtros mientras llega la respuesta remota.
 */
export function getCocherasLocales({
  pagina = 1,
  distrito = "Todos",
  busqueda = "",
}: CatalogoFiltros = {}): CatalogoResponse {
  let filtradas = [...CATALOGO_EXPANDIDO_LIMA];

  if (distrito && distrito !== "Todos") {
    filtradas = filtradas.filter(
      (cochera) => cochera.distrito.toLowerCase() === distrito.toLowerCase()
    );
  }

  if (busqueda.trim()) {
    const q = busqueda.trim().toLowerCase();
    filtradas = filtradas.filter(
      (cochera) =>
        cochera.nombre.toLowerCase().includes(q) ||
        cochera.direccion.toLowerCase().includes(q) ||
        cochera.distrito.toLowerCase().includes(q)
    );
  }

  const totalRegistros = filtradas.length;
  const totalPaginas = Math.max(1, Math.ceil(totalRegistros / REGISTROS_POR_PAGINA));
  const paginaAjustada = Math.min(Math.max(1, pagina), totalPaginas);

  const inicio = (paginaAjustada - 1) * REGISTROS_POR_PAGINA;
  const corte = filtradas.slice(inicio, inicio + REGISTROS_POR_PAGINA);

  const cocheras: CocheraEnriquecida[] = corte.map((cochera) => ({
    ...cochera,
    remotePostId: cochera.id,
    remoteTitle: cochera.nombre,
  }));

  return {
    cocheras,
    totalPaginas,
    paginaActual: paginaAjustada,
    totalRegistros,
    tieneSiguiente: paginaAjustada < totalPaginas,
    tieneAnterior: paginaAjustada > 1,
  };
}

/**
 * Consulta la API remota con paginación auditable en DevTools Network
 * y enriquece el catálogo de playas de estacionamiento de Lima Metropolitana.
 */
export async function getCocherasCatalogo({
  pagina = 1,
  distrito = "Todos",
  busqueda = "",
}: CatalogoFiltros = {}): Promise<CatalogoResponse> {
  const base = getCocherasLocales({ pagina, distrito, busqueda });
  let postsRemotos: RemotePost[] = [];

  try {
    const endpoint = obtenerEndpointCatalogo();
    const separador = endpoint.includes("?") ? "&" : "?";
    const urlRemota = `${endpoint}${separador}_page=${base.paginaActual}&_limit=${REGISTROS_POR_PAGINA}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 2500) : null;

    const respuesta = await fetch(
      urlRemota,
      controller ? { signal: controller.signal } : undefined
    );
    if (timeoutId) clearTimeout(timeoutId);

    if (respuesta.ok) {
      const payload: unknown = await respuesta.json();
      if (Array.isArray(payload)) {
        postsRemotos = payload as RemotePost[];
      }
    }
  } catch {
    // Modo resiliente offline: mantiene renderizado inmediato sin bloquear la UI
  }

  const cocherasEnriquecidas: CocheraEnriquecida[] = base.cocheras.map((cochera, index) => {
    const postAsociado = postsRemotos[index];
    return {
      ...cochera,
      remotePostId: postAsociado?.id ?? cochera.id,
      remoteTitle: postAsociado?.title ?? cochera.nombre,
    };
  });

  return {
    ...base,
    cocheras: cocherasEnriquecidas,
  };
}

export async function getExperiences(pagina = 1): Promise<CocheraEnriquecida[]> {
  const res = await getCocherasCatalogo({ pagina });
  return res.cocheras;
}
