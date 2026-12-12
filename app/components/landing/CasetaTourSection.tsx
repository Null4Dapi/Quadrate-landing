"use client";

import { useEffect, useState, type KeyboardEvent } from "react";

interface PasoCaseta {
  readonly titulo: string;
  readonly detalle: string;
  readonly imagen: string;
  readonly alt: string;
}

const PASOS_CASETA: readonly PasoCaseta[] = [
  {
    titulo: "Check-in y Check-out en menos de 3 segundos",
    detalle:
      "Escaneo veloz de pases QR o registro instantáneo por placa vehicular con la cámara del dispositivo.",
    imagen: "/assets/caseta-mockup-checkin.svg",
    alt: "Mockup interactivo del panel de check-in QR de caseta Quadrate pe",
  },
  {
    titulo: "Control automático de aforo y plazas libres",
    detalle:
      "El sistema descuenta ingresos y libera plazas al egreso, evitando la saturación del local en portón.",
    imagen: "/assets/caseta-mockup-aforo.svg",
    alt: "Mockup interactivo de control de aforo en vivo Quadrate pe",
  },
  {
    titulo: "Monetización dinámica de franjas valle",
    detalle:
      "Tarifas promocionales en horarios de baja demanda para aumentar la rotación y rentabilidad.",
    imagen: "/assets/caseta-mockup-valle.svg",
    alt: "Mockup interactivo de tarifas dinámicas en horas valle Quadrate pe",
  },
];

export function CasetaTourSection() {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const id = setInterval(() => {
      setActivo((prev) => (prev + 1) % PASOS_CASETA.length);
    }, 5500);
    return () => clearInterval(id);
  }, [pausado]);

  const manejarTecla = (e: KeyboardEvent<HTMLLIElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActivo(idx);
    }
  };

  const pasoActual = PASOS_CASETA[activo];

  return (
    <section id="como-funciona" className="caseta-section" aria-labelledby="como-funciona-titulo">
      <div className="caseta">
        <div className="caseta__grid">
          <div className="caseta__content">
            <h2 id="como-funciona-titulo" className="caseta__title">
              Digitalización operativa para playas sin hardware costoso
            </h2>
            <p className="caseta__lead">
              Opera tu estacionamiento desde cualquier smartphone o tableta existente. Cero barreras electromecánicas y cero sensores en el suelo.
            </p>
            <ul className="caseta__list" role="list">
              {PASOS_CASETA.map((paso, idx) => {
                const esActivo = idx === activo;
                return (
                  <li
                    key={paso.titulo}
                    className={`caseta__item${esActivo ? " caseta__item--active" : ""}`}
                    tabIndex={0}
                    role="button"
                    aria-pressed={esActivo}
                    onClick={() => setActivo(idx)}
                    onKeyDown={(e) => manejarTecla(e, idx)}
                    onMouseEnter={() => setPausado(true)}
                    onMouseLeave={() => setPausado(false)}
                    onFocus={() => setPausado(true)}
                    onBlur={() => setPausado(false)}
                  >
                    <h3 className="caseta__item-title">{paso.titulo}</h3>
                    <p className="caseta__item-detail">{paso.detalle}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="caseta__visual">
            <figure className="caseta__figure" id="caseta-figure">
              <img
                src={pasoActual.imagen}
                alt={pasoActual.alt}
                width={320}
                height={320}
                loading="lazy"
                className="caseta__image"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
