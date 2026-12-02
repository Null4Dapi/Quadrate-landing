# Ficha Individual de Exposición — Vílchez (3:15 – 4:50)
### *Variables de Entorno (`.env.example`), Protección de Secretos y Guardas Automáticas*

**Tiempo asignado:** 1 minuto con 35 segundos (Máximo 1:45 min)  
**Objetivo principal:** Explicar por qué no se versionan secretos, mostrar `.env.example` + `.gitignore` y demostrar cómo `scripts/guardas.mjs` falla cerrado ante claves o hosts externos no autorizados.

---

## 1. Código a Proyectar en Pantalla

Abrir en VS Code: `docs/university/presentaciones/semana-13/03-vilchez-codigo.js` (referencia directa a `.env.example`, `.gitignore` y `scripts/guardas.mjs`).

---

## 2. Puntos Clave a Señalar con el Mouse (Checklist)

1. **`PLANTILLA_ENV_EXAMPLE`:** Señalar que los valores son ficticios/públicos (`NEXT_PUBLIC_*`) y no hay tokens ni contraseñas.
2. **`REGLAS_GITIGNORE`:** Resaltar la combinación `.env.*` + `!.env.example` (bloquea `.env.local` y `.env.production`, pero permite compartir la plantilla).
3. **`SECRETOS_BLOQUEADOS`:** Explicar que `scripts/guardas.mjs` escanea cada archivo en build y detiene la compilación con código de salida `2` si detecta una credencial accidental.

---

## 3. Discurso Palabra por Palabra

> "Gracias Diego. En una aplicación desplegada en la nube, nunca se deben subir credenciales o llaves privadas al repositorio, porque aunque se borren después, quedan expuestas en el historial de Git.
>
> Por eso aplicamos tres capas de protección, visibles en `03-vilchez-codigo.js`:
> 1. **Plantilla `.env.example`:** Versionamos en la raíz únicamente los nombres de las variables públicas requeridas (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WS_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ENABLE_LIVE_OVERLAY`) con valores ficticios de referencia.
> 2. **Reglas estrictas en `.gitignore`:** Bloqueamos `.env`, `.env.*`, `*.key` y `*.pem`, dejando explícitamente la excepción `!.env.example` para que cualquier compañero pueda clonar el proyecto siguiendo el README. Las variables reales viven cifradas dentro del panel de Vercel.
> 3. **Guardas automáticas cerradas (`scripts/guardas.mjs`):** Antes de generar la carpeta `dist/`, nuestro compilador escanea todo el árbol de archivos buscando patrones de claves de API (Google, AWS, GitHub, llaves privadas), extensiones ejecutables peligrosas y URLs externas no aprobadas en `config/destino.json`. Si detecta un riesgo, detiene la compilación automáticamente.
>
> Doy paso a Cueva para revisar el pipeline CI/CD en GitHub Actions."

---

## 4. Preguntas Trampa del Docente y Respuestas Blindadas

**P: Si alguien sube por error una API Key en un commit y la borra en el siguiente commit, ¿ya está seguro el proyecto?**  
*R:* "No. El commit anterior sigue existiendo en el historial de Git y puede ser leído por cualquiera que clone el repositorio. La regla de seguridad exige rotar o revocar inmediatamente esa credencial en el proveedor, además de usar `.gitignore` y guardas preventivas."

**P: ¿Qué diferencia hay entre una variable `NEXT_PUBLIC_` y una variable privada en Vercel?**  
*R:* "Toda variable con prefijo `NEXT_PUBLIC_` se inyecta en el código que viaja al navegador y es visible en DevTools, por lo que solo debe almacenar URLs o banderas públicas. Cualquier secreto privado debe omitir ese prefijo y permanecer exclusivamente en el entorno servidor de Vercel."
