import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plataforma en Vivo",
  description:
    "Catálogo interactivo de playas de estacionamiento en Lima Metropolitana, simulador de tarifa por fracción y telemetría en tiempo real.",
};

export default function DemoPage() {
  return (
    <section className="about-editorial" aria-labelledby="demo-titulo">
      <article className="about-editorial__card">
        <span className="about-editorial__eyebrow">Quadrate Live · Migración PR 2</span>
        <h1 id="demo-titulo" className="about-editorial__title">
          Playas de Estacionamiento en Lima
        </h1>
        <p className="about-editorial__text">
          Esta ruta recibirá en el PR 2 el catálogo interactivo completo (TanStack Query, Zustand, BroadcastChannel, WebSocket en tiempo real, simulador de tarifas y animaciones con Framer Motion) migrado a TypeScript desde <code>src/js/react/</code>.
        </p>
        <div className="about-editorial__actions">
          <Link href="/" className="hero__button hero__button--primary">
            Volver a la landing
          </Link>
          <Link href="/about" className="header__cta">
            Conocer al equipo
          </Link>
        </div>
      </article>
    </section>
  );
}
