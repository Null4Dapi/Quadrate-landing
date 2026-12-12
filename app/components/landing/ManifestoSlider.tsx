"use client";

import { useState } from "react";

interface Testimonio {
  readonly inicial: string;
  readonly nombre: string;
  readonly rol: string;
  readonly calificacion: string;
  readonly cita: string;
}

const TESTIMONIOS: readonly Testimonio[] = [
  {
    inicial: "CV",
    nombre: "Carlos Valdivia",
    rol: "Administrador de Playa · San Isidro",
    calificacion: "5/5",
    cita: "El talonario de papel era una fuga constante de dinero y tiempo. Con Quadrate pe cerramos la caja en 3 minutos y sabemos exactamente cuántos vehículos entraron y salieron en cada turno sin discutir en la garita.",
  },
  {
    inicial: "MB",
    nombre: "Mariana Benavides",
    rol: "Conductora frecuente · Miraflores",
    calificacion: "5/5",
    cita: "Buscar estacionamiento antes de una reunión me costaba 20 minutos de vueltas inútiles. Ahora salgo con el lugar asegurado por mi tiempo estimado de llegada y pago la tarifa exacta sin sorpresas.",
  },
  {
    inicial: "JA",
    nombre: "Jorge Alarcón",
    rol: "Gerente de Operaciones · Red Cocheras Lima",
    calificacion: "5/5",
    cita: "Monetizar las horas valle fue un cambio total. En las tardes llenamos espacios que antes estaban vacíos gracias a la visibilidad en tiempo real para los conductores de la zona.",
  },
  {
    inicial: "VU",
    nombre: "Valeria Ugarte",
    rol: "Abonada mensual · Surco Empresarial",
    calificacion: "5/5",
    cita: "Tener mi credencial digital con PIN y QR en el celular hace que pase directo al portón. Se acabaron los tickets de papel que se pierden o se despintan con el sol.",
  },
];

export function ManifestoSlider() {
  const [actual, setActual] = useState(0);

  const irAnterior = () =>
    setActual((prev) => (prev - 1 + TESTIMONIOS.length) % TESTIMONIOS.length);
  const irSiguiente = () => setActual((prev) => (prev + 1) % TESTIMONIOS.length);

  return (
    <section id="manifiesto" className="manifesto" aria-labelledby="manifiesto-titulo">
      <div className="manifesto__container">
        <header className="manifesto__header">
          <h2 id="manifiesto-titulo" className="manifesto__title">
            Lo que dicen quienes operan y se estacionan con Quadrate pe
          </h2>
          <p className="manifesto__lead">
            Historias directas de administradores de playas y conductores en Lima que transformaron su rutina diaria.
          </p>
        </header>

        <div className="manifesto__slider" role="region" aria-label="Carrusel de testimonios de Quadrate pe">
          <div
            className="manifesto__track"
            style={{ transform: `translateX(-${actual * 100}%)` }}
          >
            {TESTIMONIOS.map((item, idx) => (
              <article
                key={item.nombre}
                className="manifesto__slide"
                id={`testimonio-${idx}`}
                role="tabpanel"
                aria-labelledby={`testimonio-tab-${idx}`}
                aria-label={`${idx + 1} de ${TESTIMONIOS.length}`}
                aria-hidden={idx !== actual}
              >
                <div className="manifesto__slide-top">
                  <div className="manifesto__author-card">
                    <div className="manifesto__avatar" aria-hidden="true">
                      {item.inicial}
                    </div>
                    <div className="manifesto__author-info">
                      <h3 className="manifesto__author-name">{item.nombre}</h3>
                      <p className="manifesto__author-role">{item.rol}</p>
                    </div>
                  </div>
                  <div className="manifesto__rating" aria-label="Calificación 5 de 5 estrellas">
                    <span className="manifesto__stars" aria-hidden="true">
                      ★★★★★
                    </span>
                    <span>{item.calificacion}</span>
                  </div>
                </div>
                <blockquote className="manifesto__quote">{item.cita}</blockquote>
              </article>
            ))}
          </div>
        </div>

        <div className="manifesto__controls">
          <div className="manifesto__dots" role="tablist" aria-label="Controles de navegación de diapositivas">
            {TESTIMONIOS.map((item, idx) => {
              const seleccionado = idx === actual;
              return (
                <button
                  key={item.nombre}
                  type="button"
                  id={`testimonio-tab-${idx}`}
                  className={`manifesto__dot${seleccionado ? " manifesto__dot--active" : ""}`}
                  role="tab"
                  aria-selected={seleccionado}
                  aria-controls={`testimonio-${idx}`}
                  aria-label={`Ir a testimonio ${idx + 1}`}
                  tabIndex={seleccionado ? 0 : -1}
                  onClick={() => setActual(idx)}
                />
              );
            })}
          </div>
          <div className="manifesto__arrows">
            <button
              type="button"
              className="manifesto__btn-arrow"
              aria-label="Testimonio anterior"
              onClick={irAnterior}
            >
              ←
            </button>
            <button
              type="button"
              className="manifesto__btn-arrow"
              aria-label="Siguiente testimonio"
              onClick={irSiguiente}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
