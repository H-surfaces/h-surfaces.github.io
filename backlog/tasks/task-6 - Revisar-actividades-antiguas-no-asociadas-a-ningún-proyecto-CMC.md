---
id: TASK-6
title: Revisar actividades antiguas no asociadas a ningún proyecto CMC
status: Done
assignee:
  - '@claude'
created_date: '2026-11-29T18:01:53Z'
updated_date: '2026-12-01T15:36:59Z'
labels:
  - contenido
  - actividades
dependencies: []
priority: low
type: chore
ordinal: 10000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Algunas actividades de content/activities no aparecen en la página de ningún proyecto porque no declaran projects o porque el código que declaran no corresponde a ninguna página de content/projects. Al 2026-11-29 son: 2015-Granada, 2021-Granada-curso-LaTeX, 2025-Microcredencial-LaTeX y 2025-Granada-Seminario (sin projects), y 2019-Sevilla (projects = MTM2017-89677-P, un proyecto sin página en el sitio). Los proyectos con acrónimo CMC son PID2019-111531GA-I00, PID2022-142559NB-I00 y PID2025-174972NB-I00.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Cada actividad de la lista está asociada al proyecto que le corresponde (campo projects), o se decide dejarla sin proyecto a propósito
- [x] #2 Se decide si MTM2017-89677-P necesita su propia página de proyecto o se retira de 2019-Sevilla
- [x] #3 Las páginas de los proyectos listan las actividades asociadas tras el cambio
- [x] #4 Se comprueba si hay más actividades antiguas sin proyecto que no estén en la lista
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Eliminar las actividades anteriores al 1 de junio de 2020 (inicio del PID2019): 2015-talk-torralbo-granada y 2019-course-torralbo-seville, tras comprobar que nada las enlaza.
2. Comprobar que cada actividad posterior tiene en projects alguno de PID2019-111531GA-I00, PID2022-142559NB-I00 o PID2025-174972NB-I00 (da igual que cite además otros proyectos).
3. Informar de las que no cumplan; no corregirlas sin que se decida cómo.
4. Compilar y comprobar que las páginas de proyecto listan sus actividades.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-01: eliminadas las dos actividades anteriores al 1 de junio de 2020 (2015-talk-torralbo-granada y 2019-course-torralbo-seville; ninguna otra página las enlazaba y no había ficheros adjuntos huérfanos). Revisadas las 52 actividades restantes: 49 declaran alguno de PID2019-111531GA-I00 (19), PID2022-142559NB-I00 (29) o PID2025-174972NB-I00 (1; algunas declaran además otros proyectos, que no importa). Sin ninguno de los tres, y con projects vacío: 2021-course-torralbo-granada (2021-02-26), 2025-course-torralbo-granada (2025-10-03) y 2025-outreach-torralbo-granada-seminario (2025-10-17). Pendiente decidir a qué proyecto se asocian.

2026-12-01: eliminada también 2021-course-torralbo-granada (26/02/2021, sin proyecto), a petición del usuario. Quedan sin ninguno de PID2019/PID2022/PID2025: 2025-course-torralbo-granada (2025-10-03) y 2025-outreach-torralbo-granada-seminario (2025-10-17).

2026-12-01: eliminadas también 2025-course-torralbo-granada y 2025-outreach-torralbo-granada-seminario, a petición del usuario. Las 50 actividades restantes declaran todas alguno de PID2019-111531GA-I00, PID2022-142559NB-I00 o PID2025-174972NB-I00.

Corrección: la nota anterior dice 50 actividades restantes; son 49, y todas declaran alguno de PID2019-111531GA-I00, PID2022-142559NB-I00 o PID2025-174972NB-I00.

Criterio 2: la actividad 2019-Sevilla (la única de la lista con MTM2017-89677-P) se eliminó por ser anterior al 1 de junio de 2020. MTM2017-89677-P solo se menciona ya en 2020-course-manzano-jaen, junto con PID2019-111531GA-I00; no se crea página para ese proyecto.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Eliminadas las cinco actividades que no pertenecían a ningún proyecto CMC: las dos anteriores al 1 de junio de 2020 (2015-talk-torralbo-granada y 2019-course-torralbo-seville, por ser anteriores al inicio del PID2019) y 2021-course-torralbo-granada, 2025-course-torralbo-granada y 2025-outreach-torralbo-granada-seminario (por decisión del usuario). Verificado: las 49 actividades restantes declaran alguno de PID2019-111531GA-I00 (19), PID2022-142559NB-I00 (29) o PID2025-174972NB-I00 (1); las páginas de esos tres proyectos listan exactamente esas actividades; el sitio compila sin avisos (85 páginas). Riesgos: ninguno conocido; los ficheros están en el historial de Git.
<!-- SECTION:FINAL_SUMMARY:END -->
