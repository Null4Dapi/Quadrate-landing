/**
 * Subsistema tipado de gestión de tema (claro / oscuro) para Quadrate pe.
 */

export type ThemeMode = "light" | "dark";

export const CLAVE_TEMA = "quadrate_theme";

export function sanitizarTema(tema: unknown): ThemeMode {
  return tema === "dark" ? "dark" : "light";
}

export function obtenerTemaGuardado(): ThemeMode {
  if (typeof window === "undefined") return "light";

  try {
    const valor = window.localStorage.getItem(CLAVE_TEMA);
    if (valor === "dark" || valor === "light") {
      return valor;
    }
  } catch {
    // Almacenamiento bloqueado en navegación privada estricta
  }

  try {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // matchMedia no disponible
  }

  return "light";
}

export function guardarTema(tema: ThemeMode): ThemeMode {
  const seguro = sanitizarTema(tema);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CLAVE_TEMA, seguro);
      window.localStorage.setItem("quadrate_tema", seguro === "dark" ? "oscuro" : "claro");
    } catch {
      // Ignorar errores de cuota o privacidad
    }
  }
  return seguro;
}

export function aplicarTemaDOM(tema: ThemeMode): ThemeMode {
  const seguro = sanitizarTema(tema);
  if (typeof document !== "undefined") {
    if (seguro === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      document.body?.classList.add("tema-oscuro");
    } else {
      document.documentElement.removeAttribute("data-theme");
      document.body?.classList.remove("tema-oscuro");
    }
  }
  return seguro;
}
