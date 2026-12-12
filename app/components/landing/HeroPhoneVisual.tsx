"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const HeroPhone3D = dynamic(() => import("./HeroPhone3D"), {
  ssr: false,
});

/**
 * Contenedor para el iPhone 3D del Hero:
 * - Muestra una silueta limpia mientras WebGL inicializa (cero recursos antiguos).
 * - Si el dispositivo no soporta WebGL, usa la pantalla real `app-screen-hero.webp` en un marco limpio.
 */
export function HeroPhoneVisual() {
  const [activo3D, setActivo3D] = useState(false);
  const [usarFallback, setUsarFallback] = useState(false);

  const manejarListo = useCallback(() => setActivo3D(true), []);
  const manejarFallback = useCallback(() => setUsarFallback(true), []);

  return (
    <figure
      className={`hero__mockup-figure${activo3D ? " hero__mockup-figure--3d-active" : ""}`}
      id="hero-mockup-figure"
    >
      {!usarFallback && (
        <HeroPhone3D onReady={manejarListo} onFallback={manejarFallback} />
      )}

      {!activo3D && !usarFallback && (
        <div className="hero__phone-skeleton" aria-hidden="true" />
      )}

      {usarFallback && (
        <div className="phone-fallback-bezel">
          <Image
            src="/assets/app-screen-hero.webp"
            alt="Pantalla principal de la aplicación Quadrate pe en iPhone"
            width={260}
            height={520}
            priority
            sizes="(max-width: 900px) 248px, 260px"
            className="phone-fallback-bezel__img"
          />
        </div>
      )}
    </figure>
  );
}
