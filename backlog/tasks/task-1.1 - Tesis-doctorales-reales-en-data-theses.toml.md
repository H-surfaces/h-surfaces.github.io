---
id: TASK-1.1
title: Tesis doctorales reales en data/theses.toml
status: Done
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-11-29T18:00:51Z'
labels:
  - contenido
dependencies: []
parent_task_id: TASK-1
type: chore
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Los datos actuales de data/theses.toml son de ejemplo (se avisa en la cabecera del fichero).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 data/theses.toml contiene solo tesis reales (dirigidas por miembros del grupo)
- [x] #2 /theses/ se ve bien con los datos reales: defendidas y en curso
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
data/theses.toml (el que venía de OwnCloud) ya contenía las tesis reales, editadas por el usuario; no hacía falta traer cambios de otro equipo. Se ha quitado de la cabecera del fichero la nota SAMPLE DATA y se ha conservado la documentación de los campos. Se corrigieron tres erratas: 'Hermnoso' -> 'Hermoso', 'three-dimensioonal' -> 'three-dimensional' y 'Universida de Jaén' -> 'Universidad de Jaén'. El director 'Ildefonso Castro-Infantes' es correcto aunque no pertenezca al equipo (los directores son texto plano y no se enlazan con data/members.toml). Verificado: el sitio compila sin avisos y /theses/ muestra 1 tesis en curso y 3 defendidas con sus directores y proyectos.
<!-- SECTION:FINAL_SUMMARY:END -->
