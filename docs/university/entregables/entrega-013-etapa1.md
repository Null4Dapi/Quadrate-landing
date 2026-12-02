# ENTREGA FINAL (ETAPA 1 — PLANIFICACIÓN Y CONSOLIDACIÓN)

#### _Desarrollo Web Full Stack Frontend y Laboratorio de Experiencias Web Inmersivas | Ciclo 2026-2_

| Dato | Información |
| :--- | :--- |
| **Equipo N.º** | Grupo 04 · Sección 301 · Ciclo V |
| **Integrantes** | Pando Alanzo, Diego Iglesia (202310012)<br>Tapullima Herrera, Luciana del pilar (202310045)<br>Mendo Ruiz, Manuel (202310078)<br>Cueva Fabian, Eduardo (202310091)<br>Vilchez, José (202310103) |
| **Docente principal** | Mag. Ing. Juan Carlos Ramos |
| **Docente laboratorio** | Ing. Roberto Sánchez Solís |
| **Repositorio GitHub** | https://github.com/Null4Dapi/Quadrate-landing |
| **URL pública actual (Firebase)** | https://quadratepe.web.app |
| **URL Vercel (Etapa 2)** | https://quadrate-landing.vercel.app |

---

## 1. Propósito y continuidad del producto

Como equipo consolidamos **Quadrate pe** como la evolución continua del proyecto desarrollado a lo largo del semestre (Semanas 1 a 12), sin iniciar una aplicación paralela ni descartar las capacidades construidas. El propósito de esta Etapa 1 es planificar y verificar la coherencia arquitectónica, funcional, de rendimiento, seguridad y despliegue continuo del producto antes de ejecutar la publicación final en Vercel y cerrar las evidencias de laboratorio (Etapa 2) y el Informe del Examen Final.

---

## 2. Descripción del producto y propuesta de valor

**Quadrate pe** es una plataforma web orientada a conductores urbanos en **Lima Metropolitana** (con foco inicial en distritos de alta congestión como San Isidro, Miraflores, Santiago de Surco y San Borja) y operadores de playas de estacionamiento independientes.

- **Necesidad concreta:** Los conductores pierden tiempo circulando en busca de cochera sin conocer de antemano si existen plazas libres o cuál es la tarifa real por hora y fracción.
- **Propuesta de valor:** Mostrar disponibilidad en vivo, tarifas transparentes, tiempo estimado de llegada (ETA) y una experiencia rápida en redes móviles 4G sin obligar al usuario a iniciar sesión.
- **Componentes de la plataforma consolidada:**
  1. **Landing comercial editorial (`index.html`):** Comunica la propuesta de valor, módulos operativos, tarifas y formulario de contacto/lista de espera.
  2. **Experiencia interactiva aislada (`demo.html` / `/demo`):** Catálogo remoto paginado con búsqueda y filtro por distrito, detalle y simulador de reserva dinámica por ETA con pase digital QR/PIN, estado global persistente y telemetría WebSocket en tiempo real.
  3. **Capa en vivo inyectada (`overlay/` + `service/`):** Asistente conversacional por WebSocket/HTTP y redirección segura de telemetría hacia Cloud Run (`quadrate-live`).
  4. **Arquitectura Next.js 15 App Router en TypeScript (`app/`):** Rutas `/` y `/about` con layout compartido, Server Components por defecto, `'use client'` confinado a `BotonFavorito.tsx`, ISR (`revalidate: 60`) y Metadata API.
- **Funcionalidad diferenciadora:** Integración de telemetría determinista de aforo en tiempo real vía WebSocket junto con un **Simulador de Reserva por ETA** (`simulador-reserva.jsx`) que calcula tarifas fraccionadas y emite un código de acceso temporal con temporizador y limpieza segura de intervalos (`clearInterval`).

---

## 3. Cobertura de requerimientos funcionales (`RF-01` a `RF-10`)

| ID | Requerimiento | Cómo se resuelve en Quadrate pe | Evidencia en el repositorio |
| :--- | :--- | :--- | :--- |
| **RF-01** | **Navegación** | Navegación por anclas en la landing (`#inicio`, `#modulos`, `#como-funciona`, `#tarifas`, `#contacto`), enlace directo a `/demo` (`demo.html`) con `cleanUrls: true`, y rutas `/` y `/about` en Next.js App Router operables al recargar. | `index.html`, `demo.html`, `vercel.json`, `app/layout.tsx`, `app/about/page.tsx` |
| **RF-02** | **Catálogo** | Lista de playas de estacionamiento en Lima con distrito, dirección, tarifa/hora, plazas libres, aforo total, estado operativo y tiempo estimado de acceso. | `src/js/react/catalogo-remoto.jsx`, `src/js/react/tarjeta-cochera.jsx`, `app/page.tsx` |
| **RF-03** | **Búsqueda y filtros** | Búsqueda por texto (con atajos de teclado `/` para enfocar y `Escape` para limpiar), filtro por distrito (`Todos`, `San Isidro`, `Miraflores`, `Surco`, `San Borja`) y paginación. | `src/js/react/catalogo-remoto.jsx`, `src/js/react/datos-cocheras.js` |
| **RF-04** | **Detalle** | Selección de una cochera del catálogo para desplegar su panel lateral de detalle tarifario, ETA, cálculo de permanencia y generación de pase QR/PIN. | `src/js/react/simulador-reserva.jsx`, `src/js/react/quadrate-live-app.jsx` |
| **RF-05** | **Interacción** | Selección de cochera, ajuste de ETA (5/10/15 min) y permanencia, generación de pase digital con cuenta regresiva, conmutador de tema claro/oscuro y botón de favorito (`BotonFavorito.tsx`). | `src/js/react/simulador-reserva.jsx`, `app/components/BotonFavorito.tsx` |
| **RF-06** | **Datos** | Consumo de API REST simulada mediante TanStack Query (`useCocherasQuery`, `staleTime`) en `demo.html` y `fetch` con ISR (`revalidate: 60`) y `try/catch` de respaldo en `app/page.tsx`. | `src/features/catalog/useExperiences.js`, `app/page.tsx` |
| **RF-07** | **Estado compartido** | Store global con Zustand (`useAppStore`) para preferencia de tema y cola de notificaciones ambientales (limitada a 20 elementos), sincronizado entre pestañas vía `BroadcastChannel`. | `src/store/appStore.js`, `src/store/syncChannel.js` |
| **RF-08** | **Tiempo real** | Cliente WebSocket nativo a `/ws-telemetria` redirigido en producción por `overlay/shim-ws.js` hacia Cloud Run (`wss://quadrate-live-...run.app/ws-telemetria`), con reconexión automática, pausa por pestaña oculta y botón de evento simulado. | `src/js/react/quadrate-live-app.jsx`, `overlay/shim-ws.js`, `service/` |
| **RF-09** | **Persistencia** | Persistencia selectiva en `localStorage` mediante `zustand/middleware` (`partialize` exclusivo para `theme` bajo la clave `experiencias-app-store`, evitando guardar notificaciones volátiles). | `src/store/appStore.js`, `src/js/utils/theme.js` |
| **RF-10** | **Feedback** | Skeleton cards durante carga (`SkeletonTarjetaCochera`), estados de error con botón de reintento, estado vacío ante búsquedas sin coincidencias, notificaciones *toast* no intrusivas y atributos `aria-live`. | `src/js/react/catalogo-remoto.jsx`, `src/js/react/notificaciones-panel.jsx` |

---

## 4. Interfaz, experiencia de usuario y accesibilidad

Como equipo adoptamos los lineamientos visuales de `docs/DESIGN.md` y accesibilidad WCAG 2.2:
- **Diseño adaptable:** CSS Grid y Flexbox con puntos de quiebre probados en móvil, tableta y escritorio, evitando desbordamiento horizontal y reservando relaciones de aspecto en componentes visuales.
- **Semántica y teclado:** Uso estricto de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`; botones con `aria-label` y `aria-pressed`; atajos de teclado (`/` y `Escape`) en el buscador de cocheras.
- **Movimiento reducido:** Respeto a `prefers-reduced-motion` y ausencia de animaciones que bloqueen la lectura o la interacción.
- **Decisión de UX basada en evaluación previa:** Tras medir en la Semana 12 un `CLS` inicial de `0.18` provocado por cargas sin dimensiones reservadas y sobrecarga de hidratación en la landing, decidimos mantener la vista interactiva pesada confinada en `demo.html` (patrón *Isolated Interactive Showcase*) y reservar dimensiones explícitas (`width`, `height`, `aspect-ratio: 16 / 9`) junto con skeleton loaders en el catálogo.

---

## 5. Arquitectura y calidad frontend

### 5.1. Organización y separación de responsabilidades

- **`index.html` + `src/css/` + `src/js/`:** Landing comercial modular con BEM estricto (`kebab-case`), textos desacoplados en `src/js/content.js` y cero estilos o scripts en línea.
- **`src/js/react/` + `src/features/` + `src/store/`:** Capa interactiva React con TanStack Query (Server State) y Zustand (Client State), justificando que el aforo y lista de cocheras pertenecen a caché de red mientras que el tema y las notificaciones recientes pertenecen al estado global del cliente.
- **`app/` (Next.js 15 App Router + TypeScript):** Implementación tipada con `tsconfig.json` en modo `strict: true`, separación entre Server Components (`RootLayout`, `InicioPage`, `AboutPage`, `TarjetaCochera`) y Client Component puntual (`BotonFavorito`), asegurando compilación limpia sin `any` indiscriminados.
- **`scripts/` y `tests/`:** Pipeline determinista de ensamblado (`scripts/build.mjs`) y guardas de seguridad (`scripts/guardas.mjs`) cubiertas por 11 pruebas unitarias en `node:test`.

---

## 6. Rendimiento y optimización verificable

Para el cierre final tomamos como línea base y protocolo de referencia la auditoría ejecutada en la Semana 12 (`docs/university/entregables/entrega-012-etapa2.md`), donde mediante Lighthouse (Chrome modo incógnito, emulación móvil 4G) y React DevTools Profiler se verificaron dos optimizaciones principales:
1. **Confinamiento de hidratación (`'use client'` en hoja del árbol):** Redujo los re-renderizados padre a 0 y el render del botón interactivo a `0.8 ms`.
2. **Reserva de espacio (`aspect-ratio: 16 / 9`, `width`/`height` explícitos) y carga priorizada:** Redujo el LCP móvil de `3.10 s` a `1.56 s` y estabilizó el CLS de `0.18` a `0.00`.

En la Etapa 2 y en el Informe Final vincularemos además la verificación sobre la URL pública publicada en Vercel y la captura comparativa correspondiente.

---

## 7. Plan de despliegue, variables de entorno y CI/CD

### 7.1. Estrategia de despliegue en Vercel y Firebase Hosting
- **Sitio productivo en Vercel (`vercel.json`):** Configuramos `framework: null`, `buildCommand: "npm run build:local"`, `outputDirectory: "dist"` y `cleanUrls: true`, junto con cabeceras de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`). Esto publica tanto la landing (`/`) como la experiencia interactiva completa (`/demo`) generadas con las guardas de seguridad activas.
- **Espejo automatizado en Firebase Hosting (`.github/workflows/publicar.yml`):** Mantiene la publicación hacia `https://quadratepe.web.app` con `overlay/` conectado al servicio Cloud Run.

### 7.2. Variables de entorno (`.env.example`)
Creamos en la raíz del repositorio el archivo `.env.example` con variables públicas documentadas y valores ficticios de referencia (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WS_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ENABLE_LIVE_OVERLAY`), excluyendo todo archivo `.env` o `.env.*` mediante `.gitignore`.

### 7.3. Automatización con GitHub Actions (`.github/workflows/ci.yml`)
Incorporamos el workflow `CI Quadrate Frontend` activado en eventos `push` (ramas `main`, `semana-12`, `semana-13`) y `pull_request` hacia `main`, ejecutando:
1. `npm ci` (instalación reproducible).
2. `npm test` (11 pruebas de ensamblado y guardas de seguridad).
3. `npm run build:local` (construcción y validación de `dist/`).
4. `npx next build` (validación estricta de TypeScript y compilación de Next.js 15 App Router).

---

## 8. Seguridad y configuración

- **Cero secretos versionados:** `.gitignore` bloquea `.env`, `.env.*`, `*.key` y `*.pem`; adicionalmente `scripts/guardas.mjs` inspecciona cada archivo antes de empaquetar `dist/` buscando patrones de claves (`AIza...`, `AKIA...`, `ghp_...`, llaves privadas) o hosts externos no autorizados en `config/destino.json`.
- **Cabeceras HTTP y HTTPS:** En Firebase Hosting (`firebase.json`) se aplican `Strict-Transport-Security`, `Content-Security-Policy` y `X-Frame-Options: DENY`; en Vercel (`vercel.json`) se replican las cabeceras base sobre HTTPS automático.

---

## 9. Verificación técnica previa al Phase Gate (Etapa 1)

Antes de cerrar esta Etapa 1, ejecutamos en local las tres comprobaciones del pipeline CI con resultado exitoso:
- `npm test`: **11/11 pruebas aprobadas** (`node --test tests/*.test.mjs`).
- `npm run build:local`: **exit code 0**, generando `dist/` (`2 055 444 bytes`) con guardas de seguridad superadas.
- `npx next build`: **exit code 0**, compilando rutas estáticas `/`, `/_not-found` y `/about` tras excluir `docs` en `tsconfig.json` para evitar interferencia con fragmentos de presentaciones pasadas.

Con esta planificación verificada, autorizamos el paso a la **Etapa 2 (Despliegue en Vercel, captura de evidencias de Práctica 13 y consolidación del Informe Final)**.

---

## 10. Evidencia de publicación y CI/CD verificada

![Despliegue en Producción en Vercel — Quadrate pe](evidencias/evidencia-vercel-deployed.jpg)

![Dashboard de Vercel — Overview y Observability](evidencias/evidencia-vercel-dashboard.jpg)

![Ejecución exitosa de GitHub Actions — CI Quadrate Frontend](evidencias/evidencia-github-actions-ci.png)
