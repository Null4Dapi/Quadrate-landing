# Registro de Cambios (CHANGELOG.md)

Todos los cambios notables en este proyecto se documentan en este archivo bajo el formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/) y siguiendo [Versionado Semántico](https://semver.org/lang/es/).

---

## [Unreleased]

### Añadido
- Evidencia de Core Web Vitals en `main`: `lighthouserc.json` con presupuestos de LCP/CLS/TBT y assertions de accesibilidad, SEO y buenas prácticas, el job `Core Web Vitals (Lighthouse CI)` en el workflow de CI y los reportes reales en `reports/lighthouse/`.
- `@vercel/speed-insights` y `@vercel/analytics` en el App Router. Web Analytics está habilitado en `quadrate-next`; Speed Insights requiere plan Pro o Enterprise y el equipo está en Hobby, así que permanece inerto.
- Despliegue del App Router de Next.js 15 en Vercel como proyecto `quadrate-next`, separado del landing estático.

### Cambiado
- `vercel.json` deja de forzar el build estático: el landing conserva `npm run build:local` y `dist` en la configuración de su proyecto de Vercel, y el App Router compila como Next.js.
- Centralizada la documentación técnica en `docs/`: `DESIGN.md` y un nuevo `ARCHITECTURE.md` que incorpora los presupuestos de rendimiento recuperados.
- Actualizadas las instrucciones de agentes y el índice del proyecto para reflejar las nuevas rutas.

### Corregido
- `scripts/build.mjs` ya no publica el App Router de Next.js (`app/`) dentro de `dist/`, y excluye `vercel.json`, `lighthouserc.json` y `reports/` del sitio publicado.

## [0.0.1] - 2026-10-03

### Añadido
- Estructura base del proyecto estático monolítico preparado para migración a JSX/React.
- Documentos de gobierno técnico y contexto de la versión inicial: `AGENTS.md`, `DESIGN.md`, `PERFORMANCE.md` y `README.md`; posteriormente, rendimiento se integró en `docs/ARCHITECTURE.md`.
- Sistema de tokens de diseño globales (`src/css/variables.css`) con estética editorial sobria y libre de clichés cyberpunk.
- Reseteo CSS moderno (`src/css/reset.css`) y hoja de estilos modular orquestadora (`src/css/main.css`).
- Módulos de estilo BEM por sección: `header.css`, `hero.css`, `features.css`, `rates.css`, `waitlist.css` y `footer.css`.
- Activos vectoriales limpios y optimizados: logotipo de Quadrate pe y mockups arquitectónicos para perfiles de Conductor y Caseta.
- Capa desacoplada de datos crudos (`src/js/content.js`) y configuración centralizada (`src/js/config.js`).
- Módulo de formulario interactivo de lista de espera (`src/js/features/waitlist.js`) con validación y accesibilidad semántica.
- Wrapper de llamadas de red nativo (`src/js/services/api.js`) y punto de entrada modular (`src/js/main.js`).
- Documento `index.html` estrictamente semántico (<300 líneas), accesible (a11y) y maquetado bajo enfoque mobile-first.
