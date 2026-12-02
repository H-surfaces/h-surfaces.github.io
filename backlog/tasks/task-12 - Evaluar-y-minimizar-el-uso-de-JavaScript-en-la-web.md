---
id: TASK-12
title: Evaluar y minimizar el uso de JavaScript en la web
status: Done
assignee:
  - '@claude'
created_date: '2026-12-02T21:29:20Z'
updated_date: '2026-12-02T22:02:33Z'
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
- [x] #1 Se documenta la evaluación de cada uso de JavaScript (para qué sirve, qué pasa sin JS, alternativa en CSS y su soporte) y el usuario decide qué se elimina y qué se mantiene
- [x] #2 Los usos acordados se sustituyen por HTML y CSS, o se eliminan, sin perder funcionalidad ni navegación
- [x] #3 Con JavaScript desactivado todas las páginas se pueden navegar y leer, en escritorio y en móvil, incluido el menú principal
- [x] #4 Se comprueba en Chrome y en Safari, y en modo claro y oscuro, y el sitio compila sin avisos
- [x] #5 README y CLAUDE.md documentan la política de uso de JavaScript y dónde se mantiene
- [x] #6 Los controles que se mantienen con JavaScript (filtros, botones de copiar y visor) dejan de funcionar si el script falla, pero ningún contenido queda oculto (decisión del usuario: no aumentar la complejidad)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Eliminar los puntos 1, 2, 3, 7 y 8 de la evaluación: menú móvil con CSS, --hdr fijo y sin resaltado de sección, tooltips sin script y shortcode cloakemail.
2. Verificar sin scripts: menú en móvil, submenú fijo, tooltips dentro de la ventana.
3. Pendiente de decisión del usuario: filtros (puntos 4 y 5) y botones de copiar (punto 6); después, documentación final.
<!-- SECTION:PLAN:END -->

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

2026-12-02: implementados los puntos 1, 2, 3, 7 y 8 pedidos por el usuario. (1) Menú móvil: checkbox focusable solo en pantallas pequeñas + label + CSS (:checked ~ .site-nav); sin script; comprobado que abre y cierra. (2) El script de --hdr se elimina: el header mide 73px en todos los anchos (comprobado en 1300, 900, 700 y 375) y el CSS ya fija --hdr:73px; el submenú sigue pegado bajo el header (top 73). (3) Se elimina el resaltado de la sección en curso del submenú y su regla CSS. (7) Se eliminan los scripts de posicionado de los tooltips; hubo que quitar position:relative de .ai-badge y .lic-badge para anclarlos a .post-meta, con ancho máximo acotado: comprobado a 375px que ambos quedan dentro de la ventana. (8) Se elimina el shortcode cloakemail (sin uso). Resultado: la portada ya no carga ningún script. Quedan los puntos 4, 5, 6 (pendientes de decisión) y 9 (se mantiene el visor). Nota: sin JS el header solo puede desajustarse si el usuario amplía mucho el tamaño de la letra (el valor 73px es fijo).

2026-12-02: decisiones del usuario sobre los puntos pendientes: se mantienen con JavaScript los filtros de /activities/ (tipo) y del blog (categoría y año) (puntos 4 y 5), los botones de copiar cita, BibTeX y enlace (punto 6) y el visor 3D (punto 9), para no aumentar la complejidad; si el JS falla, esos controles simplemente dejan de funcionar. Comprobado en el HTML compilado que sin JS ningún contenido queda oculto por defecto (solo elementos auxiliares como el mensaje de lista vacía y la barra del visor, que el script activa) y que el visor tiene <noscript> con las descargas. Documentada la política en README y CLAUDE.md. Pendiente: la comprobación en Safari del menú móvil y de los tooltips (solo se ha probado en Chrome).

2026-12-02: comprobación en navegadores. Safari (usuario, modo claro): el menú móvil funciona y los tooltips se ven bien. Chrome (modo claro y oscuro): menú, tooltips y submenú correctos; en modo oscuro el tooltip de IA queda dentro de la ventana a 375px con los colores del tema. Pendiente solo Safari en modo oscuro (el CSS usa las mismas variables de color que en Chrome); el usuario no sabía cómo forzar el modo oscuro en Safari.

2026-12-02: el usuario confirma que en Safari, también en modo oscuro, el menú móvil y los tooltips funcionan correctamente.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Evaluados los nueve usos de JavaScript del sitio y eliminados los acordados: menú móvil (ahora checkbox + CSS; sin JS era inaccesible en móvil), script de la altura del header (--hdr fijo en CSS, el header mide 73px en todos los anchos), resaltado de sección del submenú, scripts de posicionado de tooltips de IA y licencia (anclados al bloque de metadatos con ancho acotado) y el shortcode cloakemail sin uso. La portada ya no carga ningún script. Por decisión del usuario se mantienen con JavaScript los filtros de actividades (tipo) y del blog y la galería (categoría y año), los botones de copiar y el visor 3D; si el JS falla esos controles dejan de funcionar pero ningún contenido queda oculto. Política documentada en README y CLAUDE.md. Verificado: compila sin avisos; menú, submenú y tooltips en Chrome (claro y oscuro) y en Safari (claro y oscuro, confirmado por el usuario). Riesgo menor: el valor fijo de 73px del header puede desajustar el submenú si se amplía mucho el tamaño de letra.
<!-- SECTION:FINAL_SUMMARY:END -->
