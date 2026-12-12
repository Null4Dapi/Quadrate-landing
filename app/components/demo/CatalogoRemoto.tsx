"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { DISTRITOS_DISPONIBLES } from "../../features/catalog/datos-cocheras";
import { useCocherasQuery } from "../../features/catalog/useCocheras";
import { aplicarAforoEnVivo, type AforoEnVivo } from "../../features/catalog/telemetria";
import type { CocheraEnriquecida, DistritoLima } from "../../features/catalog/types";
import { TarjetaCochera } from "./TarjetaCochera";

export interface CatalogoRemotoProps {
  cocheraSeleccionada: CocheraEnriquecida | null;
  onSeleccionarCochera: (cochera: CocheraEnriquecida) => void;
  cocheraActualizadaId: string | null;
  aforoEnVivo?: Record<string, AforoEnVivo>;
}

function SkeletonTarjetaCochera() {
  return (
    <div className="cochera-skeleton" aria-hidden="true">
      <div className="cochera-skeleton__header">
        <div className="cochera-skeleton__bar cochera-skeleton__bar--sm" />
        <div className="cochera-skeleton__pill" />
      </div>
      <div className="cochera-skeleton__bar cochera-skeleton__bar--lg" />
      <div className="cochera-skeleton__bar cochera-skeleton__bar--md" />
      <div className="cochera-skeleton__metricas">
        <div className="cochera-skeleton__caja" />
        <div className="cochera-skeleton__caja" />
        <div className="cochera-skeleton__caja" />
      </div>
      <div className="cochera-skeleton__footer">
        <div className="cochera-skeleton__bar cochera-skeleton__bar--sm" />
        <div className="cochera-skeleton__btn" />
      </div>
    </div>
  );
}

export function CatalogoRemoto({
  cocheraSeleccionada,
  onSeleccionarCochera,
  cocheraActualizadaId,
  aforoEnVivo,
}: CatalogoRemotoProps) {
  const [pagina, setPagina] = useState<number>(1);
  const [distrito, setDistrito] = useState<DistritoLima>("Todos");
  const [busqueda, setBusqueda] = useState<string>("");
  const campoBusquedaRef = useRef<HTMLInputElement | null>(null);

  const { data, isPending, isError, error, refetch, isFetching } = useCocherasQuery({
    pagina,
    distrito,
    busqueda,
  });

  useEffect(() => {
    const manejarTeclado = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const estaEscribiendo =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "/" && !estaEscribiendo) {
        e.preventDefault();
        campoBusquedaRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === campoBusquedaRef.current) {
        setBusqueda("");
        setPagina(1);
        campoBusquedaRef.current?.blur();
      }
    };
    window.addEventListener("keydown", manejarTeclado);
    return () => window.removeEventListener("keydown", manejarTeclado);
  }, []);

  const cambiarDistrito = (nuevoDistrito: DistritoLima) => {
    setDistrito(nuevoDistrito);
    setPagina(1);
  };

  const cambiarBusqueda = (evento: ChangeEvent<HTMLInputElement>) => {
    setBusqueda(evento.target.value);
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setDistrito("Todos");
    setPagina(1);
    campoBusquedaRef.current?.focus();
  };

  return (
    <section className="catalogo-remoto" aria-label="Catálogo de playas de estacionamiento en Lima">
      <div className="catalogo-remoto__toolbar">
        <div className="catalogo-remoto__search-box">
          <label htmlFor="catalogo-search-input" className="catalogo-remoto__search-label">
            Buscar playa o dirección:
          </label>
          <div className="catalogo-remoto__search-group">
            <input
              ref={campoBusquedaRef}
              id="catalogo-search-input"
              type="search"
              className="catalogo-remoto__search-input"
              placeholder="Begonias, Larco, Canaval... (Presioná / para buscar)"
              value={busqueda}
              onChange={cambiarBusqueda}
            />
            {busqueda && (
              <button
                type="button"
                className="catalogo-remoto__search-clear"
                onClick={limpiarFiltros}
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="catalogo-remoto__filtros-barra">
          <div className="catalogo-remoto__filtros" role="toolbar" aria-label="Filtrar por distrito">
            <span className="catalogo-remoto__filtros-label">Distritos:</span>
            <div className="catalogo-remoto__pills-group">
              {DISTRITOS_DISPONIBLES.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`catalogo-remoto__filtro-btn ${
                    distrito === d ? "catalogo-remoto__filtro-btn--activo" : ""
                  }`}
                  onClick={() => cambiarDistrito(d)}
                  aria-pressed={distrito === d}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div
            className="catalogo-remoto__badge-cache"
            title="Almacenamiento en memoria para navegación instantánea"
          >
            <span
              className={`catalogo-remoto__pill ${
                isFetching ? "catalogo-remoto__pill--sync" : "catalogo-remoto__pill--cache"
              }`}
            >
              {isFetching ? "Sincronizando..." : "TanStack Query · Caché 2m"}
            </span>
          </div>
        </div>
      </div>

      {isPending && (
        <div
          className="quadrate-live__grid"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label="Cargando cocheras..."
        >
          <SkeletonTarjetaCochera />
          <SkeletonTarjetaCochera />
          <SkeletonTarjetaCochera />
        </div>
      )}

      {isError && (
        <div className="catalogo-remoto__error-box" role="alert">
          <h4 className="catalogo-remoto__error-titulo">
            No se pudo consultar el catálogo de garitas
          </h4>
          <p className="catalogo-remoto__error-detalle">
            {error instanceof Error
              ? error.message
              : "Ocurrió un problema de enlace con el servidor de catálogo."}
          </p>
          <button
            type="button"
            className="catalogo-remoto__btn-reintentar"
            onClick={() => void refetch()}
          >
            Reintentar consulta
          </button>
        </div>
      )}

      {!isPending && !isError && data && data.cocheras.length === 0 && (
        <div className="catalogo-remoto__empty">
          <p>No se encontraron playas de estacionamiento para el filtro seleccionado.</p>
          <button
            type="button"
            className="catalogo-remoto__btn-reset"
            onClick={limpiarFiltros}
          >
            Restablecer filtros
          </button>
        </div>
      )}

      {!isPending && !isError && data && data.cocheras.length > 0 && (
        <div
          className="quadrate-live__grid"
          role="region"
          aria-label="Playas de estacionamiento disponibles"
        >
          {data.cocheras.map((cocheraBase, idx) => {
            const cochera = aplicarAforoEnVivo(cocheraBase, aforoEnVivo?.[cocheraBase.id]);
            return (
              <TarjetaCochera
                key={cochera.id}
                cochera={cochera}
                index={idx}
                estaSeleccionada={cocheraSeleccionada?.id === cochera.id}
                estaActualizada={cocheraActualizadaId === cochera.id}
                onSeleccionarCochera={onSeleccionarCochera}
              />
            );
          })}
        </div>
      )}

      <footer className="catalogo-remoto__paginacion" aria-label="Paginación del catálogo">
        <button
          type="button"
          className="catalogo-remoto__btn-nav"
          disabled={pagina <= 1 || isPending}
          onClick={() => setPagina((p) => Math.max(1, p - 1))}
          aria-label="Página anterior"
        >
          ← Anterior
        </button>

        <span className="catalogo-remoto__pagina-info" aria-current="page">
          Página <strong>{data?.paginaActual ?? pagina}</strong> de {data?.totalPaginas ?? 1}
          {data?.totalRegistros ? ` · ${data.totalRegistros} playas` : ""}
        </span>

        <button
          type="button"
          className="catalogo-remoto__btn-nav"
          disabled={!data?.tieneSiguiente || isPending}
          onClick={() => setPagina((p) => p + 1)}
          aria-label="Página siguiente"
        >
          Siguiente →
        </button>
      </footer>
    </section>
  );
}
