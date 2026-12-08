---
id: TASK-22
title: Notas al pie en las entradas del blog, como notas al margen en escritorio
status: Done
assignee: []
created_date: '2026-12-08T10:36:29Z'
updated_date: '2026-12-08T22:17:51Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 26000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las entradas del blog no tienen un tratamiento propio de las notas al pie, y las notas largas al final del texto obligan a ir y volver. Se quiere poder usar en el Markdown las notas al pie estándar (la sintaxis [^1] de Goldmark/Hugo, sin shortcodes propios), de forma que en escritorio se vean como notas al margen en una columna junto al texto y en pantallas estrechas no ocupen espacio hasta que la persona lectora las pida. Hay que respetar la política del proyecto: sin recursos externos, claro y oscuro, y JavaScript mínimo (decisión de TASK-12: no se quiere más complejidad, así que hay que preferir CSS y HTML nativo y presentar opciones antes de recurrir a script). Convive con la tabla de contenido de TASK-21, que también ocupa una columna a la derecha del texto en escritorio: hay que decidir cómo se reparten el espacio o si pueden aparecer a la vez. También hay que decidir qué pasa con las notas que no caben junto a su referencia y qué se ve si falla el script, si lo hubiera.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se presentan opciones y recomendación (cómo obtener las notas al margen desde las notas al pie estándar de Markdown, cómo mostrar y ocultar en pantallas estrechas, y cómo conviven con la tabla de contenido de TASK-21) y la persona usuaria decide antes de implementar
- [x] #2 Las entradas usan notas al pie estándar de Markdown ([^1] y su definición), sin sintaxis ni shortcodes propios, y siguen funcionando si se copian a otro renderizador
- [x] #3 En escritorio cada nota se muestra en una columna junto al texto, alineada con su referencia, sin solaparse con otras notas ni con el contenido
- [x] #4 En pantallas estrechas las notas están ocultas y se pueden mostrar como un cuadro sobre el texto mediante un botón, y volver a ocultar
- [x] #5 La referencia numerada del texto y la nota se enlazan en ambos sentidos y son accesibles con teclado y lector de pantalla
- [x] #6 Sin JavaScript o si este falla, ninguna nota queda inaccesible
- [x] #7 Se ve bien en escritorio y móvil, en claro y oscuro, y en Safari y Chrome, también con fórmulas matemáticas y enlaces dentro de las notas
- [x] #8 Una entrada sin notas no cambia de aspecto ni reserva columna
- [x] #9 El README.md documenta cómo escribir las notas y CLAUDE.md anota la decisión; hay una entrada de ejemplo con notas
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: fn/sidenotes.html (reescritura de las notas estándar), CSS en main.css, blog-toc (post-toc-inline si hay notas), ejemplo en prescribed-curvature-rotational-surfaces. Verificado en Chrome (escritorio 1280 y móvil 375). Pendiente: claro/oscuro y Safari (AC 7).

Verificado también en Safari (claro y oscuro). En estrecho el cuadro se ancla al botón con CSS anchor positioning (fallback: parte inferior de la pantalla).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Notas al margen a partir de notas al pie estándar de Markdown: fn/sidenotes.html reescribe el HTML; escritorio en columna derecha (apiladas), estrecho con popover anclado al botón (CSS anchor positioning), sin JavaScript; tabla de contenido sobre el texto si hay notas. Verificado en Chrome y Safari (claro/oscuro, móvil).
<!-- SECTION:FINAL_SUMMARY:END -->
