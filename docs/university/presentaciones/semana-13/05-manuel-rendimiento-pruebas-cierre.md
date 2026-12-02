# Ficha Individual de Exposición — Manuel (6:25 – 8:00)
### *Rendimiento Verificable, Pruebas, Limitaciones y Cierre del Proyecto Integrador*

**Tiempo asignado:** 1 minuto con 35 segundos (Máximo 1:45 min)  
**Objetivo principal:** Sustentar la comparativa de rendimiento (LCP, CLS, Profiler), reportar los resultados reales de pruebas y compilación del build final, y cerrar con honestidad técnica sobre limitaciones y mejoras futuras.

---

## 1. Código a Proyectar en Pantalla

Abrir en VS Code: `docs/university/presentaciones/semana-13/05-manuel-codigo.ts` (resumen consolidado de `entrega-012-etapa2.md` y verificación final de `EXAMEN-FINAL-QUADRATE-PE.md`).

---

## 2. Puntos Clave a Señalar con el Mouse (Checklist)

1. **`lighthouseNextJsMobile4G`:** Comparar `3.10 s` → `1.56 s` en LCP y `0.18` → `0.00` en CLS.
2. **`profilerBotonFavoritoMs`:** Resaltar `0.8 ms` y `0` re-renderizados padre gracias al confinamiento `'use client'`.
3. **`verificacionFinalRepo`:** Señalar `11/11 aprobadas`, `2 055 444 bytes`, `/` (`554 B`), `/about` (`123 B`), CI verde y Vercel en 12 s.
4. **`limitacionesYTrabajoFuturo`:** Explicar con transparencia los 3 puntos pendientes de evolución.

---

## 3. Discurso Palabra por Palabra

> "Gracias Cueva. Cerramos la sustentación con evidencia cuantitativa de rendimiento, calidad y limitaciones reales del producto.
>
> En la auditoría reproducible de Lighthouse bajo emulación móvil 4G que ejecutamos sobre la arquitectura Next.js 15, detectamos inicialmente un LCP de `3.10 s` y un CLS de `0.18`. Al aplicar dos optimizaciones concretas —reservar dimensiones con `aspect-ratio: 16 / 9`, `width`/`height` explícitos y carga priorizada en el elemento principal, junto con el confinamiento de `'use client'` en `BotonFavorito`— obtuvimos:
> - **LCP móvil:** bajó de `3.10 s` a **`1.56 s`** (reducción del 49.6%).
> - **CLS:** bajó de `0.18` a **`0.00`** absoluto.
> - **Performance Score móvil:** subió de `78` a **`99 / 100`** (y `100` en escritorio), con `0.8 ms` por interacción en React DevTools Profiler y 0 re-renderizados en los padres.
> - En el build final de hoy (`02/12/2026`), `npm test` aprobó **11/11 pruebas**, `dist/` pesó **2.05 MB** y `npx next build` compiló `/` con apenas **554 bytes** propios y `/about` con **123 bytes**.
>
> Finalmente, declaramos con transparencia tres limitaciones actuales y mejoras futuras:
> 1. La disponibilidad y el asistente operan con datos simulados deterministas sin base de datos transaccional.
> 2. Para habilitar el WebSocket directo desde `quadrate-landing.vercel.app` (además de `quadratepe.web.app`), se debe añadir el dominio `.vercel.app` a `ALLOWED_ORIGINS` en Cloud Run.
> 3. A futuro, unificaremos el catálogo de `/demo` dentro de rutas App Router para consolidar un único runtime Next.js SSR.
>
> Con esto concluimos la presentación de **Quadrate pe**. Quedamos atentos a sus preguntas. Muchas gracias."

---

## 4. Preguntas Trampa del Docente y Respuestas Blindadas

**P: ¿Cómo redujeron el CLS exactamente a 0.00?**  
*R:* "Reservando el espacio geométrico antes de que carguen los recursos: declaramos `aspect-ratio: 16 / 9` en CSS, definimos `width` y `height` explícitos en los elementos visuales y usamos tarjetas *skeleton* con la misma altura estructural mientras TanStack Query resuelve los datos."

**P: ¿Qué trade-off implica haber mantenido `dist/` en Vercel separado de `app/`?**  
*R:* "El beneficio inmediato es publicar en producción el 100% de las funcionalidades interactivas probadas (`RF-01`–`RF-10`) bajo guardas estrictas sin reescribir la app bajo presión. El trade-off es mantener dos configuraciones de build en el repositorio hasta completar la migración progresiva de `/demo` hacia Next.js App Router."
