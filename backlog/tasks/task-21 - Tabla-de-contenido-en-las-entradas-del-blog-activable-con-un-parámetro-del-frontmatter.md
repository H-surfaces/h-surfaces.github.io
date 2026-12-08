---
id: TASK-21
title: >-
  Tabla de contenido en las entradas del blog, activable con un parámetro del
  frontmatter
status: Done
assignee: []
created_date: '2026-12-08T10:26:56Z'
updated_date: '2026-12-08T20:20:45Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 25000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las entradas largas del blog (varias secciones con encabezados h2/h3) no tienen índice, y el lector no ve de un vistazo su estructura ni puede saltar a una sección. Se quiere una tabla de contenido generada por Hugo a partir de los encabezados del Markdown, que cada entrada pueda mostrar u ocultar con un parámetro del frontmatter. Debe respetar la política del proyecto: sin JavaScript (decisión de TASK-12), sin recursos externos, modo claro y oscuro, móvil y el ancho de texto de las entradas (--measure). Hay que decidir el nombre del parámetro, su valor por defecto cuando no aparece (por ejemplo una opción global en params.blog) y dónde se coloca (antes del texto, tras el resumen o en un lateral), presentando opciones y recomendación antes de implementar.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se presentan opciones y recomendación (nombre del parámetro, valor por defecto, posición y niveles de encabezado incluidos) y la persona usuaria decide antes de implementar
- [x] #2 Una entrada con el parámetro activado muestra una tabla de contenido con enlaces a sus encabezados, generada por Hugo sin JavaScript
- [x] #3 Con el parámetro en false, o sin él si el valor por defecto es ocultar, no se muestra nada ni queda un hueco
- [x] #4 Una entrada sin encabezados no muestra tabla de contenido aunque el parámetro esté activado
- [x] #5 Los enlaces funcionan con el submenú fijo (scroll-margin) y la tabla se ve bien en escritorio y móvil, en claro y oscuro, y en Safari y Chrome
- [x] #6 Los encabezados con fórmulas matemáticas o Markdown en línea se muestran correctamente en la tabla
- [x] #7 El README.md documenta el parámetro y CLAUDE.md anota la decisión; el archetype del blog lo incluye comentado
- [x] #8 En escritorio el diseño de la entrada se adapta para que la tabla de contenido ocupe una columna a la derecha del texto (sin desplazar ni estrechar el contenido más de lo necesario), y en pantallas estrechas pasa a ir sobre el texto
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Presentar opciones y recomendación (hecho, pendiente de decisión). 2. Si se aprueba: parámetro toc en frontmatter con valor por defecto en params.blog.toc; partial blog/toc a partir de los encabezados; layout de escritorio con columna a la derecha y TOC sobre el texto en pantallas estrechas; verificación (claro/oscuro, móvil, Safari/Chrome, fórmulas en encabezados); README, CLAUDE y archetype.

Decisiones aceptadas: toc (frontmatter) con valor por defecto params.blog.toc=false; columna que cuelga a la derecha del contenedor (sticky, sin mover el texto) con CSS y sin JS; bloque sobre el texto tras el resumen en pantallas estrechas; niveles h2-h3; sin resaltado de la sección activa.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Datos: 3 entradas con 4-8 encabezados h2 (260-500 palabras); --narrow 820px, --measure 39.3rem; Goldmark ya da ids a los encabezados; markup.tableOfContents por defecto niveles 2-3. Conflicto a coordinar con TASK-22 (notas al margen): ambas quieren la columna derecha.

Implementado: partial blog-toc.html + fn/toc-items.html (desde .Fragments.Headings, fórmulas renderizadas), CSS al final de main.css, params.blog.toc/tocStartLevel/tocEndLevel, archetype, README y CLAUDE. Entrada de ejemplo prescribed-curvature-rotational-surfaces con toc = true. Verificado en el navegador integrado (Chrome): 1280 px (columna sticky a la derecha, texto sin moverse), 1090 px (límite), 375 px en oscuro (bloque sobre el texto), enlace con submenú fijo, fórmulas/cursiva/código en la tabla, sin tabla sin encabezados o con toc=false. Pendiente: Safari (criterio 5).

Añadido por petición: enlace final a «References» (#references) en la tabla si la entrada tiene publications; solo aparece con la tabla activa y con encabezados. Verificado en el HTML generado (enlace y destino existen en la entrada de ejemplo; sin tabla en las que no la activan).

Corregido: el enlace a la entrada anterior/siguiente (.pager) estaba dentro de .post-body y bajo la tabla que cuelga a la derecha; ahora mide lo mismo que el texto (--measure) y queda alineado con él. Verificado a 1280 px (pager 247–875 = prosa 247–875, tabla en 915–1131 sin solape) y a 375 px (sin desbordamiento).

Ajuste: la tabla pasa a la columna derecha desde 980 px (antes 1080): columna de 12rem a 2rem del texto. Verificado: a 980 px el texto mide 629 px (igual que antes), tabla en 757–949 y sin desbordamiento; a 979 px va sobre el texto. Más estrecho no cabe sin mover el texto (está centrado en 820 px).

Safari comprobado por la persona usuaria.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Tabla de contenido en las entradas del blog: parámetro toc en el frontmatter (valor por defecto params.blog.toc = false), niveles configurables (2-3), generada por Hugo sin JavaScript a partir de .Fragments.Headings (fórmulas, cursiva y código renderizados) y con enlace final a «References» si la entrada tiene referencias. En escritorio (desde 980 px) cuelga a la derecha del texto, sticky, sin mover ni estrechar el texto; en pantallas estrechas va sobre el texto. El enlace a la entrada anterior/siguiente se alinea con el texto. Verificado en Chrome (1280, 980, 375 px, claro y oscuro) y Safari; compilación sin avisos; README.md, CLAUDE.md y archetype actualizados. Entrada de ejemplo con toc = true. Sin resaltado de la sección activa (requeriría JavaScript). Convive con TASK-22 (notas al margen): decidir allí el reparto de la columna derecha.
<!-- SECTION:FINAL_SUMMARY:END -->
