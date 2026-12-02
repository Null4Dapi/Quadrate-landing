# Ficha Individual de Exposición — Cueva (4:50 – 6:25)
### *Pipeline CI/CD en GitHub Actions (`CI Quadrate Frontend`) y Flujo de Ramas*

**Tiempo asignado:** 1 minuto con 35 segundos (Máximo 1:45 min)  
**Objetivo principal:** Explicar el pipeline en `.github/workflows/ci.yml`, mostrar las ejecuciones exitosas en GitHub Actions y justificar la resolución de incidencias reales en el workflow y en `tsconfig.json`.

---

## 1. Recurso y Código a Proyectar en Pantalla

1. VS Code: `docs/university/presentaciones/semana-13/04-cueva-codigo.yml` (espejo de `.github/workflows/ci.yml`).
2. Navegador: Pestaña **Actions** de `https://github.com/Null4Dapi/Quadrate-landing` mostrando `CI Quadrate Frontend #1` (31 s) y `#2` (36 s) en verde ✅.

---

## 2. Puntos Clave a Señalar con el Mouse (Checklist)

1. **Bloque `on:`:** Trigger automático en `push` (`main`, `semana-12`, `semana-13`) y `pull_request` (`main`).
2. **Permisos (`contents: read`):** Principio de mínimo privilegio.
3. **Los 4 pasos clave (`npm ci`, `npm test`, `npm run build:local`, `npx next build`):** Puerta de calidad antes de publicar.
4. **En GitHub Actions:** Señalar los dos checks verdes ✅ sobre commits `45b73a5` y `81c7c68`.

---

## 3. Discurso Palabra por Palabra

> "Gracias Vílchez. Para garantizar que ningún cambio rompa producción, implementamos el workflow **`CI Quadrate Frontend`** en `.github/workflows/ci.yml`, disparado automáticamente ante cada `push` a `main`, `semana-12` o `semana-13` y ante cada `pull_request` hacia `main`.
>
> Como muestra `04-cueva-codigo.yml`, el runner `ubuntu-latest` con Node 22 ejecuta cuatro compuertas secuenciales:
> 1. `npm ci` para instalación determinista desde `package-lock.json`.
> 2. `npm test` para correr nuestras **11 pruebas unitarias y de guardas de seguridad** (`tests/build.test.mjs`).
> 3. `npm run build:local` para validar el ensamblado completo de `dist/`.
> 4. `npx next build` para comprobar TypeScript estricto y la compilación de Next.js 15 App Router —para lo cual excluimos `docs` en `tsconfig.json`, corrigiendo un fallo previo con fragmentos de presentaciones.
>
> En nuestra pestaña de GitHub Actions de `Null4Dapi/Quadrate-landing` comprobamos dos ejecuciones en verde: el run `#1` sobre `semana-12` (commit `45b73a5` en 31 segundos) y el run `#2` tras el merge a `main` (commit `81c7c68` en 36 segundos). Como incidencia real documentada, vimos que el workflow antiguo `Publicar Quadrate` falla en ese repo porque la federación OIDC de Google Cloud solo autoriza a `Kyndecueva/quadrate-publisher`; separar `CI Quadrate Frontend` resolvió la validación continua en nuestro repositorio principal.
>
> Cedo la palabra a Manuel para las métricas, pruebas y conclusiones."

---

## 4. Preguntas Trampa del Docente y Respuestas Blindadas

**P: ¿Por qué usan `npm ci` en GitHub Actions en lugar de `npm install`?**  
*R:* "Porque `npm ci` instala las versiones exactas fijadas en `package-lock.json` de manera limpia y reproducible, falla si el lockfile está desincronizado respecto a `package.json` y es más rápido en entornos de integración continua."

**P: ¿Por qué fallaba inicialmente `npx next build` antes de modificar `tsconfig.json`?**  
*R:* "Porque `tsconfig.json` incluía `**/*.tsx` de forma global y el compilador de TypeScript intentaba validar archivos de ejemplo antiguos dentro de `docs/university/presentaciones/semana-09/`. Al agregar `"docs"` en `"exclude"`, `next build` compila únicamente el código fuente productivo de la aplicación."
