"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const HeroPhone3D = dynamic(() => import("./HeroPhone3D"), {
  ssr: false,
});

/**
 * Contenedor LCP-friendly para el visual del Hero:
 * 1) Pinta inmediatamente el mockup estático optimizado con `next/image` (`priority`).
 * 2) Hidrata en segundo plano el modelo 3D interactivo de Three.js vía `next/dynamic` (`ssr: false`).
 * 3) Oculta suavemente el fallback al renderizar el primer frame WebGL.
 */
export function HeroPhoneVisual() {
  const [activo3D, setActivo3D] = useState(false);
  const manejarListo = useCallback(() => setActivo3D(true), []);

  return (
    <figure
      className={`hero__mockup-figure${activo3D ? " hero__mockup-figure--3d-active" : ""}`}
      id="hero-mockup-figure"
    >
      <HeroPhone3D onReady={manejarListo} />
      <Image
        src="/assets/mockup-iphone-lado.webp"
        alt="Mockup en perspectiva de la aplicación Quadrate pe en iPhone"
        width={772}
        height={1256}
        priority
        sizes="(max-width: 900px) 320px, 360px"
        className="hero__mockup-image"
      />
    </figure>
  );
}
