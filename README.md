# Quadrate pe

App web progresiva para conectar conductores con playas de estacionamiento independientes en Lima Metropolitana: garita digital con QR/PIN, aforo en vivo, tarifas transparentes por fracción y simulador de reserva dinámica por ETA.

## Arquitectura (Next.js 15 App Router)

| Ruta | Descripción | Tecnologías clave |
|---|---|---|
| `/` | Landing editorial de Quadrate pe (Hero con iPhone 3D interactivo, 4 módulos, Tour interactivo de Caseta 3D, Tarifas apilables, Testimonios, Lista de espera) | Server Components, `next/image` (AVIF/WebP), `next/dynamic` (`ssr: false`) para Three.js |
| `/demo` | Plataforma en vivo de playas de estacionamiento en Lima | TypeScript, TanStack Query (`staleTime: 2m`, `placeholderData`), Zustand (`persist` + `partialize`), `BroadcastChannel`, WebSocket, Framer Motion (`prefers-reduced-motion`) |
| `/about` | Información del proyecto y equipo (Grupo 04 — Ingeniería de Software) | Server Component, Metadata API |

> El microservicio opcional en FastAPI (`service/`) provee `/salud`, `/v1/aforo`, `/ws` y `/ws-telemetria` cuando se despliega en Cloud Run.

## Inicio rápido local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`, `http://localhost:3000/demo` y `http://localhost:3000/about`.

### Variables de entorno (`.env.local` y Vercel)

Nunca subas `.env.local` al repositorio. Configura estas variables en Vercel (**Settings → Environment Variables**) para *Preview* y *Production*:

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica para `metadataBase` y OpenGraph |
| `NEXT_PUBLIC_API_URL` | Endpoint base opcional de la API REST (`/v1/aforo`) |
| `NEXT_PUBLIC_WS_URL` | Endpoint WebSocket opcional de telemetría en vivo |

## Scripts disponibles

```bash
npm run dev         # Servidor de desarrollo con Turbopack
npm run lint        # ESLint (next/core-web-vitals + TypeScript)
npm run typecheck   # Verificación estricta de tipos (tsc --noEmit)
npm test            # Pruebas unitarias de arquitectura y contratos
npm run build       # Build optimizado de producción
npm start           # Servidor de producción local
npm run lighthouse  # Auditoría Lighthouse CI sobre / y /demo
```

## Flujo de despliegue y CI/CD

1. **Ramas y Pull Requests:** cada cambio entra por rama dedicada (`branch → PR → Preview en Vercel → merge a main`).
2. **GitHub Actions (`.github/workflows/ci.yml`):** ejecuta automáticamente `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` y **Lighthouse CI** contra `/` y `/demo`.
3. **Evidencia de rendimiento:** ver [`reports/lighthouse/PERFORMANCE.md`](reports/lighthouse/PERFORMANCE.md) y [`lighthouserc.json`](lighthouserc.json).
