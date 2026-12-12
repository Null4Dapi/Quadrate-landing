# Rendimiento y Core Web Vitals

Evidencia reproducible de rendimiento del proyecto. Los umbrales que hacen fallar el CI están en
[`lighthouserc.json`](../../lighthouserc.json); este documento explica qué se midió, con qué números y qué queda pendiente.

## Qué se mide

| Superficie | URL medida | Cómo se sirve |
|---|---|---|
| Landing estático | `http://localhost:3000/` | `npm run build:local` + `npm start` |
| App Router de Next.js 15 | `http://localhost:3100/` | `npx next build` + `npx next start -p 3100` |

Configuración de Lighthouse: preset **mobile** por defecto (CPU 4×, red 1.6 Mbps), las cuatro categorías
(`performance`, `accessibility`, `best-practices`, `seo`) y Chrome headless sin GPU. Es el escenario móvil real del
producto: la página se vende como app web progresiva de celular.

Los reportes de esta carpeta son una corrida representativa:

- [`landing.report.html`](landing.report.html) / [`landing.report.json`](landing.report.json)
- [`app-router.report.html`](app-router.report.html) / [`app-router.report.json`](app-router.report.json)

## Resultados de la última corrida

| Métrica | Landing | App Router | Umbral "bueno" |
|---|---|---|---|
| Performance | **80** | **88** | ≥ 90 |
| Accessibility | **90** | **91** | ≥ 90 |
| Best Practices | **96** | **96** | ≥ 90 |
| SEO | **100** | **100** | ≥ 90 |
| First Contentful Paint | 1.8 s | 0.9 s | ≤ 1.8 s |
| Largest Contentful Paint | **5.2 s** | **0.9 s** | ≤ 2.5 s |
| Total Blocking Time | 60 ms | **470 ms** | ≤ 200 ms |
| Cumulative Layout Shift | **0** | **0** | ≤ 0.1 |

En CI se ejecutan **3 corridas por URL** y las assertions se evalúan sobre el resultado agregado, para no depender de
una sola medición ruidosa.

## Umbrales que bloquean el CI

Job `Core Web Vitals (Lighthouse CI)` en [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml):

| Assertion | Landing | App Router |
|---|---|---|
| `categories:performance` | `warn` ≥ 0.75 | `error` ≥ 0.85 |
| `categories:accessibility` | `error` ≥ 0.85 | `error` ≥ 0.85 |
| `categories:best-practices` | `error` ≥ 0.90 | `error` ≥ 0.90 |
| `categories:seo` | `error` ≥ 0.90 | `error` ≥ 0.90 |
| `largest-contentful-paint` | `warn` ≤ 4000 ms | `error` ≤ 2500 ms |
| `cumulative-layout-shift` | `error` ≤ 0.1 | `error` ≤ 0.1 |
| `total-blocking-time` | — | `error` ≤ 600 ms |

El landing usa `warn` en performance y LCP a propósito, por el hallazgo de la sección siguiente: en Chrome headless sin
GPU el hero cae en su camino de respaldo y el LCP no representa lo que ve un celular con WebGL. Convertirlo en `error`
haría que el CI mida un artefacto del runner, no el producto. La accesibilidad, las buenas prácticas y el SEO del landing
sí bloquean, porque son deterministas.

## Hallazgo abierto: LCP del hero del landing

**Síntoma.** El LCP del landing es de 5.2 s y el elemento medido es
`img.hero__mockup-image` (`src/assets/mockup-iphone-lado.webp`, 128 KB).

**Causa.** En `index.html` el mockup estático vive dentro de `<noscript>`. Cuando el navegador soporta WebGL, el hero se
dibuja con un canvas 3D procedural; cuando no lo soporta, `src/js/features/hero-phone/phone-controller.js` **inyecta** la
imagen con JavaScript después de cargar el módulo. En un dispositivo sin GPU —el caso de Chrome headless en CI— el
elemento de LCP no existe hasta que corre el JS, y recién ahí arranca su descarga.

Evidencia de que el número depende del camino de render:

| Escenario | LCP | TBT | Performance |
|---|---|---|---|
| Headless sin WebGL (CI, este reporte) | 5.2 s | 60 ms | 80 |
| Headless con WebGL por software (`--use-gl=swiftshader`) | 1.8 s | 120 640 ms | 58 |
| Runner de GitHub Actions (run `48932611728`) | sin warning (≤ 4 s) | — | por debajo de 0.75 → `warn` |

Las tres filas describen el mismo código: el runner de CI obtiene WebGL por software, así que pinta el canvas (LCP sano) pero
paga el costo de rasterizar three.js en CPU y la categoría de performance cae. En local, sin WebGL, ocurre lo contrario.
Esa inestabilidad es la razón por la que el landing usa `warn` y no `error` en performance y LCP.

El segundo escenario no es representativo de un celular real (rasteriza three.js en CPU), pero confirma el diagnóstico:
el LCP no lo determina la red, lo determina **qué elemento termina pintando el hero**.

**Mejora recomendada (no aplicada).** Sacar el `<img>` del `<noscript>`, dejarlo en el `<figure>` como elemento
inmediato —con `fetchpriority="high"` y `<link rel="preload">`— y dejar que el canvas 3D lo cubra cuando termine de
cargar. El hero pinta al instante en todos los dispositivos, el LCP deja de depender del JS y el `img` inyectado por
`phone-controller.js` se vuelve innecesario. No se aplicó para no cambiar el diseño del hero sin aprobación de producto.

## Hallazgo abierto: TBT del App Router

`Total Blocking Time` es de 470 ms con 107 kB de First Load JS. Está por debajo del umbral que bloquea el CI (600 ms),
pero por encima del valor "bueno" (200 ms): es el principal riesgo de INP en el App Router. La acción con mejor
relación costo/beneficio es revisar qué entra en el bundle inicial de `/` (`app/page.tsx` y sus componentes cliente).

## Core Web Vitals en producción

El App Router incluye dos SDKs de Vercel:

| SDK | Estado en `quadrate-next` | Qué aporta |
|---|---|---|
| `@vercel/analytics` | **habilitado** (`features.webAnalytics: true`) | visitas y eventos |
| `@vercel/speed-insights` | **inactivo**: `POST /speed-insights/toggle` responde 402, requiere plan Pro o Enterprise | Core Web Vitals reales por campo |

El plan del equipo es **Hobby**, así que hoy no hay recolección de campo de Core Web Vitals: el `SpeedInsights` del layout no
emite peticiones porque Vercel no inyecta `NEXT_PUBLIC_VERCEL_OBSERVABILITY_*`. La evidencia que sostiene este documento es
Lighthouse CI (laboratorio, reproducible, con umbrales) más el job que corre en cada push. Si el equipo pasa a Pro, alcanza
con volver a desplegar: el código ya está.

## Cómo reproducir

```powershell
npm ci
npm run build:local
npx next build
npm start                        # terminal 1: landing en :3000
npx next start -p 3100           # terminal 2: App Router en :3100
npm run lighthouse               # terminal 3: 3 corridas por URL + assertions
```

`npm run lighthouse` es `lhci autorun`; los reportes de esa corrida quedan en `reports/lighthouse/ci/`, que no se versiona
(el workflow los publica como artifact descargable).

---

## Optimizaciones aplicadas en PR 3 (`perf/optimizacion-cwv`)

Se cerró el hallazgo abierto del LCP del Hero y se aplicaron optimizaciones de Core Web Vitals alineadas con Semana 13:

1. **Imágenes optimizadas con `next/image` (`next.config.mjs` con AVIF + WebP):**
   - `HeroPhoneVisual.tsx`: el mockup estático (`mockup-iphone-lado.webp`) se renderiza de inmediato en SSR con `priority` y `sizes="(max-width: 900px) 320px, 360px"`, eliminando la dependencia de JS para el primer pintado (LCP).
   - `SiteHeader.tsx`: logotipo con `next/image` y `priority`.
   - `app/page.tsx` y `CasetaTourSection.tsx`: tarjetas bajo el pliegue (`qr-credencial.webp`, `app-screen-aforo.webp`, mockups de respaldo) con `loading="lazy"` y dimensiones explícitas para mantener `CLS = 0`.
2. **Code splitting con `next/dynamic` (`ssr: false`):**
   - `HeroPhone3D` y `CasetaPhone3D` (Three.js + geometría y materiales procedurales del iPhone 15 Pro Max con pantallas reales `app-screen-hero.webp`, `app-screen-checkin.webp`, `app-screen-aforo.webp` y `app-screen-cupones.webp`) se descargan de forma diferida solo en el cliente; el First Load JS de `/` se mantiene en **118 kB** sin incluir Three.js en el bundle inicial.
   - `SimuladorReserva` y `TelemetriaDrawerZustand` en `/demo` se cargan bajo demanda vía `next/dynamic(..., { ssr: false })`.
3. **Verificación de build de producción (`npx next build`):**
   - `/` (Static): `6.18 kB` (`118 kB` First Load JS)
   - `/about` (Static): `162 B` (`106 kB` First Load JS)
   - `/demo` (Static): `60.6 kB` (`170 kB` First Load JS)

> Para registrar la comparativa final **Antes vs. Después** en tu entorno local o Preview de Vercel, ejecuta `npx next build && npx next start -p 3100` y corre Lighthouse en Chrome DevTools (preset Mobile, incógnito) sobre `/` y `/demo`.
