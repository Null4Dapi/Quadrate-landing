"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { CocheraEnriquecida } from "../../features/catalog/types";

export interface TarjetaCocheraProps {
  cochera: CocheraEnriquecida;
  estaSeleccionada?: boolean;
  estaActualizada?: boolean;
  index?: number;
  onSeleccionarCochera: (cochera: CocheraEnriquecida) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      delay: Math.min(index * 0.05, 0.2),
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const reducedCardVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.01 },
  },
};

function calcularBaseFavoritos(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 40;
  }
  return 108 + hash;
}

/**
 * Tarjeta accesible de playa de estacionamiento en Lima con micro-interacciones
 * de Framer Motion que respetan `prefers-reduced-motion` y foco de teclado.
 */
export function TarjetaCochera({
  cochera,
  estaSeleccionada = false,
  estaActualizada = false,
  index = 0,
  onSeleccionarCochera,
}: TarjetaCocheraProps) {
  const prefersReducedMotion = useReducedMotion();
  const porcentajeOcupacion = Math.round(
    ((cochera.plazasTotales - cochera.plazasDisponibles) / cochera.plazasTotales) * 100
  );

  const esAforoCritico = cochera.plazasDisponibles <= 5;
  const tituloId = `cochera-nombre-${cochera.id}`;
  const [esFavorito, setEsFavorito] = useState(false);
  const [contadorFavoritos, setContadorFavoritos] = useState(() =>
    calcularBaseFavoritos(cochera.id)
  );

  return (
    <motion.article
      className={`quadrate-live__card ${
        estaSeleccionada ? "quadrate-live__card--selected" : ""
      } ${estaActualizada ? "quadrate-live__card--actualizada" : ""}`}
      aria-labelledby={tituloId}
      custom={index}
      variants={prefersReducedMotion ? reducedCardVariants : cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.18 }}
    >
      <header className="quadrate-live__card-header">
        <span className="quadrate-live__card-distrito">{cochera.distrito}</span>
        <span
          className={`quadrate-live__badge ${
            esAforoCritico
              ? "quadrate-live__badge--alerta"
              : "quadrate-live__badge--disponible"
          }`}
        >
          {esAforoCritico ? "Aforo crítico" : "Aforo fluido"}
        </span>
      </header>

      <h4 id={tituloId} className="quadrate-live__card-nombre">
        {cochera.nombre}
      </h4>
      <p className="quadrate-live__card-direccion">{cochera.direccion}</p>

      <div className="quadrate-live__card-metricas" aria-label="Métricas de tarifa y capacidad">
        <div className="quadrate-live__card-metrica">
          <span className="quadrate-live__card-metrica-etiqueta">Plazas libres</span>
          <span className="quadrate-live__card-metrica-valor">
            <strong>{cochera.plazasDisponibles}</strong> / {cochera.plazasTotales}
          </span>
        </div>
        <div className="quadrate-live__card-metrica">
          <span className="quadrate-live__card-metrica-etiqueta">Tarifa / h</span>
          <span className="quadrate-live__card-metrica-valor">
            S/ {cochera.tarifaHora.toFixed(2)}
          </span>
        </div>
        <div className="quadrate-live__card-metrica">
          <span className="quadrate-live__card-metrica-etiqueta">Fracción 15m</span>
          <span className="quadrate-live__card-metrica-valor">
            S/ {cochera.tarifaFraccion.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="quadrate-live__aforo-box">
        <div className="quadrate-live__aforo-info">
          <span className="quadrate-live__aforo-label">Ocupación estimada</span>
          <span className="quadrate-live__aforo-pct">{porcentajeOcupacion}%</span>
        </div>
        <progress
          className={`quadrate-live__aforo-barra ${
            esAforoCritico ? "quadrate-live__aforo-barra--critico" : ""
          }`}
          value={porcentajeOcupacion}
          max={100}
          aria-label={`Ocupación actual al ${porcentajeOcupacion}%`}
        />
      </div>

      <footer className="quadrate-live__card-footer">
        <div className="quadrate-live__card-eta">
          <span>ETA: </span>
          <strong>{cochera.tiempoEstimadoLlegadaMinutos} min</strong>
        </div>
        <div className="quadrate-live__card-acciones">
          <motion.button
            type="button"
            className={`quadrate-live__btn-favorito ${
              esFavorito ? "quadrate-live__btn-favorito--activo" : ""
            }`}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              setEsFavorito((prev) => {
                const siguiente = !prev;
                setContadorFavoritos((c) => (siguiente ? c + 1 : c - 1));
                return siguiente;
              });
            }}
            aria-pressed={esFavorito}
            aria-label={`Guardar ${cochera.nombre} en favoritos`}
            title={esFavorito ? "Quitar de favoritos" : "Guardar en favoritos"}
          >
            <span className="quadrate-live__favorito-star" aria-hidden="true">
              {esFavorito ? "★" : "☆"}
            </span>
            <span className="quadrate-live__favorito-texto">
              {esFavorito ? "Guardado" : "Favorito"}
            </span>
            <span className="quadrate-live__favorito-contador">({contadorFavoritos})</span>
          </motion.button>
          <motion.button
            type="button"
            className={`quadrate-live__card-btn ${
              estaSeleccionada ? "quadrate-live__card-btn--active" : ""
            }`}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => onSeleccionarCochera(cochera)}
            aria-pressed={estaSeleccionada}
            aria-label={`Simular reserva en ${cochera.nombre}, ${cochera.distrito}`}
          >
            {estaSeleccionada ? "Elegida ✓" : "Simular"}
          </motion.button>
        </div>
      </footer>
    </motion.article>
  );
}
