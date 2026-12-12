import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/#inicio" className="footer__lockup" aria-label="Ir al inicio de Quadrate pe">
              <span className="footer__logo-text">Quadrate</span>
              <span className="footer__logo-badge">pe</span>
            </Link>
            <p className="footer__statement">
              La caseta digital de las playas de estacionamiento de Lima: control de aforo, garita sin papel y liquidación automática en un solo sistema.
            </p>
            <div className="footer__actions">
              <Link href="/demo" className="footer__cta">
                <span>Abrir la plataforma</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="footer__cta-icon">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
            <div className="footer__socials">
              <a className="footer__social" href="mailto:contacto@quadrate.pe" aria-label="Correo de soporte Quadrate pe">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
              <a className="footer__social" href="https://github.com/Quadrate-pe" target="_blank" rel="noopener noreferrer" aria-label="Repositorio en GitHub">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a className="footer__social" href="https://x.com/QuadratePe" target="_blank" rel="noopener noreferrer" aria-label="Cuenta oficial en X">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__column">
              <h3 className="footer__column-title">Producto</h3>
              <ul className="footer__column-list">
                <li><Link href="/#inicio" className="footer__column-link">App Web Progresiva</Link></li>
                <li><Link href="/#modulos" className="footer__column-link">Garita digital</Link></li>
                <li><Link href="/#modulos" className="footer__column-link">Aforo en vivo</Link></li>
                <li><Link href="/#modulos" className="footer__column-link">Caja y liquidación</Link></li>
                <li><Link href="/#modulos" className="footer__column-link">Demanda en tiempo real</Link></li>
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__column-title">Operación</h3>
              <ul className="footer__column-list">
                <li><Link href="/#como-funciona" className="footer__column-link">Cómo funciona</Link></li>
                <li><Link href="/#como-funciona" className="footer__column-link">Credencial QR y PIN</Link></li>
                <li><Link href="/#tarifas" className="footer__column-link">Tarifas y fraccionamiento</Link></li>
                <li><Link href="/#tarifas" className="footer__column-link">Abonados mensuales</Link></li>
                <li><Link href="/#manifiesto" className="footer__column-link">Cierre de turno digital</Link></li>
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__column-title">Lima Metropolitana</h3>
              <ul className="footer__column-list">
                <li><Link href="/demo" className="footer__column-link">San Isidro</Link></li>
                <li><Link href="/demo" className="footer__column-link">Miraflores</Link></li>
                <li><Link href="/demo" className="footer__column-link">Santiago de Surco</Link></li>
                <li><Link href="/demo" className="footer__column-link">San Borja</Link></li>
                <li><Link href="/about" className="footer__column-link">Acerca del proyecto</Link></li>
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__column-title">Contacto y Legal</h3>
              <ul className="footer__column-list">
                <li><Link href="/#contacto" className="footer__column-link">Afiliar cochera</Link></li>
                <li><a href="mailto:contacto@quadrate.pe" className="footer__column-link">Soporte técnico</a></li>
                <li><a href="mailto:contacto@quadrate.pe" className="footer__column-link">contacto@quadrate.pe</a></li>
                <li><Link href="/#contacto" className="footer__column-link">Términos del servicio</Link></li>
                <li><Link href="/#contacto" className="footer__column-link">Privacidad de datos</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© 2026 Quadrate pe. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
