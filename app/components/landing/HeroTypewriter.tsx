"use client";

import { useEffect, useState } from "react";

interface FraseHero {
  readonly linea1: string;
  readonly linea2: string;
}

const FRASES_HERO: readonly FraseHero[] = [
  { linea1: "Sin vueltas", linea2: "y pago exacto." },
  { linea1: "BUSCA, QUADRA", linea2: "Y LISTO." },
];

const INTERVALO_MS = 90;
const PAUSA_COMPLETO_MS = 3500;
const PAUSA_VACIO_MS = 400;

export function HeroTypewriter() {
  const [texto1, setTexto1] = useState(FRASES_HERO[0].linea1);
  const [texto2, setTexto2] = useState(FRASES_HERO[0].linea2);
  const [cursorEnLinea, setCursorEnLinea] = useState<1 | 2>(2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let indiceFrase = 0;
    let estado: "escribiendo" | "borrando" = "borrando";
    let linea: 1 | 2 = 2;
    let longitud = FRASES_HERO[0].linea2.length;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const paso = () => {
      const actual = FRASES_HERO[indiceFrase];

      if (estado === "escribiendo") {
        if (linea === 1) {
          longitud += 1;
          setTexto1(actual.linea1.slice(0, longitud));
          setCursorEnLinea(1);
          if (longitud >= actual.linea1.length) {
            linea = 2;
            longitud = 0;
          }
          timer = setTimeout(paso, INTERVALO_MS);
        } else {
          longitud += 1;
          setTexto2(actual.linea2.slice(0, longitud));
          setCursorEnLinea(2);
          if (longitud >= actual.linea2.length) {
            estado = "borrando";
            timer = setTimeout(paso, PAUSA_COMPLETO_MS);
          } else {
            timer = setTimeout(paso, INTERVALO_MS);
          }
        }
      } else {
        if (linea === 2) {
          longitud -= 1;
          setTexto2(actual.linea2.slice(0, Math.max(0, longitud)));
          setCursorEnLinea(2);
          if (longitud <= 0) {
            linea = 1;
            longitud = actual.linea1.length;
            setCursorEnLinea(1);
          }
          timer = setTimeout(paso, INTERVALO_MS);
        } else {
          longitud -= 1;
          setTexto1(actual.linea1.slice(0, Math.max(0, longitud)));
          setCursorEnLinea(1);
          if (longitud <= 0) {
            estado = "escribiendo";
            indiceFrase = (indiceFrase + 1) % FRASES_HERO.length;
            linea = 1;
            longitud = 0;
            timer = setTimeout(paso, PAUSA_VACIO_MS);
          } else {
            timer = setTimeout(paso, INTERVALO_MS);
          }
        }
      }
    };

    timer = setTimeout(paso, PAUSA_COMPLETO_MS);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <h1 id="hero-titulo" className="hero__title">
      <span className="hero__title-line hero__title-line--primary">
        {texto1}
        {cursorEnLinea === 1 && <span className="hero__cursor" aria-hidden="true" />}
      </span>
      <span className="hero__title-line hero__title-line--accent">
        {texto2}
        {cursorEnLinea === 2 && <span className="hero__cursor" aria-hidden="true" />}
      </span>
    </h1>
  );
}
