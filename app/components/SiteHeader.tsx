"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "../store/appStore";
import { changeTheme } from "../store/syncChannel";

const ENLACES_NAVEGACION = [
  { etiqueta: "Producto", enlace: "/#inicio" },
  { etiqueta: "Módulos", enlace: "/#modulos" },
  { etiqueta: "Cómo funciona", enlace: "/#como-funciona" },
  { etiqueta: "Tarifas", enlace: "/#tarifas" },
  { etiqueta: "Contacto", enlace: "/#contacto" },
  { etiqueta: "Acerca de", enlace: "/about" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  useEffect(() => {
    const esOscuroDOM = document.documentElement.getAttribute("data-theme") === "dark";
    const temaActual = esOscuroDOM ? "dark" : "light";
    if (temaActual !== theme) {
      setTheme(temaActual);
    }
    // Sincronización inicial con el atributo inyectado antes de hidratar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const temaOscuro = theme === "dark";

  const alternarTema = () => {
    changeTheme(temaOscuro ? "light" : "dark");
  };

  const enDemo = pathname === "/demo";

  return (
    <header className="header">
      <div className="header__container">
        {!enDemo && (
          <button
            className="header__menu-toggle"
            type="button"
            aria-expanded={menuAbierto}
            aria-controls="navegacion-principal"
            aria-label={menuAbierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={() => setMenuAbierto((prev) => !prev)}
          >
            <span className="header__menu-icon" aria-hidden="true">
              <span className="header__menu-line" />
              <span className="header__menu-line" />
              <span className="header__menu-line" />
            </span>
          </button>
        )}

        <Link href="/" className="header__brand" aria-label="Ir al inicio de Quadrate pe">
          <Image
            src="/assets/logo.webp"
            alt="Logotipo de Quadrate pe"
            width={34}
            height={37}
            priority
            className="header__logo-img"
          />
          <span className="header__logo-text">Quadrate</span>
          <span className="header__logo-badge">pe</span>
        </Link>

        {!enDemo && (
          <nav
            id="navegacion-principal"
            className={`header__nav${menuAbierto ? " header__nav--open" : ""}`}
            aria-label="Navegación principal"
          >
            <ul className="header__nav-list">
              {ENLACES_NAVEGACION.map((item) => (
                <li key={item.enlace} className="header__nav-item">
                  <Link
                    href={item.enlace}
                    className="header__nav-link"
                    onClick={() => setMenuAbierto(false)}
                  >
                    {item.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="header__actions">
          <button
            type="button"
            id="tema-toggle"
            className="header__theme-pill"
            aria-label="Cambiar entre modo claro y oscuro"
            aria-pressed={temaOscuro}
            title="Cambiar tema (sincronizado entre pestañas)"
            onClick={alternarTema}
          >
            <span className="header__theme-option header__theme-option--claro" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="14"
                height="14"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            </span>
            <span className="header__theme-option header__theme-option--oscuro" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="14"
                height="14"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </span>
          </button>

          {enDemo ? (
            <Link
              href="/"
              className="header__cta"
              aria-label="Volver a la página principal de Quadrate"
            >
              Volver a la landing
            </Link>
          ) : (
            <Link href="/demo" className="header__cta">
              Abrir la plataforma
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
