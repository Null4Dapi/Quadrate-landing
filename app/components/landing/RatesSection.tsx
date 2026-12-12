"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";

interface TarifaItem {
  readonly numero: string;
  readonly categoria: string;
  readonly regla: string;
  readonly complemento: string;
}

const TARIFAS: readonly TarifaItem[] = [
  {
    numero: "01",
    categoria: "Primera hora",
    regla:
      "Tarifa plana publicada en el catálogo: se ve antes de llegar y rige por igual para todos los conductores.",
    complemento: "Precio visible y transparente desde el primer minuto de tu estadía.",
  },
  {
    numero: "02",
    categoria: "Pago exacto",
    regla: "Cobro reglamentario por cuartos de hora (15 min) posteriores a la primera hora.",
    complemento: "El sistema calcula el importe exacto en garita sin redondeos arbitrarios.",
  },
  {
    numero: "03",
    categoria: "Abonados mensuales",
    regla: "Contratos digitales con cupo garantizado y avisos de vencimiento.",
    complemento: "Ingresos previsibles para la cochera y cobranza automatizada.",
  },
];

export function RatesSection() {
  const [activo, setActivo] = useState(0);

  const manejarTecla = (e: KeyboardEvent<HTMLLIElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActivo(idx);
    }
  };

  return (
    <section id="tarifas" className="rates" aria-labelledby="tarifas-titulo">
      <div className="rates__container rates__layout">
        <header className="rates__aside">
          <span className="rates__eyebrow">Tarifas claras</span>
          <h2 id="tarifas-titulo" className="rates__title">
            El precio que ves es el precio que pagas
          </h2>
          <p className="rates__description">
            Las tarifas claras benefician a las dos caras del sistema: el conductor conoce el precio antes de llegar y la cochera liquida cada estadía con ese mismo dato exacto.
          </p>
          <ol className="rates__progress" aria-label="Progreso de tarifas">
            {TARIFAS.map((item, idx) => (
              <li
                key={item.numero}
                className="rates__progress-item"
                data-rate={idx}
                data-active={idx === activo ? "" : undefined}
                tabIndex={0}
                role="button"
                aria-label={`Ir a ${item.categoria}`}
                onClick={() => setActivo(idx)}
                onKeyDown={(e) => manejarTecla(e, idx)}
              >
                <span className="rates__progress-number">{item.numero}</span>
                <span className="rates__progress-label">{item.categoria}</span>
              </li>
            ))}
          </ol>
        </header>

        <ol className="rates__stack">
          {TARIFAS.map((item, idx) => (
            <li
              key={item.numero}
              className="rates__card"
              data-rate={idx}
              style={
                {
                  "--rates-card-index": idx,
                  "--rates-covered": idx < activo ? "0.180" : "0.000",
                } as CSSProperties
              }
              onClick={() => setActivo(idx)}
            >
              <div className="rates__card-top">
                <span className="rates__card-number rates__card-number--destacado" aria-hidden="true">
                  {item.numero}
                </span>
              </div>
              <div className="rates__card-copy">
                <h3 className="rates__card-title">{item.categoria}</h3>
                <p className="rates__card-description rates__card-description--narrow">
                  {item.regla}
                </p>
                <p className="rates__card-description rates__card-description--narrow">
                  {item.complemento}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
