"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  crearMapaEntornoEstudio,
  crearMaterialesTelefono,
} from "../../lib/three/phone-materials.js";
import { construirModeloTelefono } from "../../lib/three/phone-geometry.js";

const PANTALLAS_CASETA_3D = [
  "/assets/app-screen-checkin.webp",
  "/assets/app-screen-aforo.webp",
  "/assets/app-screen-cupones.webp",
] as const;

export interface CasetaPhone3DProps {
  pasoActivo: number;
  onReady?: () => void;
  onFallback?: () => void;
}

interface MaterialesTelefono {
  pantalla: THREE.MeshBasicMaterial;
}

export default function CasetaPhone3D({
  pasoActivo,
  onReady,
  onFallback,
}: CasetaPhone3DProps) {
  const contenedorRef = useRef<HTMLDivElement | null>(null);
  const cambiarPasoRef = useRef<((indice: number) => void) | null>(null);

  useEffect(() => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return;

    let renderizador: THREE.WebGLRenderer;
    try {
      renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onFallback?.();
      return;
    }

    const ancho = contenedor.clientWidth || 338;
    const alto = contenedor.clientHeight || 520;

    const escena = new THREE.Scene();
    const mapaEntorno = crearMapaEntornoEstudio(THREE) as THREE.CanvasTexture;
    escena.environment = mapaEntorno;

    const camara = new THREE.PerspectiveCamera(36, ancho / alto, 0.1, 100);
    camara.position.set(0, 0, 10.6);

    renderizador.setSize(ancho, alto);
    renderizador.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderizador.outputColorSpace = THREE.SRGBColorSpace;
    renderizador.toneMapping = THREE.ACESFilmicToneMapping;
    renderizador.toneMappingExposure = 1.15;

    contenedor.innerHTML = "";
    contenedor.appendChild(renderizador.domElement);

    const luzAmbiente = new THREE.AmbientLight(0xffffff, 0.8);
    escena.add(luzAmbiente);

    const luzFrontal = new THREE.DirectionalLight(0xfffbf0, 1.6);
    luzFrontal.position.set(0, 4, 8);
    escena.add(luzFrontal);

    const canvasTextura = document.createElement("canvas");
    canvasTextura.width = 1024;
    canvasTextura.height = 2048;
    const ctx = canvasTextura.getContext("2d");
    if (!ctx) {
      renderizador.dispose();
      onFallback?.();
      return;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, 1024, 2048);

    const texturaPantalla = new THREE.CanvasTexture(canvasTextura);
    texturaPantalla.minFilter = THREE.LinearMipmapLinearFilter;
    texturaPantalla.magFilter = THREE.LinearFilter;
    texturaPantalla.generateMipmaps = true;
    texturaPantalla.anisotropy = 8;
    texturaPantalla.colorSpace = THREE.SRGBColorSpace;

    const materiales = crearMaterialesTelefono(
      THREE,
      mapaEntorno,
      "natural",
      ""
    ) as MaterialesTelefono;
    materiales.pantalla.map = texturaPantalla;

    const grupoTelefono = construirModeloTelefono(THREE, materiales) as THREE.Group;
    grupoTelefono.rotation.set(0, 0, 0);
    escena.add(grupoTelefono);

    let desmontado = false;
    let primerFrameNotificado = false;

    const redimensionar = () => {
      if (desmontado) return;
      const w = contenedor.clientWidth;
      const h = contenedor.clientHeight;
      if (w === 0 || h === 0) return;
      camara.aspect = w / h;
      camara.updateProjectionMatrix();
      renderizador.setSize(w, h);
      renderizador.render(escena, camara);
    };

    const cambiarPaso = (indice: number) => {
      const ruta = PANTALLAS_CASETA_3D[indice] ?? PANTALLAS_CASETA_3D[0];
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      const pintar = () => {
        if (desmontado) return;
        ctx.drawImage(img, 0, 0, 1024, 2048);
        texturaPantalla.needsUpdate = true;
        redimensionar();
        if (!primerFrameNotificado) {
          primerFrameNotificado = true;
          onReady?.();
        }
      };
      img.onload = pintar;
      img.src = ruta;
      if (img.complete && img.naturalWidth > 0) {
        pintar();
      }
    };

    cambiarPasoRef.current = cambiarPaso;
    cambiarPaso(pasoActivo);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => redimensionar());
      resizeObserver.observe(contenedor);
    }
    window.addEventListener("resize", redimensionar, { passive: true });

    return () => {
      desmontado = true;
      cambiarPasoRef.current = null;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", redimensionar);
      texturaPantalla.dispose();
      renderizador.dispose();
      if (renderizador.domElement.parentNode === contenedor) {
        contenedor.removeChild(renderizador.domElement);
      }
    };
    // Inicialización única del lienzo WebGL
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReady, onFallback]);

  useEffect(() => {
    cambiarPasoRef.current?.(pasoActivo);
  }, [pasoActivo]);

  return (
    <div
      ref={contenedorRef}
      id="caseta-phone-canvas"
      className="caseta__phone-canvas"
      role="img"
      aria-label="Modelo 3D estático de smartphone con panel operativo de caseta"
    />
  );
}
