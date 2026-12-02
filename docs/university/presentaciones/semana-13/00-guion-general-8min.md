# Guion Maestro de Exposición (8 Minutos) — Semana 13
### *Despliegue Cloud en Vercel, Variables de Entorno, CI/CD con GitHub Actions y Sustentación Final*
**Proyecto:** Quadrate pe — Plataforma Web de Experiencias Interactivas para Estacionamientos en Lima  
**URL en Producción (Vercel):** https://quadrate-landing.vercel.app  
**Espejo Producción (Firebase + Cloud Run):** https://quadratepe.web.app  
**Repositorio:** https://github.com/Null4Dapi/Quadrate-landing  
**Duración Total:** 8 minutos cronometrados (Exactos)  
**Integrantes:** Luciana (1) · Diego (2) · Vílchez (3) · Cueva (4) · Manuel (5)  
**Modalidad de Presentación:** En vivo sobre el navegador (`quadrate-landing.vercel.app`), GitHub Actions y editor de código; directo al punto, técnico y verificable.

---

## Matriz de Tiempos y Roles

| # | Integrante | Minuto | Duración | Rol / Tema Técnico | Recurso o Archivo a Proyectar |
| :-: | :--- | :-: | :-: | :--- | :--- |
| **1** | **Luciana** | 0:00 – 1:35 | 1m 35s | **Problema, Propuesta de Valor, Demo en Vivo y Despliegue en Vercel** | `https://quadrate-landing.vercel.app` + `01-luciana-codigo.json` (`vercel.json`) |
| **2** | **Diego** | 1:35 – 3:15 | 1m 40s | **Arquitectura Consolidada, Estado (Zustand/TanStack), Tiempo Real y TypeScript** | `02-diego-codigo.ts` + vista `/demo` en navegador |
| **3** | **Vílchez** | 3:15 – 4:50 | 1m 35s | **Variables de Entorno (`.env.example`), `.gitignore` y Guardas de Seguridad** | `03-vilchez-codigo.js` (`.env.example` + `scripts/guardas.mjs`) |
| **4** | **Cueva** | 4:50 – 6:25 | 1m 35s | **Pipeline CI/CD con GitHub Actions (`CI Quadrate Frontend`) y Flujo de Ramas** | `04-cueva-codigo.yml` (`.github/workflows/ci.yml`) + pestaña GitHub Actions |
| **5** | **Manuel** | 6:25 – 8:00 | 1m 35s | **Rendimiento (Lighthouse/Build), Pruebas, Limitaciones y Conclusiones** | `05-manuel-codigo.ts` + Tabla de Métricas |

---

## Guion Continuo con Acotaciones Escénicas

### [0:00 – 1:35] Bloque 1: Luciana — Problema, Demo Publicada y Despliegue en Vercel
> **[En pantalla: Mostrar primero `https://quadrate-landing.vercel.app` en el navegador y luego cambiar a `01-luciana-codigo.json` (`vercel.json`) en VS Code]**

**Luciana:**  
"Buenos días profesor. Hoy presentamos la entrega final consolidada de **Quadrate pe**, una plataforma web creada para resolver un problema cotidiano en Lima Metropolitana: los conductores pierden entre 20 y 35 minutos buscando cochera en distritos como San Isidro, Miraflores, Surco y San Borja sin conocer el aforo ni la tarifa exacta por fracción.

Nuestra propuesta de valor es directa: *'Sin vueltas y pago exacto'*. Como ven en vivo en **`https://quadrate-landing.vercel.app`**, la aplicación ya está desplegada en producción con HTTPS en Vercel —en solo 12 segundos bajo nuestro proyecto *Tree Fast Group*— manteniendo además nuestro espejo operativo en Firebase Hosting (`quadratepe.web.app`).

En la landing principal comunicamos el producto y, al hacer clic en *'Probar demo'* o navegar directamente a `/demo`, el conductor accede al catálogo de playas sin necesidad de iniciar sesión.

Pasando a `01-luciana-codigo.json` (`vercel.json`), definimos de forma declarativa el build de producción: ejecutamos `npm run build:local` para empaquetar la carpeta `dist/`, activamos `cleanUrls: true` para que `/demo` cargue y recargue sin errores 404, e inyectamos cabeceras HTTP de seguridad como `X-Frame-Options: DENY` y `X-Content-Type-Options: nosniff`. Cada commit en `main` dispara automáticamente un nuevo despliegue en Vercel.

Le doy el pase a Diego para mostrar la arquitectura y los flujos interactivos."

---

### [1:35 – 3:15] Bloque 2: Diego — Arquitectura, Datos, Estado Compartido y Tiempo Real
> **[En pantalla: Mostrar brevemente `/demo` filtrando un distrito y abriendo el simulador; luego proyectar `02-diego-codigo.ts`]**

**Diego:**  
"Gracias Luciana. A lo largo del semestre evolucionamos el producto sin reescribirlo desde cero. En el navegador ven funcionando la experiencia `/demo`: incluye búsqueda por texto con atajo `/`, filtro por distrito, paginación y un **Simulador de Reserva por ETA** que calcula tarifas fraccionadas y emite un código QR/PIN con cuenta regresiva.

Como ven en `02-diego-codigo.ts`, nuestra arquitectura separa estrictamente tres responsabilidades:
1. **Server State con TanStack Query (`useCocherasQuery`):** Maneja la consulta del catálogo, caché (`staleTime`), skeletons de carga, errores recuperables y estado vacío.
2. **Client State con Zustand (`useAppStore`):** Gestiona el tema claro/oscuro y las notificaciones ambientales. Usamos `partialize` para persistir exclusivamente `theme` en `localStorage`, evitando almacenar notificaciones volátiles, y lo sincronizamos entre pestañas mediante `BroadcastChannel`.
3. **Tiempo real y Next.js 15:** En `quadratepe.web.app`, el shim de WebSocket (`shim-ws.js`) conecta la telemetría con nuestro backend FastAPI en Cloud Run, pausando el socket si la pestaña pasa a segundo plano. Paralelamente, en la carpeta `app/` mantenemos la arquitectura Next.js 15 App Router con TypeScript estricto, Server Components (`layout.tsx`, `page.tsx`, `about/page.tsx`) y `'use client'` confinado únicamente a `BotonFavorito.tsx`.

Paso el turno a Vílchez para explicar cómo protegemos las variables de entorno y la seguridad."

---

### [3:15 – 4:50] Bloque 3: Vílchez — Variables de Entorno, `.gitignore` y Guardas de Seguridad
> **[En pantalla: Proyectar `03-vilchez-codigo.js` mostrando `.env.example` y las reglas de `scripts/guardas.mjs`]**

**Vílchez:**  
"Gracias Diego. En una aplicación desplegada en la nube, nunca se deben subir credenciales o llaves privadas al repositorio, porque aunque se borren después, quedan expuestas en el historial de Git.

Por eso aplicamos tres capas de protección, visibles en `03-vilchez-codigo.js`:
1. **Plantilla `.env.example`:** Versionamos en la raíz únicamente los nombres de las variables públicas requeridas (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WS_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ENABLE_LIVE_OVERLAY`) con valores ficticios de referencia.
2. **Reglas estrictas en `.gitignore`:** Bloqueamos `.env`, `.env.*`, `*.key` y `*.pem`, dejando explícitamente la excepción `!.env.example` para que cualquier compañero pueda clonar el proyecto siguiendo el README. Las variables reales viven cifradas dentro del panel de Vercel.
3. **Guardas automáticas cerradas (`scripts/guardas.mjs`):** Antes de generar la carpeta `dist/`, nuestro compilador escanea todo el árbol de archivos buscando patrones de claves de API (Google, AWS, GitHub, llaves privadas), extensiones ejecutables peligrosas y URLs externas no aprobadas en `config/destino.json`. Si detecta un riesgo, detiene la compilación automáticamente.

Doy paso a Cueva para revisar el pipeline CI/CD en GitHub Actions."

---

### [4:50 – 6:25] Bloque 4: Cueva — Pipeline CI/CD en GitHub Actions y Flujo de Ramas
> **[En pantalla: Proyectar `04-cueva-codigo.yml` (`.github/workflows/ci.yml`) y luego mostrar la captura/pestaña de GitHub Actions en verde]**

**Cueva:**  
"Gracias Vílchez. Para garantizar que ningún cambio rompa producción, implementamos el workflow **`CI Quadrate Frontend`** en `.github/workflows/ci.yml`, disparado automáticamente ante cada `push` a `main`, `semana-12` o `semana-13` y ante cada `pull_request` hacia `main`.

Como muestra `04-cueva-codigo.yml`, el runner `ubuntu-latest` con Node 22 ejecuta cuatro compuertas secuenciales:
1. `npm ci` para instalación determinista desde `package-lock.json`.
2. `npm test` para correr nuestras **11 pruebas unitarias y de guardas de seguridad** (`tests/build.test.mjs`).
3. `npm run build:local` para validar el ensamblado completo de `dist/`.
4. `npx next build` para comprobar TypeScript estricto y la compilación de Next.js 15 App Router —para lo cual excluimos `docs` en `tsconfig.json`, corrigiendo un fallo previo con fragmentos de presentaciones.

En nuestra pestaña de GitHub Actions de `Null4Dapi/Quadrate-landing` comprobamos dos ejecuciones en verde: el run `#1` sobre `semana-12` (commit `45b73a5` en 31 segundos) y el run `#2` tras el merge a `main` (commit `81c7c68` en 36 segundos). Como incidencia real documentada, vimos que el workflow antiguo `Publicar Quadrate` falla en ese repo porque la federación OIDC de Google Cloud solo autoriza a `Kyndecueva/quadrate-publisher`; separar `CI Quadrate Frontend` resolvió la validación continua en nuestro repositorio principal.

Cedo la palabra a Manuel para las métricas, pruebas y conclusiones."

---

### [6:25 – 8:00] Bloque 5: Manuel — Rendimiento, Pruebas, Limitaciones y Cierre
> **[En pantalla: Proyectar `05-manuel-codigo.ts` con la tabla comparativa de métricas y resultados de build/tests]**

**Manuel:**  
"Gracias Cueva. Cerramos la sustentación con evidencia cuantitativa de rendimiento, calidad y limitaciones reales del producto.

En la auditoría reproducible de Lighthouse bajo emulación móvil 4G que ejecutamos sobre la arquitectura Next.js 15, detectamos inicialmente un LCP de `3.10 s` y un CLS de `0.18`. Al aplicar dos optimizaciones concretas —reservar dimensiones con `aspect-ratio: 16 / 9`, `width`/`height` explícitos y carga priorizada en el elemento principal, junto con el confinamiento de `'use client'` en `BotonFavorito`— obtuvimos:
- **LCP móvil:** bajó de `3.10 s` a **`1.56 s`** (reducción del 49.6%).
- **CLS:** bajó de `0.18` a **`0.00`** absoluto.
- **Performance Score móvil:** subió de `78` a **`99 / 100`** (y `100` en escritorio), con `0.8 ms` por interacción en React DevTools Profiler y 0 re-renderizados en los padres.
- En el build final de hoy (`02/12/2026`), `npm test` aprobó **11/11 pruebas**, `dist/` pesó **2.05 MB** y `npx next build` compiló `/` con apenas **554 bytes** propios y `/about` con **123 bytes**.

Finalmente, declaramos con transparencia tres limitaciones actuales y mejoras futuras:
1. La disponibilidad y el asistente operan con datos simulados deterministas sin base de datos transaccional.
2. Para habilitar el WebSocket directo desde `quadrate-landing.vercel.app` (además de `quadratepe.web.app`), se debe añadir el dominio `.vercel.app` a `ALLOWED_ORIGINS` en Cloud Run.
3. A futuro, unificaremos el catálogo de `/demo` dentro de rutas App Router para consolidar un único runtime Next.js SSR.

Con esto concluimos la presentación de **Quadrate pe**. Quedamos atentos a sus preguntas. Muchas gracias."
