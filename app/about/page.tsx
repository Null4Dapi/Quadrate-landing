import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acerca de",
  description:
    "Propósito de Quadrate pe, nuestra plataforma para playas de estacionamiento en Lima y el equipo de ingeniería del Grupo 04.",
};

interface IntegranteEquipo {
  readonly nombre: string;
  readonly codigo: string;
  readonly rol: string;
}

const INTEGRANTES_GRUPO_04: readonly IntegranteEquipo[] = [
  {
    nombre: "Pando Alanzo, Diego Iglesia",
    codigo: "202310012",
    rol: "Arquitectura de Software & App Router",
  },
  {
    nombre: "Tapullima Herrera, Luciana del pilar",
    codigo: "202310045",
    rol: "Especialista UI/UX & Componentes de Servidor",
  },
  {
    nombre: "Mendo Ruiz, Manuel",
    codigo: "202310078",
    rol: "Data Fetching, Caché & Metadata API",
  },
  {
    nombre: "Cueva Fabian, Eduardo",
    codigo: "202310091",
    rol: "Auditoría de Rendimiento & Core Web Vitals",
  },
  {
    nombre: "Vilchez, José",
    codigo: "202310103",
    rol: "Optimización de Recursos & Profiler",
  },
];

export default function AboutPage() {
  return (
    <section className="about-editorial" aria-labelledby="about-titulo">
      <article className="about-editorial__card">
        <span className="about-editorial__eyebrow">Sobre el proyecto</span>
        <h1 id="about-titulo" className="about-editorial__title">
          Acerca de Quadrate pe
        </h1>
        <p className="about-editorial__text">
          <strong>Quadrate pe</strong> nace como una solución web progresiva para reducir la congestión y la incertidumbre al estacionar en Lima Metropolitana. En zonas de alta densidad como San Isidro, Miraflores, Surco y San Borja, los conductores pierden tiempo valioso buscando plazas libres mientras las playas independientes aún operan con talonarios de papel.
        </p>
        <p className="about-editorial__text">
          Nuestra plataforma unifica garita digital QR, control de aforo en vivo, tarifas transparentes por fracción y cierre de turno digital sobre una arquitectura moderna en <strong>Next.js 15 App Router</strong>.
        </p>
        <div className="about-editorial__actions">
          <Link href="/demo" className="hero__button hero__button--primary">
            Abrir la plataforma
          </Link>
          <Link href="/" className="header__cta">
            Volver al inicio
          </Link>
        </div>
      </article>

      <article className="about-editorial__card">
        <span className="about-editorial__eyebrow">Universidad Autónoma del Perú · Ciclo V</span>
        <h2 className="about-editorial__subtitle">Equipo de Desarrollo — Grupo 04</h2>
        <p className="about-editorial__text">
          Proyecto integrador desarrollado para las asignaturas de{" "}
          <em>Desarrollo Web Full Stack Frontend</em> y{" "}
          <em>Laboratorio de Experiencias Web Inmersivas</em> (Sección 301).
        </p>
        <ul className="about-editorial__team">
          {INTEGRANTES_GRUPO_04.map((integrante) => (
            <li key={integrante.codigo} className="about-editorial__member">
              <div className="about-editorial__member-name">{integrante.nombre}</div>
              <div className="about-editorial__member-code">Código: {integrante.codigo}</div>
              <div className="about-editorial__member-role">{integrante.rol}</div>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
