---
id: TASK-5
title: Decidir el ancho de la navegación anterior/siguiente del blog
status: Done
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-12-09T20:46:32Z'
labels:
  - diseno
  - blog
dependencies: []
priority: low
type: enhancement
ordinal: 9000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
El resumen, las referencias, About the authors y Share this article ya miden lo mismo que el texto (629 px), pero el pager con las entradas anterior y siguiente sigue ocupando la columna completa (772 px).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se decide si el pager se alinea con el texto (629 px) o se deja como está
- [x] #2 Si se cambia, se comprueba en blog y galería
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: el pager del blog ya medía lo mismo que el texto desde TASK-21 (629 px a 1280 px de ancho, medido en el navegador). El de la galería seguía en 772 px: se añade .entry.surface .pager { max-width: var(--measure); padding 0 }. Medido: abstract, share y pager = 629 px en escritorio; en móvil alineados (343 px) y sin desbordamiento.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Decisión: el pager se alinea con el texto, en blog y galería. El del blog ya lo estaba; se corrige el de la galería con una regla CSS y se actualiza CLAUDE.md. Verificado midiendo anchos en el navegador (escritorio y móvil) y compilación sin avisos.
<!-- SECTION:FINAL_SUMMARY:END -->
