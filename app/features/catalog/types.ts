export type EstadoAforo = "disponible" | "medio" | "critico";

export type DistritoLima =
  | "Todos"
  | "San Isidro"
  | "Miraflores"
  | "Surco"
  | "San Borja";

export interface Cochera {
  id: string;
  nombre: string;
  distrito: Exclude<DistritoLima, "Todos">;
  direccion: string;
  tarifaHora: number;
  tarifaFraccion: number;
  plazasTotales: number;
  plazasDisponibles: number;
  tiempoEstimadoLlegadaMinutos: number;
  calificacion: number;
  distanciaKm: number;
  estadoAforo: EstadoAforo;
}

export interface CocheraEnriquecida extends Cochera {
  remotePostId: string | number;
  remoteTitle: string;
}

export interface CatalogoFiltros {
  pagina?: number;
  distrito?: DistritoLima;
  busqueda?: string;
}

export interface CatalogoResponse {
  cocheras: CocheraEnriquecida[];
  totalPaginas: number;
  paginaActual: number;
  totalRegistros: number;
  tieneSiguiente: boolean;
  tieneAnterior: boolean;
}
