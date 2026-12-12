import "./demo.css";

export default function DemoLoading() {
  return (
    <section
      id="vista-live"
      className="quadrate-live"
      aria-busy="true"
      aria-label="Cargando plataforma Quadrate Live"
    >
      <div className="quadrate-live__container">
        <header className="quadrate-live__header">
          <div className="quadrate-live__header-textos">
            <h1 className="quadrate-live__titulo">Playas de Estacionamiento en Lima</h1>
            <p className="quadrate-live__subtitulo">
              Consultá disponibilidad en vivo, tarifas dinámicas por hora y asegurá tu plaza al
              instante.
            </p>
          </div>
        </header>

        <div className="quadrate-live__layout">
          <div className="quadrate-live__principal">
            <div className="quadrate-live__grid" role="status" aria-live="polite">
              {[0, 1, 2].map((item) => (
                <div key={item} className="cochera-skeleton" aria-hidden="true">
                  <div className="cochera-skeleton__header">
                    <div className="cochera-skeleton__bar cochera-skeleton__bar--sm" />
                    <div className="cochera-skeleton__pill" />
                  </div>
                  <div className="cochera-skeleton__bar cochera-skeleton__bar--lg" />
                  <div className="cochera-skeleton__bar cochera-skeleton__bar--md" />
                  <div className="cochera-skeleton__metricas">
                    <div className="cochera-skeleton__caja" />
                    <div className="cochera-skeleton__caja" />
                    <div className="cochera-skeleton__caja" />
                  </div>
                  <div className="cochera-skeleton__footer">
                    <div className="cochera-skeleton__bar cochera-skeleton__bar--sm" />
                    <div className="cochera-skeleton__btn" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
