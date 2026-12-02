/**
 * Quadrate pe — Microinteracción de Botón Favorito en Landing (Semana 12)
 * Maneja el estado reactivo, accesibilidad WCAG 2.2 y persistencia en localStorage.
 */

export function inicializarBotonFavoritoLanding() {
  const boton = document.getElementById("btn-favorito-landing");
  if (!boton) return;

  const CLAVE_STORAGE = "quadrate_fav_landing";
  let esFavorito = localStorage.getItem(CLAVE_STORAGE) === "true";
  let contador = esFavorito ? 143 : 142;

  const actualizarInterfaz = () => {
    boton.setAttribute("aria-pressed", esFavorito ? "true" : "false");
    boton.classList.toggle("btn-favorito-landing--activo", esFavorito);

    const icono = boton.querySelector(".btn-favorito-landing__icon");
    const texto = boton.querySelector(".btn-favorito-landing__text");
    const conteo = boton.querySelector(".btn-favorito-landing__count");

    if (icono) icono.textContent = esFavorito ? "★" : "☆";
    if (texto) texto.textContent = esFavorito ? "Guardado en favoritos" : "Guardar en favoritos";
    if (conteo) conteo.textContent = `(${contador})`;
  };

  // Render inicial
  actualizarInterfaz();

  boton.addEventListener("click", () => {
    esFavorito = !esFavorito;
    contador = esFavorito ? contador + 1 : contador - 1;
    try {
      localStorage.setItem(CLAVE_STORAGE, String(esFavorito));
    } catch (e) {
      // Ignorar fallos de cuota o modo incógnito estricto
    }
    actualizarInterfaz();
  });
}
