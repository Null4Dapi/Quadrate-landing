# GUÍA DE PRÁCTICA Nº 13 — ENTREGABLE (ETAPA 2)

### _Laboratorio de Experiencias Web Inmersivas — Despliegue Cloud en Vercel, Variables de Entorno y CI/CD con GitHub Actions_

Semana 13 | Proyecto integrador: Plataforma Web de Experiencias Interactivas — Quadrate pe

---

## 1. Datos generales

| Elemento | Descripción |
| :--- | :--- |
| **Asignatura** | Laboratorio de Experiencias Web Inmersivas |
| **Unidad de aprendizaje** | Integración con Ecosistemas Avanzados |
| **Temática de la sesión** | Despliegue Cloud y CI/CD para Frontend Moderno: configuración en Vercel, variables de entorno para APIs y WebSockets, despliegue automático con GitHub Actions y monitoreo básico |
| **Equipo de desarrollo** | Grupo 04 · Sección 301 · Ciclo V |
| **Integrantes** | Pando Alanzo, Diego Iglesia (202310012)<br>Tapullima Herrera, Luciana del pilar (202310045)<br>Mendo Ruiz, Manuel (202310078)<br>Cueva Fabian, Eduardo (202310091)<br>Vilchez, José (202310103) |
| **Docente del laboratorio** | Ing. Roberto Sánchez Solís |
| **Repositorio GitHub** | https://github.com/Null4Dapi/Quadrate-landing |
| **URL pública en Vercel** | https://quadrate-landing.vercel.app |
| **URL pública espejo (Firebase Hosting)** | https://quadratepe.web.app |

---

## 2. Propósito de la práctica y continuidad respecto a la Etapa 1

En cumplimiento del **Phase Gate** establecido en `docs/university/AGENTS.md`, esta Etapa 2 materializa la planificación definida en `docs/university/entregables/entrega-013-etapa1.md`. Como equipo configuramos el repositorio de **Quadrate pe** para su publicación continua en **Vercel**, protegimos los parámetros de conexión mediante variables de entorno y una plantilla `.env.example`, y automatizamos la verificación de calidad mediante **GitHub Actions**.

---

## 3. Desarrollo de actividades procedimentales

### 3.1. Actividad 1: Integración del repositorio con Vercel

Como equipo definimos el archivo declarativo `vercel.json` en la raíz del proyecto para asegurar despliegues reproducibles desde la rama `main`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "buildCommand": "npm run build:local",
  "outputDirectory": "dist",
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

**Decisiones técnicas aplicadas:**
1. **Carpeta de salida estática controlada (`dist/`):** Al ejecutar `npm run build:local` (`node scripts/build.mjs --upstream .`), el generador copia únicamente los recursos permitidos, aplica las guardas de seguridad (`scripts/guardas.mjs`) e inyecta la capa en vivo (`overlay/live.js`, `overlay/shim-ws.js`) sobre `index.html` y `demo.html`.
2. **Rutas limpias y recarga segura (`cleanUrls: true`):** Permite acceder directamente a `/` y `/demo` sin exponer la extensión `.html` ni provocar errores `404` al recargar.
3. **Despliegue automático por commits:** Cada `push` hacia la rama `main` dispara una nueva compilación en producción en Vercel, mientras que las ramas secundarias o Pull Requests generan URLs *Preview* aisladas para revisión previa.

---

### 3.2. Actividad 2: Configuración de variables de entorno

Para separar la configuración de entorno del código fuente sin filtrar credenciales, implementamos dos mecanismos complementarios:

1. **Plantilla pública documentada (`.env.example`):**
   ```dotenv
   NEXT_PUBLIC_SITE_URL=https://quadrate-landing.vercel.app
   NEXT_PUBLIC_WS_URL=wss://api-ejemplo.quadrate.pe/ws
   NEXT_PUBLIC_API_URL=https://api-ejemplo.quadrate.pe
   NEXT_PUBLIC_ENABLE_LIVE_OVERLAY=true
   ```
   El archivo `.env.example` contiene exclusivamente nombres de variables y valores ficticios de referencia, manteniendo habilitado su seguimiento en Git mediante la excepción `!.env.example` dentro de `.gitignore`, mientras que `.env`, `.env.*`, `*.key` y `*.pem` permanecen bloqueados.

2. **Configuración segura en el proveedor Cloud y guardas automáticas:**
   - En el panel de Vercel (*Project Settings → Environment Variables*) se registran las variables correspondientes por ambiente (*Production* y *Preview*).
   - Adicionalmente, `scripts/guardas.mjs` audita el árbol de archivos antes de empaquetar `dist/` para bloquear cualquier secreto accidental (`AIza...`, `AKIA...`, `ghp_...`, llaves privadas) o host externo no autorizado en `config/destino.json`.
   - En el entorno de producción actual (`https://quadratepe.web.app`), la URL del servicio en tiempo real (`wss://quadrate-live-365843518799.southamerica-west1.run.app/ws`) se resuelve sin exponer llaves privadas ni tokens de base de datos en el navegador.

---

### 3.3. Actividad 3: Implementación de Workflow CI/CD con GitHub Actions

Creamos el flujo de integración continua en `.github/workflows/ci.yml`, ejecutado automáticamente en `push` (`main`, `semana-12`, `semana-13`) y `pull_request` (`main`):

```yaml
name: CI Quadrate Frontend
on:
  push:
    branches: [main, semana-12, semana-13]
  pull_request:
    branches: [main]
```

**Etapas automatizadas del pipeline:**
1. **Checkout y entorno Node 22:** `actions/checkout@v4` y `actions/setup-node@v4` con caché de `npm`.
2. **Instalación determinista:** `npm ci` utilizando `package-lock.json`.
3. **Pruebas unitarias y guardas (`npm test`):** Ejecuta `node --test tests/*.test.mjs` (11 pruebas que validan inyección de overlay, exclusión de archivos no públicos, detección de secretos y límites de tamaño).
4. **Build de producción estático (`npm run build:local`):** Verifica el ensamblado completo de `dist/` y la integridad de `index.html` y `demo.html`.
5. **Verificación TypeScript y Next.js 15 (`npx next build`):** Comprueba tipado estricto en `app/` tras excluir `docs` en `tsconfig.json`.

Complementariamente, `.github/workflows/publicar.yml` mantiene la publicación automatizada hacia Firebase Hosting usando autenticación por federación de identidad (OIDC / Workload Identity Federation) sin almacenar claves estáticas en GitHub Secrets.

---

## 4. Verificación en local y evidencias de entrega

### 4.1. Validación local previa al despliegue

| Comprobación | Comando ejecutado | Resultado observado |
| :--- | :--- | :--- |
| **Suite unitaria y guardas** | `npm test` | **11/11 pruebas aprobadas** (`fail: 0`, `duration_ms ~234 ms`) |
| **Ensamblado de producción** | `npm run build:local` | **Exit code 0**, `dist/` generado (`2 055 444 bytes`) superando guardas |
| **Compilación Next.js 15 + TS** | `npx next build` | **Exit code 0**, rutas `/`, `/_not-found` y `/about` compiladas sin errores |

### 4.2. Evidencia digital solicitada en la guía

| Evidencia solicitada | Enlace / Ubicación | Estado |
| :--- | :--- | :--- |
| **Enlace a la aplicación desplegada (Vercel)** | https://quadrate-landing.vercel.app *(preview: https://quadrate-landing-256dtfdyd-tree-fast-group.vercel.app)* | Publicado (HTTPS · Ready) |
| **Enlace espejo en producción (Firebase)** | https://quadratepe.web.app | Operativo |
| **Enlace al repositorio GitHub** | https://github.com/Null4Dapi/Quadrate-landing | Actualizado (`main` `81c7c68`, `semana-12` `45b73a5`) |
| **Capturas del dashboard de Vercel** | Estado `Ready` (12 s, `treefastgroup-7089`), Observability 6h: **139 CDN Requests · 0 Function Invocations · 0% Error Rate** | Adjuntadas abajo |
| **Captura de ejecución de GitHub Actions** | https://github.com/Null4Dapi/Quadrate-landing/actions (`CI Quadrate Frontend #1` en `45b73a5` [31 s] y `#2` en `81c7c68` [36 s] en verde) | Adjuntada abajo (✅ verde) |

### 4.3. Capturas verificadas de Vercel y GitHub Actions

![Figura 1. Confirmación de despliegue en producción en Vercel (12 s)](evidencias/evidencia-vercel-deployed.jpg)

![Figura 2. Panel Overview y Observability de Vercel (139 CDN Requests, 0% Error Rate)](evidencias/evidencia-vercel-dashboard.jpg)

![Figura 3. Historial de ejecuciones de GitHub Actions (CI Quadrate Frontend #1 y #2 en verde)](evidencias/evidencia-github-actions-ci.png)

---

## 5. Respuestas a las preguntas orientadoras de la práctica

### Pregunta 1: ¿Qué ventajas ofrece el despliegue continuo en proyectos frontend?
**Respuesta del equipo:** El despliegue continuo (*Continuous Deployment*) automatiza el paso desde el commit verificado hasta la publicación en producción, eliminando compilaciones manuales propensas a error humano. En Quadrate pe aporta tres ventajas concretas:
1. **Entregas frecuentes y seguras:** Cada cambio aprobado en `main` se compila bajo el mismo entorno reproducible y se publica en segundos con HTTPS automático.
2. **Previsualización por rama (*Preview Deployments*):** Permite validar visualmente nuevas interfaces (como ajustes en el simulador de reserva o catálogo) en una URL temporal antes de afectar a los conductores en producción.
3. **Reversión inmediata (*Rollback*):** Si una actualización presenta una anomalía, tanto Vercel como Firebase Hosting conservan el historial de despliegues inmutables para restaurar la versión estable anterior con un clic.

### Pregunta 2: ¿Por qué es importante proteger las variables de entorno?
**Respuesta del equipo:** Porque las variables de entorno contienen configuraciones sensibles de infraestructura, llaves de API, credenciales de servicios externos o rutas privadas que, de quedar expuestas en el historial de Git o en el bundle JavaScript descargado por el navegador, pueden ser extraídas por terceros para suplantar identidades, agotar cuotas facturables o comprometer datos. Incluso si un secreto se elimina en un commit posterior, permanece visible en el historial de Git; por ello la práctica exige excluir `.env` mediante `.gitignore`, versionar únicamente `.env.example` con valores ficticios, delegar secretos reales al gestor cifrado del proveedor cloud y distinguir estrictamente qué variables pueden llevar el prefijo público `NEXT_PUBLIC_`.

### Pregunta 3: ¿Cómo impacta CI/CD en la calidad del software?
**Respuesta del equipo:** Un pipeline CI/CD actúa como puerta de calidad automatizada (*Quality Gate*) antes de que el código llegue al usuario final. En lugar de confiar en verificaciones manuales en la máquina de un solo desarrollador, GitHub Actions ejecuta de forma sistemática pruebas unitarias (`npm test`), guardas de seguridad (`scripts/guardas.mjs`), validación de tipos TypeScript y compilación de producción (`npm run build:local` y `npx next build`) ante cada `push` o `pull_request`. Esto detecta regresiones de forma temprana, unifica el criterio de aceptación entre todos los integrantes del equipo y garantiza que la rama `main` permanezca siempre en estado desplegable.

---

## 6. Resultados y discusión sobre el producto de aprendizaje

Como equipo comprobamos que separar el empaquetado determinista (`dist/` con guardas cerradas), las variables de entorno desacopladas (`.env.example`) y la validación automática en CI/CD convierte una aplicación frontend académica en un producto mantenible y apto para producción. Como principal punto de atención identificamos la gestión de permisos entre repositorios remotos del equipo (`origin` y `upstream`) y la necesidad de autorizar explícitamente el dominio final `.vercel.app` dentro de `ALLOWED_ORIGINS` en Cloud Run si se requiere habilitar tráfico WebSocket directo desde el espejo en Vercel además de `https://quadratepe.web.app`.

---

## 7. Referencias

1. Vercel Inc. (2026). *Vercel Documentation: Project Configuration (`vercel.json`) and Environment Variables*. https://vercel.com/docs
2. GitHub Inc. (2026). *GitHub Actions Documentation: Building and testing Node.js*. https://docs.github.com/en/actions
3. Meta Platforms Inc. (2026). *React Documentation*. https://react.dev/
4. Next.js Core Team. (2026). *Next.js Documentation: Deploying and Configuring Environment Variables*. https://nextjs.org/docs
