**PROYECTO INTEGRADOR** 

# ENTREGA FINAL 

## **Plataforma Web de Experiencias Interactivas** 

#### **_Desarrollo Web Full Stack Frontend y Laboratorio de Experiencias Web Inmersivas | Ciclo 2026-2_** 

|**Dato**|**Información**|
|---|---|
|**Equipo N.º**<br>___|_____________________________|
|**Integrantes**<br>___|_____________________________|
|**Repositorio GitHub**<br>___|_____________________________|



### **1. Propósito** 

La entrega final demuestra que el equipo puede construir, integrar, mejorar y publicar una aplicación web frontend moderna, aplicando arquitectura, experiencia de usuario, gestión de datos, interacción, rendimiento, calidad y despliegue. El producto consolida la evolución realizada durante el semestre; no se debe iniciar una aplicación distinta. 

Se evaluará el producto ejecutable, la calidad de implementación, las evidencias de mejora y la capacidad del equipo para explicar y sustentar decisiones técnicas. 

### **2. Descripción del producto** 

La Plataforma Web de Experiencias Interactivas permite descubrir, explorar y gestionar experiencias, eventos, lugares, actividades u ofertas. El equipo definirá público objetivo, necesidad concreta y propuesta de valor, con contenido e identidad visual propios. 

- Página principal que comunica la propuesta de valor. 

- Catálogo con información relevante y presentación consistente. 

- Vista de detalle de cada experiencia. 

- Búsqueda, filtros, categorías u ordenamiento para localizar contenido. 

- Acciones del usuario (favoritos, selección, reserva simulada, guardar elementos u otra acción pertinente). 

- Interfaz responsive, accesible y consistente. 

- Estados de carga, vacío, error, éxito y feedback. 

- Una funcionalidad diferenciadora que aporte valor al público objetivo. 

### **3. Requerimientos funcionales** 

|**ID**|**Requerimiento**|**Descripción**|
|---|---|---|
|**RF-01**|**Navegación**|**Navegación clara entre secciones;**<br>**rutas funcionales al acceder**<br>**directamente y recargar.**|
|**RF-02**|**Catálogo**|**Lista de experiencias diferenciadas**<br>**con información suficiente.**|
|**RF-03**|**Búsqueda y filtros**|**Permitir localizar/refinar resultados**<br>**por búsqueda, filtros, categorías u**|



Proyecto Integrador – Entrega Final | Ciclo 2026-2 

|||**orden.**|
|---|---|---|
|**RF-04**|**Detalle**|**Consultar información ampliada de**<br>**una experiencia en vista o ruta de**<br>**detalle.**|
|**RF-05**|**Interacción**|**Al menos una acción debe modificar**<br>**el estado y reflejarse en la UI.**|
|**RF-06**|**Datos**|**Consumir una API o fuente de datos;**<br>**manejar errores y, si procede, fallback**<br>**identificado.**|
|**RF-07**|**Estado compartido**|**Compartir estado global requerido de**<br>**forma consistente, sin duplicaciones**<br>**desincronizadas.**|
|**RF-08**|**Tiempo real**|**Si se implementan**<br>**notificaciones/eventos en tiempo**<br>**real, demostrar evento recibido y UI**<br>**actualizada; documentar servicio y**<br>**condiciones.**|
|**RF-09**|**Persistencia**|**Persistir preferencias/acciones que el**<br>**equipo haya definido y documentar**<br>**alcance y mecanismo.**|
|**RF-10**|**Feedback**|**Informar carga, error, resultados**<br>**vacíos, éxito y confirmaciones de**<br>**acciones.**|



### **4. Interfaz y experiencia de usuario** 

- Adaptación a móvil, tablet y escritorio; evitar desbordamientos y contenido ilegible. 

- Jerarquía visual, tipografía, colores, espaciado y componentes consistentes. 

- HTML semántico, etiquetas descriptivas, contraste suficiente, foco visible y uso por teclado. 

- Animaciones e interacciones deben mejorar la experiencia y no bloquear el uso; considerar movimiento reducido. 

- Optimizar imágenes y recursos, evitando archivos innecesariamente pesados. 

- Documentar al menos una decisión de UX basada en evaluación, observación o pruebas. 

### **5. Arquitectura y calidad frontend** 

- Usar la tecnología frontend trabajada y una estructura organizada por páginas, componentes, funcionalidades o responsabilidades. 

- Aplicar TypeScript en componentes, props, modelos de datos y estados; evitar any indiscriminado. 

- Construir componentes reutilizables y separar razonablemente presentación, lógica y acceso a datos. 

- Mantener rutas y layouts operativos; comprobar acceso directo y recarga. 

- Gestionar datos remotos con loading/error/éxito; aplicar caching, actualización o paginación cuando corresponda. 

- Gestionar estado compartido con la solución del proyecto y justificar qué estado es local y cuál global. 

- Validar entradas de formularios/controles relevantes y mostrar errores comprensibles. 

- No dejar errores críticos en consola ni fallos que afecten el funcionamiento. 

### **6. Rendimiento y optimización verificable** 

- Obtener medición de referencia y medición posterior con Lighthouse en condiciones comparables. 

- Aplicar y justificar al menos dos optimizaciones (lazy loading, code splitting, optimización de imágenes, reducción de recursos, mejora de renderizado o carga diferida de componentes). 

Proyecto Integrador – Entrega Final | Ciclo 2026-2 

- Reportar métricas Lighthouse y Core Web Vitals (LCP, INP y CLS, según disponibilidad). 

- Adjuntar reportes/capturas antes y después; no basta afirmar que la aplicación es más rápida. 

- Explicar cada cambio, impacto observado, trade-off o limitación. 

### **7. Despliegue y automatización** 

- Aplicación desplegada en hosting público (por ejemplo Vercel u otra plataforma compatible). 

- URL accesible para navegar y probar los flujos principales. 

- Variables de entorno configuradas en hosting; archivo .env.example con nombres y valores ficticios. 

- Workflow GitHub Actions ejecutado ante push y/o pull request, con instalación y comprobaciones (lint, pruebas disponibles y build). 

- Evidencia de ejecución exitosa del workflow; si hubo fallos, documentar corrección y ejecución final satisfactoria. 

- Commits identificables y repositorio actualizado; usar ramas/PR cuando aplique. 

- Verificar en producción API y conexiones en tiempo real, si existen. 

### **8. Seguridad y configuración** 

- No publicar tokens, claves privadas, contraseñas ni credenciales en código, repo, capturas, informe o video. 

- Excluir archivos sensibles del repositorio mediante .gitignore. 

- Variables públicas del frontend solo deben contener valores aptos para exposición; secretos deben permanecer en entorno seguro. 

- HTTPS y permisos mínimos. 

- No publicar información personal real ni datos sensibles. 

- Si un secreto se expone, revocarlo/rotarlo; borrar del commit no basta. 

### **9. Entregables y evidencias** 

|**Entregable**|**Contenido mínimo**|
|---|---|
|**D1. Aplicación**|**URL pública y URL preview si existe.**|
|**D2. Repositorio**|**URL GitHub, código actualizado, commits relevantes y**<br>**estructura organizada.**|
|**D3. Informe técnico PDF**|**Problema, público, propuesta de valor, alcance,**<br>**arquitectura, funcionalidades, decisiones y limitaciones.**|
|**D4. Optimización**|**Reportes/capturas Lighthouse antes/después, métricas y**<br>**análisis de mejoras.**|
|**D5. CI/CD**|**Captura/enlace a GitHub Actions con workflow y resultado**<br>**exitoso.**|
|**D6. README**|**Descripción, requisitos, instalación, ejecución, scripts,**<br>**variables (sin secretos), URL y guía de uso.**|
|**D7. Video**|**Demostración, arquitectura, mejoras, despliegue/pipeline**<br>**y participación de todos.**|



### **10. Estructura sugerida del informe** 

**1. Portada: cursos, proyecto, equipo e integrantes.** 

**2. Resumen ejecutivo, problema y público objetivo.** 

**3. Propuesta de valor, objetivos y alcance.** 

**4. Arquitectura, tecnologías, rutas, componentes, estado, datos y servicios.** 

Proyecto Integrador – Entrega Final | Ciclo 2026-2 

**5. Funcionalidades implementadas con capturas y escenarios.** 

**6. UX, responsive y accesibilidad.** 

**7. Rendimiento: método, métricas antes/después, optimizaciones, análisis y limitaciones.** 

**8. Despliegue, variables de entorno y flujo CI/CD.** 

**9. Pruebas, resultados, incidencias y resolución.** 

**10. Conclusiones, trabajo futuro y responsabilidades del equipo.** 

**11. Enlaces al repositorio, aplicación, workflow y video.** 

### **11. Video de sustentación** 

**Duración sugerida: 8–12 minutos. Todos los integrantes deben participar y demostrar conocimiento de la solución.** 

- **Presentar problema, público objetivo y propuesta de valor.** 

- **Demostrar navegación y funcionalidades principales en la versión publicada.** 

- **Mostrar interacción, gestión de datos y estado; tiempo real si está implementado.** 

- **Explicar brevemente arquitectura y decisiones técnicas.** 

- **Comparar rendimiento y explicar optimizaciones.** 

- **Mostrar despliegue y workflow sin revelar secretos.** 

- **Concluir con logros, limitaciones y mejoras futuras.** 

### **12. Criterios de evaluación (20 puntos)** 

|**Criterio**|**Pts.**|**Descripción**|
|---|---|---|
|**1. Funcionalidad, alcance e integración**|**5**|**Flujos completos y operativos;**<br>**datos/interacciones integrados;**<br>**estados y experiencia coherentes.**|
|**2. Arquitectura y calidad frontend**|**4**|**Estructura, TypeScript, componentes,**<br>**rutas, estado y datos apropiados;**<br>**mantenibilidad.**|
|||**Diseño consistente y adaptable,**|
|**3. UX, responsive y accesibilidad**|**3**|**navegación, accesibilidad básica y**<br>**feedback.**|
|**4. Rendimiento y optimización**|**3**|**Medición comparable, dos mejoras**<br>**justificadas, evidencias y análisis.**|
|**5. Despliegue, seguridad y CI/CD**|**3**|**URL funcional, configuración segura,**<br>**workflow verificable y ejecución**<br>**exitosa.**|
|||**Documentación y evidencias claras,**|
|**6. Informe, evidencias y sustentación**|**2**|**video organizado y dominio del**<br>**equipo.**|
|**TOTAL**|**20**||



### **13.Condiciones de entrega** 

- Debe ser la versión consolidada del proyecto desarrollado, no una app independiente. 

- Enlaces accesibles y coherentes con la versión descrita. 

- Debe poder clonarse y ejecutarse siguiendo README sin depender de archivos locales omitidos. 

- Las evidencias deben ser auténticas y verificables; capturas no reemplazan la demostración. 

- Todos deben conocer código y decisiones; puede haber preguntas individuales. 

- No incluir secretos o credenciales en repositorio, informe ni video. 

Proyecto Integrador – Entrega Final | Ciclo 2026-2 

