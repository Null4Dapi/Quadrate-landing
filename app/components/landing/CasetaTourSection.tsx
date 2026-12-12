"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const CasetaPhone3D = dynamic(() => import("./CasetaPhone3D"), {
  ssr: false,
});

interface PasoCaseta {
  readonly titulo: string;
  readonly detalle: string;
  readonly pantalla: string;
  readonly alt: string;
}

const PASOS_CASETA: readonly PasoCaseta[] = [
  {
    titulo: "Check-in y Check-out en menos de 3 segundos",
    detalle:
      "Escaneo veloz de pases QR o registro instantáneo por placa vehicular con la cámara del dispositivo.",
    pantalla: "/assets/app-screen-checkin.webp",
    alt: "Pantalla real de escaneo QR de caseta Quadrate pe",
  },
  {
    titulo: "Control automático de aforo y plazas libres",
    detalle:
      "El sistema descuenta ingresos y libera plazas al egreso, evitando la saturación del local en portón.",
    pantalla: "/assets/app-screen-aforo.webp",
    alt: "Pantalla real de control automático de aforo Quadrate pe",
  },
  {
    titulo: "Monetización dinámica de franjas valle",
    detalle:
      "Tarifas promocionales en horarios de baja demanda para aumentar la rotación y rentabilidad.",
    pantalla: "/assets/app-screen-cupones.webp",
    alt: "Pantalla real de tarifas y cupones de franjas valle Quadrate pe",
  },
];

export function CasetaTourSection() {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [cercaDelViewport, setCercaDelViewport] = useState(false);
  const [activo3D, setActivo3D] = useState(false);
  const [usarFallback, setUsarFallback] = useState(false);
  const seccionRef = useRef<HTMLElement | null>(null);

  const manejarListo3D = useCallback(() => setActivo3D(true), []);
  const manejarFallback = useCallback(() => setUsarFallback(true), []);

  useEffect(() => {
    const el = seccionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setCercaDelViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCercaDelViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
    <section
      ref={seccionRef}
      id="como-funciona"
      className="caseta-section"
      aria-labelledby="como-funciona-titulo"
    >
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
            <figure
              className={`caseta__figure${activo3D ? " caseta__figure--3d-active" : ""}`}
              id="caseta-figure"
            >
              {cercaDelViewport && !usarFallback && (
                <CasetaPhone3D
                  pasoActivo={activo}
                  onReady={manejarListo3D}
                  onFallback={manejarFallback}
                />
              )}

              {!activo3D && !usarFallback && (
                <div className="caseta__phone-skeleton" aria-hidden="true" />
              )}

              {usarFallback && (
                <div className="phone-fallback-bezel">
                  <Image
                    src={pasoActual.pantalla}
                    alt={pasoActual.alt}
                    width={260}
                    height={520}
                    loading="lazy"
                    className="phone-fallback-bezel__img"
                  />
                </div>
              )}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
