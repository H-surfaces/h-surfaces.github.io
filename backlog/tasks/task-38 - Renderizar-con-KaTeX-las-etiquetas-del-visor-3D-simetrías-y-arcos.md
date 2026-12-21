---
id: TASK-38
title: Renderizar con KaTeX las etiquetas del visor 3D (simetrías y arcos)
status: To Do
assignee: []
created_date: '2026-12-21T18:21:24Z'
labels:
  - gallery
dependencies: []
ordinal: 42000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las etiquetas de simetrías (`label` de cada `[[symmetry.generator]]`) y de arcos (`label` de `[[conjugate.arc]]`) se muestran en el panel «Options» y en la leyenda del visor como texto plano (`textContent`), porque el visor corre en el navegador y no tiene KaTeX. Una fórmula como `$\mathbb{H}^2\times\mathbb{R}$` saldría con los dólares. Hoy no hay etiquetas con fórmulas y el ejemplo usa Unicode, así que solo hace falta si aparece una entrada real que lo necesite.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 El shortcode obj.html renderiza con md.html las etiquetas de generadores y de arcos y las pasa al visor como HTML (campo aparte, p. ej. labelHtml; el texto plano sigue como respaldo)
- [ ] #2 viewer.src.js usa ese HTML (innerHTML, con comentario de por qué es seguro: lo genera Hugo desde el frontmatter) en las casillas de Symmetries y en la leyenda de arcos; check() admite HTML
- [ ] #3 Escapado correcto del HTML dentro del atributo data-* (jsonify) probado con una fórmula con llaves y comillas
- [ ] #4 Las fórmulas no se desbordan en el panel de 15 rem ni en la leyenda; claro/oscuro, escritorio/móvil, Safari y Chrome
- [ ] #5 Entradas con simetrías existentes (catenoid-wedge, schwarz-p-s2xr) y modo conjugado sin regresión; README.md y CLAUDE.md actualizados (quitar la nota de texto plano)
<!-- AC:END -->
