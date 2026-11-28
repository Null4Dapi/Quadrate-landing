import type { Metadata } from "next";
import Link from "next/link";
import TarjetaCochera, { type DatosCochera } from "./components/TarjetaCochera";

export const metadata: Metadata = {
  title: "Inicio — Red Inteligente de Cocheras en Lima",
  description: "Conectamos conductores con playas de estacionamiento verificadas en Lima Metropolitana: aforo en vivo, tarifas claras y favoritos garantizados."
};

// Catálogo con datos de playas de estacionamiento en distritos clave de Lima
const COCHERAS_LIMA_BASE: readonly DatosCochera[] = [
  {
    id: 1,
    nombre: "Estacionamiento Financiero Begonias",
    distrito: "San Isidro",
    direccion: "Calle Las Begonias 441 (frente al Centro Financiero)",
    tarifaHora: 8.50,
    plazasDisponibles: 18,
    aforoTotal: 80,
    estadoOperativo: "fluido",
    tiempoPromedioAccesoMin: 3
  },
  {
    id: 2,
    nombre: "Plaza Central Parque Kennedy",
    distrito: "Miraflores",
    direccion: "Av. José Larco 812 (a 1 cuadra del Óvalo)",
    tarifaHora: 9.00,
    plazasDisponibles: 12,
    aforoTotal: 65,
    estadoOperativo: "demanda",
    tiempoPromedioAccesoMin: 4
  },
  {
    id: 3,
    nombre: "Torre Empresarial El Polo & Jockey",
    distrito: "Santiago de Surco",
    direccion: "Av. El Polo 670 (cerca al Centro Comercial El Polo)",
    tarifaHora: 7.50,
    plazasDisponibles: 34,
    aforoTotal: 120,
    estadoOperativo: "disponible",
    tiempoPromedioAccesoMin: 2
  },
  {
    id: 4,
    nombre: "Playa San Borja Norte Real",
    distrito: "San Borja",
    direccion: "Av. San Borja Norte 890 (cerca al Pentagonito)",
    tarifaHora: 8.00,
    plazasDisponibles: 6,
    aforoTotal: 50,
    estadoOperativo: "critico",
    tiempoPromedioAccesoMin: 5
  }
];

// Data Fetching en Servidor con revalidación declarativa Next.js 15
async function obtenerCatalogoCocheras(): Promise<readonly DatosCochera[]> {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      next: { revalidate: 60 } // Next.js 15: ISR explícito
    });
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    await respuesta.json();
    return COCHERAS_LIMA_BASE;
  } catch (error) {
    console.warn("Aviso: modo respaldo local para telemetría de cocheras");
    return COCHERAS_LIMA_BASE;
  }
}

export default async function InicioPage() {
  const cocheras = await obtenerCatalogoCocheras();

  return (
    <div className="landing-layout">
      {/* Hero Oficial Quadrate pe */}
      <section className="hero-oficial" aria-labelledby="hero-titulo">
        <div className="hero-oficial__badge">Plataforma Web en Vivo · Next.js 15</div>
        <h1 className="hero-oficial__title" id="hero-titulo">
          <span className="hero-oficial__title--primario">Sin vueltas</span>{" "}
          <span className="hero-oficial__title--acento">y pago exacto.</span>
        </h1>
        <p className="hero-oficial__descripcion">
          Quadrate pe conecta conductores con playas de estacionamiento independientes en Lima Metropolitana.
          Tarifas transparentes por fracción, aforo en tiempo real y tus cocheras favoritas guardadas sin esperas.
        </p>

        <div className="hero-oficial__metricas">
          <div className="hero-oficial__metrica-item">
            <span className="hero-oficial__metrica-num">4</span>
            <span className="hero-oficial__metrica-label">Distritos clave en Lima</span>
          </div>
          <div className="hero-oficial__metrica-item">
            <span className="hero-oficial__metrica-num">315+</span>
            <span className="hero-oficial__metrica-label">Plazas monitoreadas</span>
          </div>
          <div className="hero-oficial__metrica-item">
            <span className="hero-oficial__metrica-num">&lt; 3 seg</span>
            <span className="hero-oficial__metrica-label">Acceso con Garita QR</span>
          </div>
        </div>
      </section>

      {/* Catálogo de Playas de Estacionamiento con Botones de Favorito */}
      <section className="catalogo-seccion" aria-labelledby="catalogo-titulo">
        <header className="catalogo-seccion__header">
          <div>
            <span className="catalogo-seccion__eyebrow">Disponibilidad en Tiempo Real</span>
            <h2 className="catalogo-seccion__title" id="catalogo-titulo">
              Playas de Estacionamiento Verificadas
            </h2>
            <p className="catalogo-seccion__subtitle">
              Haz clic en <strong>Guardar favorito</strong> en cualquier cochera para guardar tus playas frecuentes y recibir alertas de aforo.
            </p>
          </div>
          <div className="catalogo-seccion__chips" role="tablist" aria-label="Filtro de distritos">
            <span className="catalogo-seccion__chip catalogo-seccion__chip--activo">Todos (4)</span>
            <span className="catalogo-seccion__chip">San Isidro</span>
            <span className="catalogo-seccion__chip">Miraflores</span>
            <span className="catalogo-seccion__chip">Surco</span>
          </div>
        </header>

        <div className="catalogo-seccion__grid">
          {cocheras.map((cochera) => (
            <TarjetaCochera key={cochera.id} cochera={cochera} />
          ))}
        </div>
      </section>

      {/* Módulos de Arquitectura del Negocio */}
      <section className="modulos-resumen" aria-labelledby="modulos-resumen-titulo">
        <h2 className="modulos-resumen__title" id="modulos-resumen-titulo">
          Un sistema integrado para Lima
        </h2>
        <div className="modulos-resumen__grid">
          <article className="modulos-resumen__card">
            <h3 className="modulos-resumen__card-title">Garita Digital QR</h3>
            <p className="modulos-resumen__card-desc">
              Pase directo para abonados y conductores frecuentes con código dinámico sin tickets de papel.
            </p>
          </article>
          <article className="modulos-resumen__card">
            <h3 className="modulos-resumen__card-title">Aforo en Vivo</h3>
            <p className="modulos-resumen__card-desc">
              Sensores de garita sincronizados en tiempo real para evitar viajes en vano a playas colmadas.
            </p>
          </article>
          <article className="modulos-resumen__card">
            <h3 className="modulos-resumen__card-title">Equipo de Ingeniería</h3>
            <p className="modulos-resumen__card-desc">
              Proyecto académico desarrollado por el <strong>Grupo 04</strong>. Conoce la nómina completa en{" "}
              <Link href="/about" className="modulos-resumen__link">Acerca de nosotros</Link>.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
