---
id: TASK-1.3
title: Entradas de galería reales o eliminar las de ejemplo
status: To Do
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-12-21T19:16:44Z'
labels:
  - contenido
  - galeria
dependencies: []
parent_task_id: TASK-1
type: chore
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las entradas de content/gallery llevan autor y fecha de ejemplo (author@example.org ya se quitó, pero el nombre del autor, la institución y el repositorio de código son de ejemplo); catenoid, catenoid-wedge y schwarz-p-s2xr se crearon para probar el visor y las simetrías.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Cada entrada tiene autor, institución, descripción y referencias reales, o se ha eliminado
- [ ] #2 Los ficheros OBJ que no se usen se han retirado del repositorio
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
TASK-36: las entradas reales deben llevar kind, space (y genus, family, related si procede) del vocabulario de data/surface_classes.toml; category está obsoleto.
<!-- SECTION:NOTES:END -->
