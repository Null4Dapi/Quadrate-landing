# Ficha Individual de Exposición — Diego (1:35 – 3:15)
### *Arquitectura Consolidada, Gestión de Datos, Estado Compartido y Tiempo Real*

**Tiempo asignado:** 1 minuto con 40 segundos (Máximo 1:50 min)  
**Objetivo principal:** Demostrar en `/demo` la búsqueda, filtros y simulador, y explicar en código cómo se separan Server State (TanStack Query), Client State (Zustand + persistencia selectiva), WebSocket y Next.js 15 TypeScript.

---

## 1. Recurso y Código a Proyectar en Pantalla

1. Navegador en `/demo` (filtrar un distrito, abrir una cochera en el Simulador de Reserva).
2. VS Code en `docs/university/presentaciones/semana-13/02-diego-codigo.ts` (resumen de `src/store/appStore.js`, `src/js/react/catalogo-remoto.jsx` y `app/components/TarjetaCochera.tsx`).

---

## 2. Puntos Clave a Señalar con el Mouse (Checklist)

1. **En `/demo`:** Mostrar barra de búsqueda, chips por distrito y apertura del panel *Simulador de Reserva* (ETA 5/10/15 min).
2. **En `02-diego-codigo.ts` (`DatosCochera`):** Señalar tipos `readonly` y unión literal en TypeScript (`"disponible" | "fluido" | "demanda" | "critico"`).
3. **En `CONFIG_ESTADO_GLOBAL`:** Explicar por qué el catálogo usa TanStack Query (`serverState`) y el tema usa Zustand con `partialize` (`persistencia`).

---

## 3. Discurso Palabra por Palabra

> "Gracias Luciana. A lo largo del semestre evolucionamos el producto sin reescribirlo desde cero. En el navegador ven funcionando la experiencia `/demo`: incluye búsqueda por texto con atajo `/`, filtro por distrito, paginación y un **Simulador de Reserva por ETA** que calcula tarifas fraccionadas y emite un código QR/PIN con cuenta regresiva.
>
> Como ven en `02-diego-codigo.ts`, nuestra arquitectura separa estrictamente tres responsabilidades:
> 1. **Server State con TanStack Query (`useCocherasQuery`):** Maneja la consulta del catálogo, caché (`staleTime`), skeletons de carga, errores recuperables y estado vacío.
> 2. **Client State con Zustand (`useAppStore`):** Gestiona el tema claro/oscuro y las notificaciones ambientales. Usamos `partialize` para persistir exclusivamente `theme` en `localStorage`, evitando almacenar notificaciones volátiles, y lo sincronizamos entre pestañas mediante `BroadcastChannel`.
> 3. **Tiempo real y Next.js 15:** En `quadratepe.web.app`, el shim de WebSocket (`shim-ws.js`) conecta la telemetría con nuestro backend FastAPI en Cloud Run, pausando el socket si la pestaña pasa a segundo plano. Paralelamente, en la carpeta `app/` mantenemos la arquitectura Next.js 15 App Router con TypeScript estricto, Server Components (`layout.tsx`, `page.tsx`, `about/page.tsx`) y `'use client'` confinado únicamente a `BotonFavorito.tsx`.
>
> Paso el turno a Vílchez para explicar cómo protegemos las variables de entorno y la seguridad."

---

## 4. Preguntas Trampa del Docente y Respuestas Blindadas

**P: ¿Por qué no guardaron el catálogo de cocheras dentro de Zustand o `localStorage`?**  
*R:* "Porque el aforo y las tarifas son datos remotos dinámicos (*Server State*) que requieren revalidación, skeletons de carga, manejo de error y caché temporal (`staleTime`). TanStack Query resuelve ese ciclo de vida; Zustand queda reservado para estado global puramente de interfaz del cliente (`theme` y notificaciones temporales), persistiendo solo `theme` con `partialize`."

**P: ¿Qué pasa con el WebSocket en Vercel frente a Firebase Hosting?**  
*R:* "El cliente WebSocket intenta conectarse y maneja reconexión/desconexión sin bloquear la UI ni el catálogo. Como nuestro backend en Cloud Run restringe orígenes por `ALLOWED_ORIGINS`, el socket en vivo opera nativamente en `https://quadratepe.web.app` y documentamos como mejora inmediata agregar `https://quadrate-landing.vercel.app` a la variable `ALLOWED_ORIGINS` de Cloud Run."
