---
id: TASK-12
title: Evaluar y minimizar el uso de JavaScript en la web
status: To Do
assignee: []
created_date: '2026-12-02T21:29:20Z'
updated_date: '2026-12-02T21:29:34Z'
labels:
  - herramientas
  - rendimiento
  - accesibilidad
dependencies: []
priority: medium
type: enhancement
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Se quiere minimizar la dependencia de JavaScript en toda la web: eliminarlo donde no sea estrictamente necesario (por ejemplo en el visor obj) y siempre que no perjudique la funcionalidad ni la navegación del sitio; en algunos casos la funcionalidad puede recrearse con CSS puro. Primero se hace una evaluación de cada uso (ver las notas de la tarea) para que el usuario decida qué eliminar y qué mantener; después se implementa lo acordado.

Inventario al 2026-12-02: ocho scripts en el tema (menú móvil en header.html, subnav-script.html, filter-script.html, category-filter.html, botones de copiar en share-article.html, posicionado de tooltips en ai-badge.html y license-badge.html, y la carga del visor en el shortcode obj.html), un atributo onclick en el shortcode cloakemail, y el visor three.js (themes/hlab/assets/js/obj-viewer.min.js, 616 KB, que solo se descarga al pulsar el botón). No hay JavaScript externo, de terceros ni de analítica.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se documenta la evaluación de cada uso de JavaScript (para qué sirve, qué pasa sin JS, alternativa en CSS y su soporte) y el usuario decide qué se elimina y qué se mantiene
- [ ] #2 Los usos acordados se sustituyen por HTML y CSS, o se eliminan, sin perder funcionalidad ni navegación
- [ ] #3 Con JavaScript desactivado todas las páginas se pueden navegar y leer, en escritorio y en móvil, incluido el menú principal
- [ ] #4 Lo que se mantenga con JavaScript queda como mejora progresiva: sin él la página sigue siendo útil y no hay controles que no hagan nada
- [ ] #5 Se comprueba en Chrome y en Safari, y en modo claro y oscuro, y el sitio compila sin avisos
- [ ] #6 README y CLAUDE.md documentan la política de uso de JavaScript y dónde se mantiene
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
EVALUACIÓN (2026-12-02), pendiente de decisión del usuario. Recomendación entre paréntesis.
1. Menú móvil (header.html, todas las páginas): sin JS el menú queda oculto en móvil (display:none) y la navegación se rompe. Sustituible por <details> o por un checkbox con label, sin JS. (Sustituir.)
2. Altura del header (subnav-script.html, portada y blog): el script fija --hdr, pero el CSS ya tiene --hdr:73px como valor por defecto. (Eliminar y fijar el valor en CSS, comprobando que la altura es constante.)
3. Resaltado de la sección que se lee (subnav-script.html): IntersectionObserver, solo cosmético. Alternativa CSS: scroll-driven animations, con soporte desigual (Chrome sí, Firefox no según mi información). (Eliminar.)
4. Filtro por tipo en /activities/ (filter-script.html): sin JS los botones no hacen nada y todo se ve. Alternativas: radios con :has() generados al compilar (Chrome 105, Safari 15.4, Firefox 121) o páginas estáticas por tipo. (Decidir.)
5. Filtro por categoría y año en el blog y la galería (category-filter.html): combina dos filtros, oculta grupos vacíos y guarda el estado en la URL. En CSS puro se pierde la lógica de elegir el año más reciente con entradas; como estático, páginas por categoría y por año. (Decidir: mantener como mejora progresiva, páginas estáticas o quitar.)
6. Botones de copiar cita, BibTeX y enlace (share-article.html): API del portapapeles, solo JS. Alternativa CSS: user-select:all, que selecciona todo el bloque con un clic. (Sustituir o ocultarlos sin JS.)
7. Posicionado de los tooltips de IA y licencia (ai-badge.html, license-badge.html): desplaza el tooltip si se sale de la ventana; anclándolos al bloque de metadatos con max-width acotado no puede salirse. (Eliminar.)
8. Shortcode cloakemail (onclick con atob): ofuscación de email contra spam, sin uso en el contenido ni email publicado. (Eliminar si no se va a usar.)
9. Visor obj (obj.html y obj-viewer.min.js, 616 KB): render 3D, cortes, color por curvatura y simetrías requieren WebGL y no tienen equivalente en CSS; ya solo se carga al pulsar el botón y sin JS queda el póster con las descargas. (Mantener; opcionalmente reducir el tamaño del paquete o añadir vistas renderizadas estáticas.)
Resumen: sin el visor quedarían 0 scripts si se aceptan los puntos 1 a 8.
<!-- SECTION:NOTES:END -->
