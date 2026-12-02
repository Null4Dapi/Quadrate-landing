# Ficha Individual de Exposición — Luciana (0:00 – 1:35)
### *Producto, Demo en Vivo y Despliegue Cloud en Vercel (`https://quadrate-landing.vercel.app`)*

**Tiempo asignado:** 1 minuto con 35 segundos (Máximo 1:45 min)  
**Objetivo principal:** Presentar el problema real en Lima, la propuesta de valor de Quadrate pe, demostrar la aplicación publicada en Vercel y explicar la configuración declarativa en `vercel.json`.

---

## 1. Recurso y Código a Proyectar en Pantalla

1. Navegador abierto en **`https://quadrate-landing.vercel.app`** (mostrar landing `/` y hacer clic en *Probar demo* → `/demo`).
2. Archivo en VS Code: `docs/university/presentaciones/semana-13/01-luciana-codigo.json` (espejo de `vercel.json`).

---

## 2. Puntos Clave a Señalar con el Mouse (Checklist)

1. **En el navegador:** Señalar la URL HTTPS `https://quadrate-landing.vercel.app`, el hero editorial (*"Sin vueltas y pago exacto"*) y el paso hacia `/demo` sin pantalla de login.
2. **En `vercel.json` (`buildCommand` / `outputDirectory`):** Explicar que `npm run build:local` arma `dist/` aplicando las guardas antes de servirlo.
3. **En `vercel.json` (`cleanUrls: true`):** Resaltar que permite acceder directo a `/demo` y recargar la página sin `404`.
4. **En `vercel.json` (`headers`):** Señalar `X-Frame-Options: DENY` y `X-Content-Type-Options: nosniff`.

---

## 3. Discurso Palabra por Palabra

> "Buenos días profesor. Hoy presentamos la entrega final consolidada de **Quadrate pe**, una plataforma web creada para resolver un problema cotidiano en Lima Metropolitana: los conductores pierden entre 20 y 35 minutos buscando cochera en distritos como San Isidro, Miraflores, Surco y San Borja sin conocer el aforo ni la tarifa exacta por fracción.
>
> Nuestra propuesta de valor es directa: *'Sin vueltas y pago exacto'*. Como ven en vivo en **`https://quadrate-landing.vercel.app`**, la aplicación ya está desplegada en producción con HTTPS en Vercel —en solo 12 segundos bajo nuestro proyecto *Tree Fast Group*— manteniendo además nuestro espejo operativo en Firebase Hosting (`quadratepe.web.app`).
>
> En la landing principal comunicamos el producto y, al hacer clic en *'Probar demo'* o navegar directamente a `/demo`, el conductor accede al catálogo de playas sin necesidad de iniciar sesión.
>
> Pasando a `01-luciana-codigo.json` (`vercel.json`), definimos de forma declarativa el build de producción: ejecutamos `npm run build:local` para empaquetar la carpeta `dist/`, activamos `cleanUrls: true` para que `/demo` cargue y recargue sin errores 404, e inyectamos cabeceras HTTP de seguridad como `X-Frame-Options: DENY` y `X-Content-Type-Options: nosniff`. Cada commit en `main` dispara automáticamente un nuevo despliegue en Vercel.
>
> Le doy el pase a Diego para mostrar la arquitectura y los flujos interactivos."

---

## 4. Preguntas Trampa del Docente y Respuestas Blindadas

**P: ¿Por qué `vercel.json` usa `framework: null` y `npm run build:local` en lugar de desplegar solo `app/`?**  
*R:* "Porque en la evolución del semestre nuestro catálogo completo con búsqueda, filtros por distrito, TanStack Query, Zustand y el Simulador de Reserva por ETA vive en `index.html` + `demo.html` (`src/`). Configurar `buildCommand: 'npm run build:local'` y `outputDirectory: 'dist'` garantiza que la URL pública en Vercel sirva el 100% de las funcionalidades verificadas con las guardas de seguridad activas, mientras `npx next build` valida `app/` en GitHub Actions."

**P: ¿Qué sucede si un usuario recarga directamente `https://quadrate-landing.vercel.app/demo`?**  
*R:* "Gracias a `cleanUrls: true` en `vercel.json`, Vercel resuelve `/demo` directamente hacia `demo.html` con estado HTTP 200 sin necesidad de escribir `.html` en la URL ni arrojar error 404."
