---
id: TASK-1.2
title: Entradas de blog reales o eliminar las de ejemplo
status: In Progress
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-12-09T20:29:12Z'
labels:
  - contenido
  - blog
dependencies: []
parent_task_id: TASK-1
type: chore
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las tres entradas de content/blog son de ejemplo; la de prescribed-curvature-rotational-surfaces tiene un segundo autor inventado (Daniel López-López) y una bio de muestra.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Cada entrada es real, o se ha eliminado
- [x] #2 Los autores, instituciones y bios (en la entrada o en data/members.toml) son reales
- [x] #3 Los ai_usage declarados son veraces
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: borradas genus-one-surfaces-hyperbolic-plane-times-line y geometry-of-a-soap-bubble (siguen en el historial de git). Se conserva prescribed-curvature-rotational-surfaces como entrada de PRUEBA en draft (TOC, notas al margen, varios autores, referencias), por decisión del usuario: autores ficticios (Sample Author...), sin nombres reales, ai_usage nivel 5 declarado como texto generado por IA. Verificado: hugo --buildDrafts compila sin avisos (la entrada sale en /blog/); en producción /blog/ no existe. Criterio #1 sin marcar: la entrada de prueba no es real ni está eliminada; se borrará cuando haya una entrada real.
<!-- SECTION:NOTES:END -->
