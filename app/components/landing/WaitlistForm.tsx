"use client";

import { useState, type FormEvent } from "react";

const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface EstadoFeedback {
  readonly tipo: "success" | "error";
  readonly mensaje: string;
}

export function WaitlistForm() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [rol, setRol] = useState("");
  const [detalle, setDetalle] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<EstadoFeedback | null>(null);

  const manejarEnvio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (nombre.trim().length < 3) {
      setFeedback({
        tipo: "error",
        mensaje: "Por favor ingresa tu nombre completo (mínimo 3 caracteres).",
      });
      return;
    }

    if (!PATRON_CORREO.test(correo.trim())) {
      setFeedback({
        tipo: "error",
        mensaje: "Por favor ingresa un correo electrónico válido.",
      });
      return;
    }

    if (!rol) {
      setFeedback({
        tipo: "error",
        mensaje: "Por favor selecciona tu tipo de usuario (Conductor o Playa de Estacionamiento).",
      });
      return;
    }

    setEnviando(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    setEnviando(false);

    setFeedback({
      tipo: "success",
      mensaje: "¡Recibido! Te contactaremos para activar tu acceso a la plataforma.",
    });
    setNombre("");
    setCorreo("");
    setRol("");
    setDetalle("");
  };

  return (
    <section id="contacto" className="waitlist" aria-labelledby="contacto-titulo">
      <div className="waitlist__container">
        <header className="waitlist__header">
          <span className="waitlist__eyebrow">Contacto</span>
          <h2 id="contacto-titulo" className="waitlist__title">
            Pide tu acceso a la plataforma
          </h2>
          <p className="waitlist__description">
            Ya sea que manejes o administres una playa, deja tus datos y te escribimos para abrirla contigo. Todo se opera desde el navegador del celular.
          </p>
        </header>

        <form className="waitlist__form" onSubmit={manejarEnvio} noValidate>
          <div className="waitlist__field">
            <label htmlFor="lista-nombre" className="waitlist__label">
              Nombre y apellido
            </label>
            <input
              type="text"
              id="lista-nombre"
              name="nombre"
              className="waitlist__input"
              autoComplete="name"
              placeholder="Ej. Roberto Mendoza"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="waitlist__field">
            <label htmlFor="lista-correo" className="waitlist__label">
              Correo electrónico
            </label>
            <input
              type="email"
              id="lista-correo"
              name="correo"
              className="waitlist__input"
              autoComplete="email"
              placeholder="roberto@ejemplo.pe"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div className="waitlist__field">
            <label htmlFor="lista-rol" className="waitlist__label">
              Tu rol en el sistema
            </label>
            <select
              id="lista-rol"
              name="rol"
              className="waitlist__select"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
            >
              <option value="" disabled>
                Elige tu rol
              </option>
              <option value="conductor">Soy conductor</option>
              <option value="playa">Administro una playa de estacionamiento</option>
            </select>
          </div>

          <div className="waitlist__field">
            <label htmlFor="lista-detalle" className="waitlist__label">
              Placa o nombre de la playa
            </label>
            <input
              type="text"
              id="lista-detalle"
              name="detalle"
              className="waitlist__input"
              placeholder="Ej. Toyota Corolla / Playa San Isidro Centro"
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
            />
          </div>

          <button type="submit" className="waitlist__submit" disabled={enviando}>
            {enviando ? "Procesando registro..." : "Solicitar acceso"}
          </button>

          <div
            className={`waitlist__feedback${
              feedback
                ? ` waitlist__feedback--visible waitlist__feedback--${feedback.tipo}`
                : ""
            }`}
            role="status"
            aria-live="polite"
          >
            {feedback?.mensaje ?? ""}
          </div>
        </form>
      </div>
    </section>
  );
}
