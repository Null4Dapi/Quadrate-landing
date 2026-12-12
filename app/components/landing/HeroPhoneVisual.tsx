"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const HeroPhone3D = dynamic(() => import("./HeroPhone3D"), {
  ssr: false,
});

/**
 * Contenedor para el iPhone 3D del Hero:
 * - Muestra una silueta limpia mientras WebGL inicializa (sin salto visual desde una imagen distinta).
 * - Si el dispositivo no soporta WebGL, cae limpiamente al mockup estático optimizado con `next/image`.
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
        <Image
          src="/assets/mockup-iphone-lado.webp"
          alt="Mockup en perspectiva de la aplicación Quadrate pe en iPhone"
          width={772}
          height={1256}
          priority
          sizes="(max-width: 900px) 320px, 360px"
          className="hero__mockup-image"
        />
      )}
    </figure>
  );
}
