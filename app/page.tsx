import type { Metadata } from "next";
import Link from "next/link";
import { HeroTypewriter } from "./components/landing/HeroTypewriter";
import { FavoritoDestacadoButton } from "./components/landing/FavoritoDestacadoButton";
import { CasetaTourSection } from "./components/landing/CasetaTourSection";
import { RatesSection } from "./components/landing/RatesSection";
import { ManifestoSlider } from "./components/landing/ManifestoSlider";
import { WaitlistForm } from "./components/landing/WaitlistForm";

export const metadata: Metadata = {
  title: "Quadrate pe — La app web de estacionamiento de Lima",
  description:
    "Quadrate pe conecta conductores con playas de estacionamiento independientes en Lima Metropolitana: garita digital QR, aforo en vivo y tarifas claras.",
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: identidad display real de Quadrate pe */}
      <section id="inicio" className="hero" aria-labelledby="hero-titulo">
        <div className="hero__container">
          <div className="hero__content">
            <HeroTypewriter />
            <p className="hero__description">
              Quadrate pe conecta conductores con playas de estacionamiento independientes. Tarifas transparentes, disponibilidad en vivo y reserva dinámica asegurada por tiempo estimado de llegada.
            </p>
            <div className="hero__actions">
              <Link href="/demo" className="hero__button hero__button--primary demo">
                Probar demo
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <figure className="hero__mockup-figure" id="hero-mockup-figure">
              <img
                src="/assets/mockup-iphone-lado.webp"
                alt="Mockup en perspectiva de la aplicación Quadrate pe en iPhone"
                width={772}
                height={1256}
                className="hero__mockup-image"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Módulos: Bento Grid de cuatro módulos */}
      <section id="modulos" className="modules" aria-labelledby="modulos-titulo">
        <div className="modules__container">
          <header className="modules__header">
            <span className="modules__eyebrow">Arquitectura del sistema</span>
            <h2 id="modulos-titulo" className="modules__title">
              Un sistema, cuatro módulos
            </h2>
            <p className="modules__description">
              Quadrate pe es una app web progresiva: funciona en el navegador del celular con la soltura de una app instalada. Las dos caras del negocio comparten la misma caseta digital.
            </p>
          </header>

          <div className="modules__bento">
            {/* Tarjeta 1: Garita digital */}
            <article className="modules__card modules__card--featured modules__card--celeste" tabIndex={0}>
              <div className="modules__card-header">
                <span className="modules__card-tag">Acceso Rápido</span>
              </div>
              <div className="modules__card-body">
                <h3 className="modules__card-title">Garita digital</h3>
                <p className="modules__card-desc">
                  <span className="modules__card-badge">Check-in &lt; 3 seg</span>
                  <span>
                    Credencial digital con QR o PIN en el portón. Abonados y conductores frecuentes pasan directo, sin papel ni filas.
                  </span>
                </p>
              </div>
              <div className="modules__card-visual modules__visual--garita" aria-hidden="true">
                <img
                  src="/assets/qr-credencial.webp"
                  alt="Credencial digital QR con autorización de paso"
                  width={200}
                  height={200}
                  className="modules__qr-img"
                  loading="lazy"
                />
              </div>
            </article>

            {/* Tarjeta 2: Aforo en vivo */}
            <article className="modules__card modules__card--verde" tabIndex={0}>
              <div className="modules__card-header">
                <span className="modules__card-tag">Disponibilidad Real</span>
              </div>
              <div className="modules__card-body">
                <h3 className="modules__card-title">Aforo en vivo</h3>
                <p className="modules__card-desc">
                  Cada entrada y salida actualiza el cupo real del estacionamiento: se ve al instante cuántos lugares quedan.
                </p>
              </div>
              <div className="modules__card-visual modules__visual--aforo">
                <div className="modules__occupancy" aria-hidden="true">
                  <div className="modules__occupancy-row">
                    <span className="modules__occupancy-status">
                      <span className="modules__status-dot" /> Plazas libres
                    </span>
                    <span className="modules__occupancy-badge">84% libre</span>
                  </div>
                  <div className="modules__occupancy-metric">
                    <strong className="modules__occupancy-count">42</strong>
                    <span className="modules__occupancy-total">/ 50 plazas</span>
                  </div>
                  <div className="modules__occupancy-track">
                    <div className="modules__occupancy-fill" style={{ width: "84%" }} />
                  </div>
                </div>
                <FavoritoDestacadoButton />
              </div>
            </article>

            {/* Tarjeta 3: Caja y liquidación */}
            <article className="modules__card modules__card--amarillo" tabIndex={0}>
              <div className="modules__card-header">
                <span className="modules__card-tag">Cierre Automático</span>
              </div>
              <div className="modules__card-body">
                <h3 className="modules__card-title">Caja y liquidación</h3>
                <p className="modules__card-desc">
                  El registro automático concilia cada sol con el movimiento que le dio origen. El talonario de papel deja de resolver el cierre del día.
                </p>
              </div>
              <div className="modules__card-visual modules__visual--caja" aria-hidden="true">
                <div className="modules__ledger">
                  <div className="modules__ledger-row">
                    <span>Recaudación turno</span>
                    <strong>S/ 2,480.00</strong>
                  </div>
                  <div className="modules__ledger-status">
                    <span className="modules__status-dot" /> Reconciliación 100% digital
                  </div>
                </div>
              </div>
            </article>

            {/* Tarjeta 4: Demanda en tiempo real */}
            <article className="modules__card modules__card--wide modules__card--naranja" tabIndex={0}>
              <div className="modules__card-header">
                <span className="modules__card-tag">Conexión Directa</span>
              </div>
              <div className="modules__card-body">
                <h3 className="modules__card-title">Demanda en tiempo real</h3>
                <p className="modules__card-desc">
                  La playa publica cupo y tarifas claras: el conductor elige con certidumbre antes de arrancar y la cochera recibe trámite formal.
                </p>
              </div>
              <div className="modules__card-visual modules__visual--demanda" aria-hidden="true">
                <figure className="modules__app-preview">
                  <img
                    src="/assets/app-screen-aforo.webp"
                    alt="Pantalla de la app Quadrate con reserva en trayecto y demanda activa en tiempo real"
                    width={280}
                    height={180}
                    className="modules__app-img"
                    loading="lazy"
                  />
                </figure>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Cómo funciona */}
      <CasetaTourSection />

      {/* 4. Tarifas claras */}
      <RatesSection />

      {/* 5. Manifiesto / Testimonios */}
      <ManifestoSlider />

      {/* 6. Contacto / Lista de espera */}
      <WaitlistForm />
    </>
  );
}
