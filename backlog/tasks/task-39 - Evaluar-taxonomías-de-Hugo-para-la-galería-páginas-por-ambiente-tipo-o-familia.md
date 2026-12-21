---
id: TASK-39
title: >-
  Evaluar taxonomías de Hugo para la galería (páginas por ambiente, tipo o
  familia)
status: To Do
assignee: []
created_date: '2026-12-21T19:15:05Z'
labels:
  - galería
  - diseño
dependencies: []
priority: low
ordinal: 43000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-36 clasifica las superficies con campos del frontmatter (space, kind, genus, family) y un vocabulario en data/surface_classes.toml, filtrados con chips. Cuando la galería crezca habrá interés en tener páginas propias dentro de ella (p. ej. todas las superficies en S²×ℝ, o todas las de una familia), con URL, título y descripción propios e indexables, y sin JavaScript. Hugo lo permite con taxonomías (space, kind, family) y páginas de término bajo /gallery/. Hay que decidir si compensa frente a páginas casi vacías mientras haya pocas entradas.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se decide el umbral (número de entradas o necesidad concreta) a partir del cual conviene crear páginas de término
- [ ] #2 Se define la configuración: taxonomías space/kind/family, URLs bajo /gallery/ (permalinks), plantilla de término con tarjetas y descripción editable por término
- [ ] #3 Se reutiliza el vocabulario de data/surface_classes.toml (etiquetas, orden, color) sin duplicarlo y los chips del filtro enlazan a las páginas de término cuando existan
- [ ] #4 Si procede, se implementa, se documenta en README.md y CLAUDE.md y se comprueban sitemap y JSON-LD
<!-- AC:END -->
