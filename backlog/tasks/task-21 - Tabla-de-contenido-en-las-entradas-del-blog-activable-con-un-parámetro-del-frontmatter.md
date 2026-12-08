---
id: TASK-21
title: >-
  Tabla de contenido en las entradas del blog, activable con un parámetro del
  frontmatter
status: To Do
assignee: []
created_date: '2026-12-08T10:26:56Z'
updated_date: '2026-12-08T10:28:17Z'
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
- [ ] #1 Se presentan opciones y recomendación (nombre del parámetro, valor por defecto, posición y niveles de encabezado incluidos) y la persona usuaria decide antes de implementar
- [ ] #2 Una entrada con el parámetro activado muestra una tabla de contenido con enlaces a sus encabezados, generada por Hugo sin JavaScript
- [ ] #3 Con el parámetro en false, o sin él si el valor por defecto es ocultar, no se muestra nada ni queda un hueco
- [ ] #4 Una entrada sin encabezados no muestra tabla de contenido aunque el parámetro esté activado
- [ ] #5 Los enlaces funcionan con el submenú fijo (scroll-margin) y la tabla se ve bien en escritorio y móvil, en claro y oscuro, y en Safari y Chrome
- [ ] #6 Los encabezados con fórmulas matemáticas o Markdown en línea se muestran correctamente en la tabla
- [ ] #7 El README.md documenta el parámetro y CLAUDE.md anota la decisión; el archetype del blog lo incluye comentado
- [ ] #8 En escritorio el diseño de la entrada se adapta para que la tabla de contenido ocupe una columna a la derecha del texto (sin desplazar ni estrechar el contenido más de lo necesario), y en pantallas estrechas pasa a ir sobre el texto
<!-- AC:END -->
