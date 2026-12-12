"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  crearMapaEntornoEstudio,
  crearMaterialesTelefono,
} from "../../../src/js/features/hero-phone/phone-materials.js";
import { construirModeloTelefono } from "../../../src/js/features/hero-phone/phone-geometry.js";

export interface HeroPhone3DProps {
  onReady?: () => void;
  onFallback?: () => void;
}

interface MaterialesTelefono {
  pantalla?: THREE.MeshBasicMaterial;
}

const ROTACION_BASE = { x: 0.04, y: -0.22, z: 0.0 };
const ZOOM_BASE = 12.0;

function verificarCompatibilidadWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function HeroPhone3D({ onReady, onFallback }: HeroPhone3DProps) {
  const contenedorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return;

    if (!verificarCompatibilidadWebGL()) {
      onFallback?.();
      return;
    }

    const prefiereMovimientoReducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const anchoInicial = contenedor.clientWidth || 340;
    const altoInicial = contenedor.clientHeight || 560;

    let renderizador: THREE.WebGLRenderer;
    try {
      renderizador = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFallback?.();
      return;
    }

    const escena = new THREE.Scene();
    const mapaEntorno = crearMapaEntornoEstudio(THREE) as THREE.CanvasTexture;
    escena.environment = mapaEntorno;

    const camara = new THREE.PerspectiveCamera(36, anchoInicial / altoInicial, 0.1, 100);
    camara.position.set(0, 0, ZOOM_BASE);

    renderizador.setSize(anchoInicial, altoInicial);
    renderizador.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderizador.outputColorSpace = THREE.SRGBColorSpace;
    renderizador.toneMapping = THREE.ACESFilmicToneMapping;
    renderizador.toneMappingExposure = 1.15;

    contenedor.innerHTML = "";
    contenedor.appendChild(renderizador.domElement);

    const luzAmbiente = new THREE.AmbientLight(0xffffff, 0.65);
    escena.add(luzAmbiente);

    const luzClave = new THREE.DirectionalLight(0xfffbf0, 1.8);
    luzClave.position.set(6, 8, 7);
    escena.add(luzClave);

    const luzBorde = new THREE.DirectionalLight(0xdbeafe, 1.3);
    luzBorde.position.set(-7, 4, -6);
    escena.add(luzBorde);

    const luzRelleno = new THREE.DirectionalLight(0xffffff, 0.6);
    luzRelleno.position.set(0, -8, 4);
    escena.add(luzRelleno);

    const materiales = crearMaterialesTelefono(
      THREE,
      mapaEntorno,
      "natural",
      "/assets/app-screen-hero.webp"
    ) as MaterialesTelefono;
    if (materiales.pantalla?.map) {
      materiales.pantalla.map.colorSpace = THREE.SRGBColorSpace;
    }

    const grupoTelefono = construirModeloTelefono(THREE, materiales) as THREE.Group;
    grupoTelefono.rotation.set(ROTACION_BASE.x, ROTACION_BASE.y, ROTACION_BASE.z);
    escena.add(grupoTelefono);

    const rotacionObjetivo = { ...ROTACION_BASE };
    const rotacionActual = { ...ROTACION_BASE };
    let idAnimacion: number | null = null;
    let estaVisibleEnPantalla = true;

    const manejarMovimientoRaton = (evento: MouseEvent) => {
      if (prefiereMovimientoReducido) return;
      const rect = contenedor.getBoundingClientRect();
      const centroX = rect.left + rect.width / 2;
      const centroY = rect.top + rect.height / 2;

      const deltaX = (evento.clientX - centroX) / (window.innerWidth * 0.45);
      const deltaY = (evento.clientY - centroY) / (window.innerHeight * 0.45);

      rotacionObjetivo.y = ROTACION_BASE.y + Math.max(-0.24, Math.min(0.24, deltaX * 0.35));
      rotacionObjetivo.x = ROTACION_BASE.x - Math.max(-0.16, Math.min(0.16, deltaY * 0.22));
    };

    const reiniciarRotacion = () => {
      rotacionObjetivo.x = ROTACION_BASE.x;
      rotacionObjetivo.y = ROTACION_BASE.y;
    };

    const seccionHero = document.getElementById("inicio");
    const objetivoInteraccion: EventTarget = seccionHero || window;
    objetivoInteraccion.addEventListener("mousemove", manejarMovimientoRaton as EventListener, {
      passive: true,
    });
    objetivoInteraccion.addEventListener("mouseleave", reiniciarRotacion, { passive: true });

    const ajustarDimensiones = () => {
      const ancho = contenedor.clientWidth;
      const alto = contenedor.clientHeight;
      if (ancho === 0 || alto === 0) return;
      camara.aspect = ancho / alto;
      camara.updateProjectionMatrix();
      renderizador.setSize(ancho, alto);
      renderizador.render(escena, camara);
    };
    window.addEventListener("resize", ajustarDimensiones, { passive: true });

    const animar = () => {
      if (!estaVisibleEnPantalla || document.hidden) {
        idAnimacion = null;
        return;
      }

      if (!prefiereMovimientoReducido) {
        rotacionActual.x += (rotacionObjetivo.x - rotacionActual.x) * 0.08;
        rotacionActual.y += (rotacionObjetivo.y - rotacionActual.y) * 0.08;
        grupoTelefono.rotation.set(rotacionActual.x, rotacionActual.y, ROTACION_BASE.z);
      }

      renderizador.render(escena, camara);
      idAnimacion = window.requestAnimationFrame(animar);
    };

    const reanudarAnimacionSiVisible = () => {
      if (estaVisibleEnPantalla && !document.hidden && idAnimacion === null) {
        idAnimacion = window.requestAnimationFrame(animar);
      }
    };

    let observador: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada) => {
            estaVisibleEnPantalla = entrada.isIntersecting;
            if (estaVisibleEnPantalla) {
              reanudarAnimacionSiVisible();
            }
          });
        },
        { threshold: 0.05 }
      );
      observador.observe(contenedor);
    }

    const manejarVisibilidad = () => {
      if (document.hidden) {
        if (idAnimacion !== null) {
          window.cancelAnimationFrame(idAnimacion);
          idAnimacion = null;
        }
      } else {
        reanudarAnimacionSiVisible();
      }
    };
    document.addEventListener("visibilitychange", manejarVisibilidad);

    renderizador.render(escena, camara);
    onReady?.();
    idAnimacion = window.requestAnimationFrame(animar);

    return () => {
      if (idAnimacion !== null) {
        window.cancelAnimationFrame(idAnimacion);
      }
      observador?.disconnect();
      document.removeEventListener("visibilitychange", manejarVisibilidad);
      window.removeEventListener("resize", ajustarDimensiones);
      objetivoInteraccion.removeEventListener(
        "mousemove",
        manejarMovimientoRaton as EventListener
      );
      objetivoInteraccion.removeEventListener("mouseleave", reiniciarRotacion);
      renderizador.dispose();
      if (renderizador.domElement.parentNode === contenedor) {
        contenedor.removeChild(renderizador.domElement);
      }
    };
  }, [onReady, onFallback]);

  return (
    <div
      ref={contenedorRef}
      id="hero-phone-canvas"
      className="hero__phone-canvas"
      role="img"
      aria-label="Modelo 3D procedural interactivo de iPhone 15 Pro Max"
    />
  );
}
