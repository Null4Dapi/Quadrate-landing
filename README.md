# quadrate-publisher

Publica la página de **Quadrate pe** (repo público [Null4Dapi/Quadrate-landing](https://github.com/Null4Dapi/Quadrate-landing))
en Firebase Hosting (`quadratepe`) y le agrega una **capa en vivo** servida por Cloud Run: WebSocket con disponibilidad de
cocheras y un asistente con respuesta en streaming. El repo público no se modifica ni se copia a mano: cada hora se vuelve
a clonar y, si cambió, se publica solo.

```
Null4Dapi/Quadrate-landing ──(cada hora, GitHub Actions)──► guardas ► capa en vivo ► Firebase Hosting (quadratepe)
                                                                                         │
navegador ◄── página estática ─────────────────────────────────────────────────────────┘
    │
    └── wss://quadrate-live-….run.app/ws            chat en streaming
        wss://quadrate-live-….run.app/ws-telemetria disponibilidad en vivo para la demo (/demo.html) de la propia página
```

| Carpeta | Qué es |
|---|---|
| `scripts/` | `cambios` (¿hay algo nuevo?), `build` (arma `dist/`), `guardas` (seguridad), `verificar` (post-publicación) |
| `overlay/` | `live.js/css` (asistente), `shim-ws.js` (redirige la demo al servicio) — se inyectan, no tocan el código de la página |
| `service/` | Cloud Run `quadrate-live` (FastAPI): `/ws`, `/ws-telemetria`, `/v1/chat`, `/v1/aforo`, `/salud` |
| `config/destino.json` | repo de origen, sitio de Firebase, URLs del servicio, hosts externos permitidos |
| `.github/workflows/publicar.yml` | automatización (cron cada hora, manual y al cambiar este repo) |

Detalles de seguridad, costos y operación: [`docs/OPERACION.md`](docs/OPERACION.md).

## Desarrollo

```powershell
node --test tests/*.test.mjs                                  # generador y guardas
cd service; python -m venv .venv; .venv\Scripts\pip install -r requirements-dev.txt; .venv\Scripts\python -m pytest
node scripts/build.mjs                                        # clona el repo público y arma dist/ (aplica las guardas)
```

## Superficies del proyecto

El repositorio tiene tres superficies y cada una se sirve distinto. Confundirlas es el error más caro de este proyecto.

| Superficie | Código | Cómo se sirve |
|---|---|---|
| Landing estático | `index.html`, `src/css/`, `src/js/`, `overlay/` | `npm run build:local` arma `dist/` → Firebase Hosting (`quadratepe`) y proyecto Vercel **`quadrate-landing`** |
| App Router de Next.js 15 | `app/`, `src/js/react/` | Proyecto Vercel **`quadrate-next`** (`next build`) |
| Demo aislada | `demo.html` | Viaja dentro de `dist/` con el landing |

```powershell
npm start          # sirve dist/ (landing real) en http://localhost:3000
npm run dev        # sirve el App Router de Next.js en http://localhost:3000
npm run build:local # arma dist/ con la capa en vivo inyectada
npx next build      # compila y verifica el App Router
```

`dist/` nunca incluye `app/`: el App Router es una superficie aparte y no debe publicarse dentro del landing.

## Core Web Vitals y Lighthouse

Los umbrales viven en [`lighthouserc.json`](lighthouserc.json) y el job `Core Web Vitals (Lighthouse CI)` de
[`.github/workflows/ci.yml`](.github/workflows/ci.yml) los hace cumplir en cada push y pull request. Se miden las dos
superficies: el landing en `:3000` y el App Router en `:3100`.

```powershell
npm run build:local
npx next build
npm start                                        # :3000
npx next start -p 3100                           # :3100 en otra terminal
npm run lighthouse                               # Lighthouse CI contra ambas superficies
```

La última corrida real, con sus reportes HTML y JSON, queda en [`reports/lighthouse/`](reports/lighthouse/) junto a
[`reports/lighthouse/PERFORMANCE.md`](reports/lighthouse/PERFORMANCE.md), que explica cómo se generó y qué mejoras quedan
pendientes.

El App Router incluye `@vercel/speed-insights` y `@vercel/analytics`. Web Analytics está habilitado en el proyecto
`quadrate-next`; **Speed Insights requiere plan Pro o Enterprise** y el equipo está en Hobby, así que hoy queda inerto.
Mientras el plan no cambie, la evidencia de rendimiento que vale es Lighthouse CI y los reportes versionados.

## Datos de demostración

La disponibilidad de cocheras es **simulada** (determinista en el tiempo, sin base de datos). El asistente lo dice cada vez.
El chat responde con preguntas frecuentes locales (sin IA ni claves) y solo afirma lo que la página publica.
