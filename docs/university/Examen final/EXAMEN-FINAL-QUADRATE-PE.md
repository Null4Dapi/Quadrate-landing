**UNIVERSIDAD AUTÓNOMA DEL PERÚ**

#### **ESCUELA PROFESIONAL DE INGENIERÍA DE SOFTWARE**

# **PLANTILLA DE ENTREGA**

# **EXAMEN FINAL INTEGRADO – PROYECTO INTEGRADOR**

## **Desarrollo Web Full Stack FrontEnd**

## **Laboratorio de Experiencias Web Inmersivas**

| **Dato** | **Información del equipo** |
| :--- | :--- |
| **Título del proyecto** | **Quadrate pe — Plataforma Web de Experiencias Interactivas para Estacionamientos en Lima** |
| **Docente** | **Mag. Ing. Juan Carlos Ramos (FrontEnd) · Ing. Roberto Sánchez Solís (Laboratorio)** |
| **Sección** | **301 · Ciclo V** |
| **Equipo** | **Grupo 04** |
| **Fecha de entrega** | **02/12/2026** |
| **Repositorio Git** | **https://github.com/Null4Dapi/Quadrate-landing** |
| **Aplicación publicada** | **https://quadrate-landing.vercel.app** *(espejo Firebase + Cloud Run: https://quadratepe.web.app)* |

| **N.º** | **Apellidos y nombres** | **Código** | **Responsabilidad principal** |
| :--- | :--- | :--- | :--- |
| **1** | **Pando Alanzo, Diego Iglesia** | **202310012** | **Arquitectura Frontend, App Router, Layout compartido y composición de componentes** |
| **2** | **Tapullima Herrera, Luciana del pilar** | **202310045** | **Diseño editorial BEM, flujo de producto, landing comercial y despliegue Vercel** |
| **3** | **Mendo Ruiz, Manuel** | **202310078** | **Gestión de repositorio, auditoría Core Web Vitals, pruebas y consolidación final** |
| **4** | **Cueva Fabian, Eduardo** | **202310091** | **Integración CI/CD (GitHub Actions), data fetching, revalidación y servicio Cloud Run** |
| **5** | **Vilchez, José** | **202310103** | **Seguridad, variables de entorno, guardas automáticas, estado global y accesibilidad** |

### **Semestre Académico 2026-2**

### **Resumen ejecutivo**

**Quadrate pe** es una plataforma web interactiva diseñada para resolver la búsqueda ineficiente y opaca de playas de estacionamiento en Lima Metropolitana (San Isidro, Miraflores, Santiago de Surco y San Borja). El producto conecta a conductores urbanos y operadores de garitas independientes mediante una interfaz editorial de alta legibilidad que muestra tarifas transparentes por hora y fracción, ocupación en tiempo real y tiempo estimado de acceso sin requerir registro previo.

El sistema consolida la evolución del proyecto integrador desarrollado durante el ciclo 2026-2: combina una landing comercial modular (`index.html`, CSS BEM, JS nativo), una experiencia interactiva aislada (`/demo` en `demo.html`) con catálogo paginado en **TanStack Query**, estado compartido y persistencia selectiva en **Zustand** (`localStorage` + `BroadcastChannel`), **Simulador de Reserva por ETA** con pase QR/PIN y telemetría **WebSocket** conectada a **FastAPI en Cloud Run**, junto con la arquitectura **Next.js 15 App Router en TypeScript** (`app/`) con Server Components, Client Component confinado (`BotonFavorito.tsx`), ISR (`revalidate: 60`) y Metadata API.

Durante el semestre se incorporaron guardas automáticas de seguridad (`scripts/guardas.mjs`), plantilla pública de entorno (`.env.example`), optimizaciones de renderizado que redujeron el LCP móvil de `3.10 s` a `1.56 s` y el CLS de `0.18` a `0.00` en las pruebas de laboratorio, y un pipeline CI/CD en **GitHub Actions** (`CI Quadrate Frontend`) que validó `11/11` pruebas unitarias, el ensamblado de producción (`dist/`) y la compilación estricta de Next.js 15. La aplicación quedó desplegada en producción en **Vercel** (`https://quadrate-landing.vercel.app`) en 12 segundos y mantiene un espejo operativo en **Firebase Hosting** (`https://quadratepe.web.app`).

---

## **1. Descripción del proyecto**

| **Elemento** | **Descripción del equipo** |
| :--- | :--- |
| **Nombre** | **Quadrate pe** |
| **Problema / necesidad** | Los conductores en distritos de alta congestión de Lima pierden entre 20 y 35 minutos buscando estacionamiento sin visibilidad previa de plazas libres ni tarifas exactas por fracción. |
| **Público objetivo y contexto** | Conductores urbanos en Lima Metropolitana (San Isidro, Miraflores, Surco, San Borja) desde dispositivos móviles 4G y operadores de cocheras independientes con garita digital. |
| **Objetivo general** | Proveer una aplicación web rápida, accesible y verificada en producción que permita descubrir cocheras, consultar aforo y simular reservas por tiempo estimado de llegada (ETA). |
| **Propuesta de valor** | *"Sin vueltas y pago exacto"*: visibilidad de aforo antes de salir, tarifas fraccionadas transparentes, acceso ágil sin fricción de login y reserva temporal asegurada por ETA. |
| **Flujos principales** | 1) Exploración comercial en landing (`/`), 2) Búsqueda, filtrado por distrito y paginación en catálogo (`/demo`), 3) Simulación de reserva por ETA con emisión de pase QR/PIN, 4) Monitoreo de eventos en vivo vía WebSocket y persistencia de tema. |

---

## **2. Alcance funcional de la versión final**

### **2.1 Funcionalidades implementadas**

| **N.º** | **Funcionalidad / flujo** | **Estado** | **Cómo se valida** | **Evidencia / ruta** |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Landing editorial, navegación por secciones y tour interactivo (`RF-01`)** | **Completa** | Navegar por `#inicio`, `#modulos`, `#como-funciona`, `#tarifas`, `#contacto`, probar menú móvil y acceder directo a `/demo`. | `https://quadrate-landing.vercel.app/` (`index.html`, `src/js/main.js`) |
| **2** | **Catálogo paginado con búsqueda y filtros por distrito (`RF-02`, `RF-03`, `RF-06`)** | **Completa** | Abrir `/demo`, escribir en el buscador (o pulsar `/`), filtrar por `San Isidro`, `Miraflores`, `Surco` o `San Borja` y cambiar de página. | `https://quadrate-landing.vercel.app/demo` (`src/js/react/catalogo-remoto.jsx`) |
| **3** | **Vista de detalle y Simulador de Reserva por ETA (`RF-04`, `RF-05`)** | **Completa** | Seleccionar una cochera en `/demo`, elegir ETA (5/10/15 min) y duración, emitir pase digital QR/PIN y observar la cuenta regresiva. | `src/js/react/simulador-reserva.jsx` |
| **4** | **Estado global compartido, persistencia y feedback (`RF-07`, `RF-09`, `RF-10`)** | **Completa** | Alternar modo claro/oscuro, recargar el navegador para comprobar persistencia en `localStorage` y revisar skeletons, vacíos y toasts. | `src/store/appStore.js`, `src/store/syncChannel.js`, `src/js/react/notificaciones-panel.jsx` |
| **5** | **Telemetría en tiempo real y asistente WebSocket (`RF-08`)** | **Completa (en espejo Firebase + Cloud Run)** | Abrir `https://quadratepe.web.app/demo`, verificar estado `en vivo` y presionar *Simular evento* para recibir tramas desde Cloud Run. | `overlay/shim-ws.js`, `service/`, `src/js/react/quadrate-live-app.jsx` |
| **6** | **Arquitectura Next.js 15 App Router con rutas `/` y `/about` (`RF-01`, `RF-05`, `RF-06`)** | **Completa (validada en build CI)** | Ejecutar `npx next build` y `npm run dev`; navegar entre `/` y `/about`, recargar `/about` y activar `BotonFavorito`. | `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/components/BotonFavorito.tsx` |

### **2.2 Flujos críticos de extremo a extremo**

| **Flujo** | **Pasos** | **Resultado esperado** | **Resultado observado / evidencia** |
| :--- | :--- | :--- | :--- |
| **F-01: Descubrimiento y filtrado de cochera en `/demo`** | 1. Ingresar a `/demo`.<br>2. Observar skeleton de carga (`isPending`).<br>3. Filtrar por distrito (`Miraflores`) o buscar texto; probar término inexistente para validar estado vacío. | El catálogo consulta vía TanStack Query con caché (`staleTime`), renderiza tarjetas filtradas y muestra estado vacío recuperable si no hay coincidencias. | Verificado en `src/js/react/catalogo-remoto.jsx` y `src/features/catalog/useExperiences.js`; ruta activa en `https://quadrate-landing.vercel.app/demo`. |
| **F-02: Reserva simulada por ETA y emisión de pase digital** | 1. Hacer clic en una tarjeta del catálogo.<br>2. Seleccionar ETA (5, 10 o 15 min) y minutos de permanencia.<br>3. Generar pase digital y cerrar el panel. | Se calcula tarifa fraccionada, se genera código `QP-<DIST>-<PIN>`, inicia contador regresivo de 15 min y al desmontar se limpia `clearInterval`. | Implementado y verificado en `src/js/react/simulador-reserva.jsx` (líneas 23–55) con limpieza de temporizador en `useEffect`. |
| **F-03: Persistencia de tema y sincronización multi-pestaña** | 1. Pulsar el conmutador `#tema-toggle` en el header.<br>2. Recargar la página y abrir otra pestaña del mismo origen. | El tema elegido (`light` / `dark`) se persiste en `localStorage` bajo `experiencias-app-store` sin guardar notificaciones volátiles. | Verificado en `src/store/appStore.js` (`partialize: (state) => ({ theme: state.theme })`) y `src/store/syncChannel.js`. |

### **2.3 Funcionalidades no concluidas y limitaciones**

- **Coexistencia de runtime estático/React (`dist/`) y Next.js App Router (`app/`):** Por continuidad evolutiva, Vercel publica `dist/` (`npm run build:local`) donde residen todos los flujos interactivos (`RF-01`–`RF-10`), mientras que la capa Next.js 15 en `app/` (`/` y `/about`) compila y se verifica en CI (`npx next build`), quedando como evolución futura unificar ambas vistas en un único servidor Next.js SSR.
- **Datos deterministas simulados (sin base de datos transaccional):** Conforme a `README.md`, la disponibilidad de cocheras y el chat de asistencia operan con datos simulados deterministas y preguntas frecuentes locales, sin pasarela de pagos ni reservas reales persistidas en BD.
- **Lista blanca de orígenes (`ALLOWED_ORIGINS`) en Cloud Run:** El servicio WebSocket en `southamerica-west1` restringe conexiones por cabecera `Origin`; funciona de forma nativa en `https://quadratepe.web.app` y requiere agregar `https://quadrate-landing.vercel.app` a `ALLOWED_ORIGINS` en Cloud Run para habilitar el socket en vivo también desde el dominio de Vercel.

---

## **3. Arquitectura y calidad del FrontEnd**

### **3.1 Arquitectura general y organización**

El repositorio organiza de forma modular la landing comercial, el demostrador interactivo, la capa en vivo desacoplada y la arquitectura Next.js 15 App Router:

```
Quadrate-landing/
├── index.html                  # Landing editorial comercial (HTML semántico)
├── demo.html                   # Vista interactiva aislada (/demo) con React + TanStack Query + Zustand
├── vercel.json                 # Configuración declarativa de build, cleanUrls y headers en Vercel
├── .env.example                # Plantilla de variables públicas sin secretos
├── .github/workflows/
│   ├── ci.yml                  # CI: npm ci -> npm test -> npm run build:local -> npx next build
│   └── publicar.yml            # CD hacia Firebase Hosting con WIF (OIDC)
├── app/                        # Next.js 15 App Router (TypeScript strict)
│   ├── layout.tsx              # RootLayout compartido (Server Component)
│   ├── page.tsx                # Inicio async Server Component (fetch + revalidate: 60 + fallback)
│   ├── about/page.tsx          # Ruta institucional /about (Server Component puro)
│   └── components/
│       ├── TarjetaCochera.tsx  # Componente presentacional tipado (Server)
│       └── BotonFavorito.tsx   # Microcomponente interactivo ('use client')
├── src/
│   ├── css/                    # Estilos modulares BEM (tokens, componentes, layout)
│   ├── features/catalog/       # Hook useCocherasQuery y cliente de API
│   ├── js/react/               # CatalogoRemoto, SimuladorReserva, QuadrateLiveApp, Notificaciones
│   └── store/                  # appStore.js (Zustand + persist) y syncChannel.js (BroadcastChannel)
├── overlay/                    # live.js, live.css y shim-ws.js (inyección desacoplada)
├── scripts/                    # build.mjs, guardas.mjs, cambios.mjs, verificar.mjs
└── tests/build.test.mjs        # 11 pruebas unitarias (node:test)
```

### **3.2 Componentes, tipado y reutilización**

| **Elemento** | **Uso en el proyecto** | **Archivo / evidencia** |
| :--- | :--- | :--- |
| **Componentes / composición** | Separación entre contenedores presentacionales (`TarjetaCochera`, `ContenedorLive`) y microcomponentes reactivos (`BotonFavorito`, `SimuladorReserva`). | `app/components/TarjetaCochera.tsx`, `src/js/react/contenedor-live.jsx` |
| **TypeScript** | Modo `strict: true` en `tsconfig.json`; interfaces `DatosCochera`, `TarjetaCocheraProps`, `BotonFavoritoProps`, `IntegranteEquipo` sin `any` indiscriminado. | `tsconfig.json`, `app/components/TarjetaCochera.tsx`, `app/about/page.tsx` |
| **Hooks propios** | `useCocherasQuery` encapsula consulta, paginación, filtros y caché en TanStack Query; efectos con cleanup de listeners e intervalos. | `src/features/catalog/useExperiences.js`, `src/js/react/simulador-reserva.jsx` |
| **Estado local / global** | Estado local (`useState`) para búsqueda, página, ETA y favoritos; estado global en Zustand (`useAppStore`) para tema y cola de notificaciones. | `src/js/react/catalogo-remoto.jsx`, `src/store/appStore.js` |
| **Gestión API / datos** | TanStack Query (`staleTime` + reintento en error) en `/demo`; `fetch(..., { next: { revalidate: 60 } })` con `try/catch` de respaldo en `app/page.tsx`. | `src/features/catalog/useExperiences.js`, `app/page.tsx` |
| **Rutas / layouts** | En Vercel: `/` (`index.html`) y `/demo` (`cleanUrls: true`); en Next.js 15: `RootLayout` compartido con `{children}` para `/` y `/about`. | `vercel.json`, `app/layout.tsx`, `app/about/page.tsx` |

### **3.3 Decisiones técnicas**

| **Decisión** | **Alternativas y justificación / trade-off** | **Evidencia** |
| :--- | :--- | :--- |
| **[1] Aislamiento de la vista interactiva en `/demo` (`demo.html`)** | *Alternativa:* Incrustar buscador, TanStack Query y WebSocket en `index.html`. *Motivo:* Mantener la landing principal ligera y enfocada en conversión mientras se confina la app pesada en `/demo`. *Trade-off:* Requiere mantener enlace claro entre `/` y `/demo`. | `AGENTS.md`, `index.html`, `demo.html` |
| **[2] Separación Server State (TanStack Query) vs Client State (Zustand)** | *Alternativa:* Guardar catálogo remoto en Zustand o Context API. *Motivo:* Evitar prop drilling y duplicación de caché de red; Zustand persiste únicamente `theme` con `partialize`. *Trade-off:* Dos librerías especializadas en lugar de un único store monolítico. | `src/store/appStore.js`, `src/features/catalog/useExperiences.js` |
| **[3] Confinamiento de `'use client'` en `BotonFavorito.tsx` y ISR en `app/page.tsx`** | *Alternativa:* Marcar páginas completas como `'use client'` o usar `no-store`. *Motivo:* Reducir JS hidratado en navegador y evitar cascadas de red manteniendo revalidación cada 60 s con fallback ante error. | `app/page.tsx`, `app/components/BotonFavorito.tsx` |

---

## **4. Experiencia de usuario, responsive y accesibilidad**

### **4.1 Vistas principales**

**Figura 1. Vista principal (Landing comercial publicada en Vercel)**

![Vista principal publicada en https://quadrate-landing.vercel.app](../entregables/evidencias/evidencia-vercel-deployed.jpg)

**_Descripción / comportamiento: Muestra el Hero editorial ("Sin vueltas y pago exacto."), conmutador de tema claro/oscuro en cabecera, acceso directo "Probar demo" / "Abrir la plataforma" hacia `/demo` y secciones modulares de propuesta de valor, desplegado en producción en 12 s bajo Tree Fast Group._**

#### **Figura 2. Catálogo interactivo y Simulador de Reserva (`/demo`)**

#### **[Capturar vista en vivo de `https://quadrate-landing.vercel.app/demo` al grabar sustentación]**

**_Descripción / comportamiento: Presenta el buscador con atajos de teclado (`/` y `Esc`), chips de filtro por distrito, tarjetas con plazas libres y tarifa/hora, drawer de telemetría WebSocket y panel lateral del simulador de pase QR/PIN._**

#### **Figura 3. Pipeline de despliegue en producción (Vercel Dashboard y GitHub Actions)**

![Panel Overview y Observability en Vercel](../entregables/evidencias/evidencia-vercel-dashboard.jpg)

![Workflow CI Quadrate Frontend en GitHub Actions](../entregables/evidencias/evidencia-github-actions-ci.png)

**_Descripción / comportamiento: Evidencia la publicación en `https://quadrate-landing.vercel.app` (`quadrate-landing-256dtfdyd-tree-fast-group.vercel.app`, estado `Ready`, 139 CDN Requests y 0% Error Rate) y la ejecución exitosa de `CI Quadrate Frontend #1` y `#2` sobre `semana-12` (`45b73a5`) y `main` (`81c7c68`)._**

### **4.2 Diseño adaptable**

| **Dispositivo / viewport** | **Flujo probado** | **Resultado** | **Ajustes / evidencia** |
| :--- | :--- | :--- | :--- |
| **Móvil (375 px)** | Menú hamburguesa, Hero, tarjetas de catálogo y botón simular | Legible y operativo sin desbordamiento horizontal | Ajuste previo en commit `f74bb6f` (*corregir desbordamiento del botón simular y ajustar espaciado de tarjeta*) |
| **Tableta (768 px)** | Grid de módulos, filtros de distrito y panel de simulador | Distribución fluida con CSS Grid y Flexbox | `src/css/components/quadrate-live.css`, `app/globals.css` |
| **Escritorio (1280+ px)** | Navegación completa, catálogo + simulador lateral sticky | Vista de dos columnas estable sin saltos de layout | Commit `0b3fbf9` (*fijar posicion sticky en demo*) |

### **4.3 Accesibilidad**

| **Verificación** | **Método / evidencia** | **Resultado** | **Corrección o pendiente** |
| :--- | :--- | :--- | :--- |
| **Semántica y jerarquía** | Inspección de HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) | Jerarquía única de `<h1>` y regiones identificadas con `aria-labelledby` | Cumplido; mantener auditoría continua al agregar secciones |
| **Contraste / legibilidad** | Revisión de tokens CSS en modo claro y oscuro (`docs/DESIGN.md`, `app/globals.css`) | Alto contraste entre texto principal y superficies en ambos temas | Cumplido |
| **Teclado / foco** | Pruebas de `Tab`, `Enter`, `Espacio`, `/` (enfocar buscador) y `Escape` (limpiar) | Controles operables por teclado; foco preservado | Cumplido (`src/js/react/catalogo-remoto.jsx`) |
| **Labels / nombres accesibles** | Inspección de `aria-label`, `aria-pressed`, `aria-expanded` y `<label>` asociados | Botones de tema, menú, favoritos y cierre de simulador correctamente etiquetados | Cumplido (`index.html`, `BotonFavorito.tsx`, `simulador-reserva.jsx`) |
| **Alt y motion reducido** | Atributos `width`, `height`, `alt` en imágenes y soporte `prefers-reduced-motion` | Sin desplazamientos inesperados en carga ni animaciones bloqueantes | Cumplido (`docs/ARCHITECTURE.md`) |

### **4.4 Interacciones y animaciones**

| **Interacción** | **Disparador** | **Comportamiento** | **Evidencia** |
| :--- | :--- | :--- | :--- |
| **[1] Simulador de reserva y cuenta regresiva** | Clic en cochera y botón generar pase | Calcula costo por fracción de 15 min, genera código `QP-*`, actualiza contador cada segundo y limpia intervalo al desmontar. | `src/js/react/simulador-reserva.jsx` |
| **[2] Conmutador de tema y botón favorito** | Clic / teclado (`Enter`/`Espacio`) | Alterna `data-theme="dark"` con persistencia `localStorage`; `BotonFavorito` actualiza `aria-pressed` y contador social sin re-renderizar padres. | `src/store/appStore.js`, `app/components/BotonFavorito.tsx` |

---

## **5. Integración de datos y comunicación**

| **Flujo** | **Tecnología / mecanismo** | **Estados y errores** | **Evidencia** |
| :--- | :--- | :--- | :--- |
| **API / datos** | TanStack Query (`useCocherasQuery`) en `/demo`; `fetch` con ISR (`next: { revalidate: 60 }`) en `app/page.tsx`. | Skeleton de carga (`isPending`), mensaje de error con reintento (`isError`/`refetch`), estado vacío y fallback local `COCHERAS_LIMA_BASE`. | `src/features/catalog/useExperiences.js`, `src/js/react/catalogo-remoto.jsx`, `app/page.tsx` |
| **Estado compartido** | Zustand con middleware `persist` + `BroadcastChannel` (`syncChannel.js`). | `partialize` persiste únicamente `theme` (`light`/`dark`); cola de notificaciones limitada a 20 elementos en memoria. | `src/store/appStore.js`, `src/store/syncChannel.js` |
| **Tiempo real (si aplica)** | WebSocket nativo a `/ws-telemetria` redirigido por `overlay/shim-ws.js` hacia Cloud Run (`wss://quadrate-live-...run.app/ws-telemetria`). | Estados `conectando`, `en vivo`, `reconectando` (reintento cada 4 s), pausa automática tras 60 s en segundo plano y botón *Simular evento*. | `src/js/react/quadrate-live-app.jsx`, `overlay/shim-ws.js`, `docs/OPERACION.md` |

---

## **6. Optimización y métricas**

### **6.1 Auditoría Lighthouse / Web Vitals**

| **Dato** | **Registro** |
| :--- | :--- |
| **URL auditada** | `http://localhost:3000` (auditoría de laboratorio Next.js 15 de Semana 12); pendiente adjuntar corrida final sobre `https://quadrate-landing.vercel.app` |
| **Fecha** | 25/11/2026 (línea base Semana 12) · Verificación de bundle final: 02/12/2026 |
| **Dispositivo / modo** | Mobile (Moto G Power emulado, CPU 4x, Fast 4G) y Desktop en Chrome 131 modo incógnito |
| **Herramienta / versión** | Google Lighthouse + React Developer Tools Profiler (3 corridas promediadas) |
| **Versión / commit** | Rama `semana-12` (`9ab0413`) / consolidado en `main` (`81c7c68`) |

| **Métrica** | **Antes** | **Después** | **Hallazgo / interpretación** |
| :--- | :--- | :--- | :--- |
| **Performance** | **78 / 100 (Mobile) · 89 / 100 (Desktop)** | **99 / 100 (Mobile `/` · 100 `/about`) · 100 / 100 (Desktop)** | Mejora significativa al eliminar carga sin prioridad de recurso LCP y estabilizar dimensiones. |
| **Accessibility** | **No registrado en tabla S12** | **Por capturar en corrida final sobre Vercel** | Validado por inspección manual de semántica, teclado y `aria-*`; sin puntaje numérico inventado. |
| **Best Practices** | **No registrado en tabla S12** | **Por capturar en corrida final sobre Vercel** | Cabeceras de seguridad activas en `vercel.json` y `firebase.json`. |
| **SEO (si aplica)** | **No registrado en tabla S12** | **Por capturar en corrida final sobre Vercel** | Implementado con Metadata API en `app/`, JSON-LD y `sitemap.xml`/`robots.txt`. |
| **LCP / INP / CLS** | **Mobile: LCP 3.10 s · CLS 0.18 · TBT 140 ms** | **Mobile: LCP 1.56 s (↓ 49.6%) · CLS 0.00 (↓ 100%) · Render botón 0.8 ms** | *Nota:* En `npx next build` (02/12/2026), ruta `/` pesa 554 B (107 kB First Load JS) y `/about` 123 B (103 kB); `dist/` pesa 2 055 444 bytes. |

### **6.2 Mejoras de rendimiento**

| **Oportunidad** | **Cambio** | **Impacto medido** | **Evidencia / commit** |
| :--- | :--- | :--- | :--- |
| **[1] Estabilización de layout y carga del recurso LCP** | Reserva de `aspect-ratio: 16 / 9`, dimensiones `width`/`height` explícitas, `next/image` / `fetchPriority="high"` y compresión de capturas a `.webp` + minificación de `three.js`. | LCP móvil reducido de `3.10 s` a `1.56 s` (↓ 49.6%) y CLS eliminado de `0.18` a `0.00`. | `docs/university/entregables/entrega-012-etapa2.md`, commit `7fc0cc5` |
| **[2] Confinamiento de hidratación cliente y aislamiento de vista pesada** | `'use client'` restringido a `BotonFavorito.tsx` (Server Components por defecto) y confinamiento de TanStack Query + WebSocket a `/demo`. | 0 re-renderizados padre en Profiler (`0.8 ms` por interacción) y `/about` en 123 B propios. | `app/about/page.tsx`, `app/components/BotonFavorito.tsx` |
| **[3] Control de caché HTTP y escalado eficiente de WebSocket** | `next: { revalidate: 60 }` en servidor, `Cache-Control` diferenciado por tipo de activo en `firebase.json` y cierre automático de socket en pestaña oculta tras 60 s. | Menor consumo de ancho de banda y control de instancias en Cloud Run. | `app/page.tsx`, `firebase.json`, `overlay/shim-ws.js` |

---

## **7. Repositorio, despliegue y CI/CD**

| **Elemento** | **Información / enlace** |
| :--- | :--- |
| **Repositorio Git** | https://github.com/Null4Dapi/Quadrate-landing |
| **Rama / commit entregado** | Rama `main` · Commit verificado en CI: `81c7c68` *(local actualizado tras push pendiente)* |
| **URL producción** | https://quadrate-landing.vercel.app *(y espejo https://quadratepe.web.app)* |
| **Preview (si aplica)** | https://quadrate-landing-256dtfdyd-tree-fast-group.vercel.app (deployment en Vercel) |
| **Hosting** | Vercel (`Tree Fast Group`, `Ready`, 139 CDN Requests, 0% Error Rate) + Firebase Hosting (`quadratepe`) |
| **Build / ejecución** | `npm run build:local` (`node scripts/build.mjs --upstream .` → `dist/`) · `npm test` · `npx next build` |
| **Variables de entorno** | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WS_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_ENABLE_LIVE_OVERLAY` (definidas en `.env.example`, sin secretos) |
| **README** | `README.md` y `docs/OPERACION.md` |

### **7.1 Pipeline CI/CD**

El flujo `.github/workflows/ci.yml` (`CI Quadrate Frontend`) automatiza la validación continua de calidad en cada cambio:

```
[push (main, semana-12, semana-13) / PR (main)]
        │
        ▼
[actions/checkout@v4 + setup-node@v4 (Node 22, cache npm)]
        │
        ▼
[npm ci] ──► [npm test (11 pruebas)] ──► [npm run build:local (dist/ + guardas)] ──► [npx next build (TS + App Router)]
```

| **Paso** | **Configuración / comando** | **Estado** | **Evidencia** |
| :--- | :--- | :--- | :--- |
| **Trigger** | `push` (`main`, `semana-12`, `semana-13`) y `pull_request` (`main`) | **Ejecutado** | `.github/workflows/ci.yml` (`CI Quadrate Frontend #1` y `#2`) |
| **Instalación** | `npm ci` | **Exitoso** | Ejecutado en runner `ubuntu-latest` |
| **Lint / Typecheck** | Incluido en `npx next build` (con `docs` excluido en `tsconfig.json`) | **Exitoso** | `CI Quadrate Frontend #2` (`81c7c68`, 36 s total) |
| **Tests** | `npm test` (`node --test tests/*.test.mjs`) | **Exitoso (11/11)** | Verificado en local y en GitHub Actions |
| **Build** | `npm run build:local` + `npx next build` | **Exitoso** | Verificado en local (`exit code 0`) y en CI |
| **Deploy / preview** | Integración Vercel en `main` (`vercel.json`) + `publicar.yml` en `Kyndecueva/quadrate-publisher` | **Exitoso en Vercel (12 s)** | `https://quadrate-landing.vercel.app` |

### **7.2 Seguridad básica**

- **No se versionan secretos; se usan variables de entorno del hosting/CI:** Verificado. `.gitignore` excluye `.env`, `.env.*`, `*.key` y `*.pem` (con excepción controlada `!.env.example` para plantilla ficticia).
- **Se revisan permisos y configuración del repositorio:** Verificado. Se detectó restricción de permisos al intentar publicar en un fork externo y se consolidó la entrega en `Null4Dapi/Quadrate-landing` con cuenta autorizada (`Vmendo-Ruiz`).
- **La aplicación publicada utiliza HTTPS:** Verificado en `https://quadrate-landing.vercel.app` y `https://quadratepe.web.app` (y `wss://` para Cloud Run).
- **No se exponen datos personales, tokens, claves ni información sensible:** Verificado automáticamente por `scripts/guardas.mjs` (detecta patrones de claves Anthropic, Google, AWS, GitHub y llaves privadas, además de bloquear hosts no autorizados).
- **Se revisan dependencias y errores de build antes de publicar:** Verificado mediante `npm test`, `npm run build:local` y `npx next build`.

---

## **8. Pruebas y validación**

| **ID** | **Tipo / escenario** | **Pasos / comando** | **Esperado** | **Obtenido** | **Estado / evidencia** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **T-01** | **Unitarias / guardas de seguridad** | `npm test` (`node --test tests/*.test.mjs`) | Todas las pruebas de inyección, exclusión y detección de secretos deben aprobar. | 11 pruebas ejecutadas, 11 aprobadas, 0 fallidas (~234–296 ms). | **Aprobado** (`tests/build.test.mjs`) |
| **T-02** | **Integración / ensamblado estático** | `npm run build:local` | Generar `dist/` con `index.html`, `demo.html`, `live/` y `upstream.json` sin alertas de guardas. | Exit code 0; `dist/` generado (`2 055 444 bytes`, huella `75f31b67e8a4dbe1`). | **Aprobado** (`scripts/build.mjs`) |
| **T-03** | **Compilación Next.js 15 y TypeScript** | `npx next build` | Compilar `/` y `/about`, verificar tipos strict y activar fallback si no hay red externa. | Exit code 0; `/` (554 B) y `/about` (123 B) prerenderizados estáticamente. | **Aprobado** (`app/`) |
| **T-04** | **Responsive / accesibilidad (revisión manual y commits UI)** | Revisión de viewport móvil/escritorio y atributos `aria-*` en `index.html` y `demo.html`. | Cero desbordamientos de botones y navegación completa por teclado. | Corregido desbordamiento del botón simular y espaciado de tarjetas. | **Aprobado** (commit `f74bb6f`) |
| **T-05** | **Pipeline CI en la nube y despliegue** | Push a `semana-12` (`45b73a5`) y `main` (`81c7c68`) + Deploy en Vercel. | Workflow `CI Quadrate Frontend` en verde y URL pública accesible. | CI #1 (31 s) y CI #2 (36 s) en verde; Vercel desplegado en 12 s. | **Aprobado** (`https://quadrate-landing.vercel.app`) |

### **8.1 Incidencias y correcciones**

| **Incidencia** | **Causa** | **Solución** | **Estado** | **Evidencia** |
| :--- | :--- | :--- | :--- | :--- |
| **[1] Fallo de `npx next build` por archivos de presentaciones** | `tsconfig.json` incluía `**/*.tsx`, intentando compilar fragmentos docentes en `docs/` (`Cannot find namespace 'JSX'`). | Excluir `"docs"` en `tsconfig.json`. | **Resuelto** | Commit `45b73a5` (`tsconfig.json`) |
| **[2] `.gitignore` ocultaba `.env.example`** | La regla `.env.*` ignoraba también la plantilla pública `.env.example` exigida por la rúbrica. | Agregar regla de negación `!.env.example` debajo de `.env.*`. | **Resuelto** | Commit `45b73a5` (`.gitignore`) |
| **[3] Desfase entre rama `semana-12` y `main` + fallo de `Publicar Quadrate` en repo secundario** | Los avances recientes estaban en `semana-12` con historial huérfano, y `Publicar Quadrate` solo autoriza OIDC desde `Kyndecueva/quadrate-publisher`. | Se integró `semana-12` en `main` (`81c7c68`) y se creó `CI Quadrate Frontend` independiente para validar pruebas y builds en `Null4Dapi/Quadrate-landing`. | **Resuelto** | Captura GitHub Actions (`CI #1` y `CI #2` ✅) |

---

## **9. Dificultades, aprendizaje y limitaciones**

| **Reto** | **Diagnóstico** | **Solución / decisión** | **Aprendizaje** |
| :--- | :--- | :--- | :--- |
| **[1] Coexistencia de landing estática, demostrador React y Next.js 15** | El proyecto evolucionó desde HTML/CSS/JS hacia React con TanStack Query/Zustand y luego a Next.js App Router, generando dos superficies de build distintas. | Mantener `vercel.json` apuntando a `dist/` para preservar el 100% de funcionalidades en vivo mientras CI valida `npx next build`. | En proyectos incrementales es clave definir explícitamente qué artefacto se publica en producción y no romper funcionalidades previas. |
| **[2] Historial de ramas no emparentado y permisos entre repositorios** | La rama `semana-12` tenía historial independiente respecto a `main` y otro repositorio del equipo rechazó push por falta de permisos. | Consolidar la integración en `main` (`Null4Dapi/Quadrate-landing`) con merge controlado y verificar historial antes de publicar. | La disciplina de ramas (`main` como única fuente de verdad) evita que la producción quede desactualizada frente al desarrollo local. |
| **[3] Seguridad de variables y control de orígenes en WebSockets** | Riesgo de filtrar URLs o claves en el cliente y bloqueo CORS/Origin al cambiar de dominio entre Firebase Hosting y Vercel. | Uso de `.env.example`, guardas cerradas en `scripts/guardas.mjs` y registro explícito de limitaciones de `ALLOWED_ORIGINS` en Cloud Run. | Publicar en Cloud exige coordinar el frontend con las políticas de origen y variables del backend serverless. |

---

## **10. Aportes individuales y coordinación**

| **Integrante** | **Responsabilidad** | **Aportes verificables (PR/commits/tareas)** | **Sección sustentada** |
| :--- | :--- | :--- | :--- |
| **Pando Alanzo, Diego Iglesia** | **Arquitectura y App Router** | `app/layout.tsx`, composición `RootLayout`/`{children}`, catálogo y estructura BEM | **Sección 3 (Arquitectura) y Layout** |
| **Tapullima Herrera, Luciana del pilar** | **Producto, UX y publicación** | Flujos de usuario, diseño editorial, `app/about/page.tsx` y coordinación de despliegue | **Secciones 1, 2 y Despliegue Vercel** |
| **Mendo Ruiz, Manuel** | **CI/CD, pruebas y rendimiento** | Push `semana-12` / `main` (`45b73a5`, `81c7c68`), auditoría Lighthouse y verificación CI | **Secciones 6, 7 y 8 (Métricas y Pruebas)** |
| **Cueva Fabian, Eduardo** | **Datos, caché y tiempo real** | Data fetching (`app/page.tsx`), TanStack Query (`useCocherasQuery`) y capa Cloud Run | **Sección 5 (Datos y WebSocket)** |
| **Vilchez, José** | **Seguridad, estado y a11y** | `.env.example`, `scripts/guardas.mjs`, Zustand (`appStore.js`) y accesibilidad WCAG | **Secciones 4 y 7.2 (UX y Seguridad)** |

---

## **11. Conclusiones y recomendaciones**

1. **Consolidación funcional verificada:** Quadrate pe cumple los requerimientos funcionales (`RF-01` a `RF-10`) combinando navegación clara, búsqueda/filtros, simulación de reserva por ETA, estado compartido con persistencia selectiva y feedback accesible.
2. **Arquitectura mantenible y tipada:** La separación entre presentación, lógica de red (TanStack Query), estado cliente (Zustand) y Server/Client Components tipados en Next.js 15 redujo acoplamiento y evitó re-renderizados innecesarios.
3. **Rendimiento comprobable:** Las intervenciones de reserva de espacio (`aspect-ratio`, dimensiones explícitas) y confinamiento de `'use client'` demostraron reducir el LCP móvil en 49.6% y eliminar el CLS a `0.00` en la medición de laboratorio.
4. **Automatización como garantía de calidad:** La incorporación de `CI Quadrate Frontend` (GitHub Actions) y `vercel.json` aseguró builds reproducibles, ejecución obligatoria de 11 pruebas de seguridad/ensamblado y despliegue en producción en 12 segundos.
5. **Seguridad por diseño:** La combinación de `.gitignore`, `.env.example` sin secretos y `scripts/guardas.mjs` previno filtración de credenciales y dependencias externas no autorizadas.

| **Recomendación** | **Prioridad** | **Responsable / continuidad** |
| :--- | :--- | :--- |
| **[1] Añadir `https://quadrate-landing.vercel.app` a `ALLOWED_ORIGINS` de `quadrate-live` en Cloud Run** | **Alta** | Equipo Infraestructura / Backend (para habilitar WebSocket en vivo directo en Vercel) |
| **[2] Unificar gradualmente las vistas de `demo.html` (`src/js/react/`) dentro de rutas App Router (`app/demo/page.tsx`)** | **Media** | Equipo Frontend (para consolidar un único runtime Next.js SSR en producción) |
| **[3] Conectar persistencia real de reservas y aforo en base de datos PostgreSQL / Firestore** | **Baja** | Equipo Full Stack (fase posterior al prototipo académico) |

---

## **12. Referencias y recursos**

1. Vercel Inc. (2026). *Vercel Documentation: `vercel.json` Configuration and Environment Variables*. https://vercel.com/docs
2. Next.js Core Team. (2026). *Next.js 15 App Router Documentation* (`next` v15.5.29). https://nextjs.org/docs/app
3. Meta Platforms Inc. (2026). *React 19 Documentation* (`react` v19.3.1). https://react.dev/
4. TanStack. (2026). *TanStack Query v5 Documentation* (`@tanstack/react-query` v5.107.1). https://tanstack.com/query/latest
5. Poimandres. (2026). *Zustand State Management* (`zustand` v5.1.0). https://zustand.docs.pmnd.rs/
6. Google Chrome Team. (2026). *Web Vitals & Lighthouse Documentation*. https://web.dev/vitals/
7. GitHub Inc. (2026). *GitHub Actions Documentation*. https://docs.github.com/en/actions

---

## **13. Evidencias y enlaces de entrega**

| **Evidencia** | **Enlace / ubicación** | **Permisos verificados** |
| :--- | :--- | :--- |
| **Repositorio y commit** | https://github.com/Null4Dapi/Quadrate-landing *(commit `81c7c68` en `main`)* | **Sí (público)** |
| **Aplicación publicada** | https://quadrate-landing.vercel.app *(espejo Firebase: https://quadratepe.web.app)* | **Sí (público HTTPS)** |
| **Preview** | Despliegues automáticos por rama/PR en Vercel (`Tree Fast Group`) | **Sí** |
| **Lighthouse** | `docs/university/entregables/entrega-012-etapa2.md` *(captura final Vercel por adjuntar)* | **Sí** |
| **Workflow CI/CD** | https://github.com/Null4Dapi/Quadrate-landing/actions (`CI Quadrate Frontend #1` y `#2` ✅) | **Sí (público)** |
| **Pruebas** | `tests/build.test.mjs` (`npm test` → 11/11 ✅; `npm run build:local` ✅; `npx next build` ✅) | **Sí** |
| **Video sustentación** | `[Pendiente: insertar enlace del video de 8–12 min tras grabación]` | **Por verificar** |
| **README** | `README.md` y `docs/OPERACION.md` | **Sí (público)** |
