"use client";

import { useState } from "react";

export function FavoritoDestacadoButton() {
  const [guardado, setGuardado] = useState(false);
  const [contador, setContador] = useState(142);

  const alternar = () => {
    setGuardado((prev) => {
      const siguiente = !prev;
      setContador((actual) => (siguiente ? actual + 1 : actual - 1));
      return siguiente;
    });
  };

  return (
    <button
      type="button"
      className={`btn-favorito-landing${guardado ? " is-active" : ""}`}
      id="btn-favorito-landing"
      aria-pressed={guardado}
      aria-label="Guardar cochera destacada en favoritos"
      onClick={alternar}
    >
      <span className="btn-favorito-landing__icon" aria-hidden="true">
        {guardado ? "★" : "☆"}
      </span>
      <span className="btn-favorito-landing__text">
        {guardado ? "Guardado en favoritos" : "Guardar en favoritos"}
      </span>
      <span className="btn-favorito-landing__count">({contador})</span>
    </button>
  );
}
