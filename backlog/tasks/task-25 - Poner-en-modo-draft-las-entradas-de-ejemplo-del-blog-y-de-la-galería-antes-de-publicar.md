---
id: TASK-25
title: >-
  Poner en modo draft las entradas de ejemplo del blog y de la galería antes de
  publicar
status: Done
assignee: []
created_date: '2026-12-09T12:41:27Z'
updated_date: '2026-12-09T12:43:51Z'
labels:
  - config
dependencies: []
priority: medium
ordinal: 29000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Todas las entradas actuales del blog (content/blog: genus-one-surfaces-hyperbolic-plane-times-line, geometry-of-a-soap-bubble, prescribed-curvature-rotational-surfaces) y de la galería (content/gallery: catenoid, catenoid-wedge, schwarz-p-s2xr, self-shrinker-genus-1, self-shrinker-genus-4) son de ejemplo, con autores, bios, fechas y repositorios de código inventados. Para que no aparezcan en la web publicada se quiere marcarlas con draft = true en su frontmatter: Hugo no las compila (ni las lista, ni las incluye en el RSS, el sitemap o las búsquedas) salvo con hugo server -D o hugo --buildDrafts, así que se siguen viendo en la vista previa local si se quiere. Hay que revisar los efectos colaterales: las páginas /blog/ y /gallery/ quedarán vacías (decidir si basta con un mensaje de «no hay entradas todavía» y si el menú Blog y Gallery se oculta mientras no haya contenido), el feed /blog/index.xml, los enlaces «Blog post»/«Surface» de las publicaciones (fn/pub-posts.html) y las referencias cruzadas entre entradas, la portada y las referencias a la galería desde otras páginas. Relacionada con TASK-1.3 (entradas de galería reales o eliminar las de ejemplo) y con TASK-1 (datos de ejemplo por sustituir). Cuando haya entradas reales, quitar el draft de esas.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Las 3 entradas del blog y las 5 de la galería tienen draft = true en su frontmatter
- [x] #2 Una compilación de producción (hugo --gc --minify) no genera ninguna página de blog ni de galería, ni las incluye en RSS, sitemap ni enlaces de publicaciones
- [x] #3 Las páginas /blog/ y /gallery/ no quedan rotas ni con enlaces muertos: se decide y se implementa qué se muestra mientras no haya entradas (mensaje vacío o ocultar el menú)
- [x] #4 La vista previa local sigue pudiendo mostrar los borradores (hugo server -D) y el README lo explica
- [x] #5 No quedan enlaces rotos desde el resto del sitio (publicaciones, portada, actividades) hacia entradas en draft
- [x] #6 CLAUDE.md anota la decisión y qué entradas son de ejemplo; se enlaza con TASK-1.3 y TASK-1
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: draft = true en las 8 entradas y en blog/_index.md y gallery/_index.md; menú de cabecera y pie omiten entradas sin URL; config/production/hugo.toml excluye de static/ solo img/people/bak/** (decisión posterior del usuario: los .obj de static/gallery sí se publican); --buildDrafts en .claude/launch.json; README y CLAUDE.md actualizados. Comprobado: la compilación de producción tiene 74 páginas (85 con -D), sin /blog ni /gallery, sin RSS del blog en el HTML, sitemap sin blog ni galería, sin enlaces a borradores. Al publicar entradas reales: quitar draft de ellas y del _index.md de la sección, y revisar de nuevo.
<!-- SECTION:NOTES:END -->
