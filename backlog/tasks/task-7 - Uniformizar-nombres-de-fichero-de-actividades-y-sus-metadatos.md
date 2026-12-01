---
id: TASK-7
title: Uniformizar nombres de fichero de actividades y sus metadatos
status: Done
assignee: []
created_date: '2026-12-01T13:02:57Z'
updated_date: '2026-12-01T13:10:43Z'
labels:
  - contenido
  - actividades
dependencies: []
priority: low
type: chore
ordinal: 11000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Hay 55 ficheros en content/activities con nombres heterogéneos (2015-Granada, 2022-Jaen-qué-son-las-matemáticas, 2025-Jaen-Seminarios-AG-Manzano-CI-externa…, con tildes, mayúsculas y el sufijo -externa). Objetivos: (1) eliminar el campo external, que venía de la web personal para distinguir charlas propias de las del resto del equipo; en esta web de equipo ninguna charla es externa, y 37 ficheros lo tienen a true; el bloque [author] se mantiene para indicar quién da la charla y se muestra cuando difiere de params.defaultAuthor. (2) Renombrar los ficheros con una nomenclatura única. Propuesta: año-tipo-autor-lugar.md, todo en minúsculas, ASCII sin tildes y con guiones; año = año de date; tipo = talk, course, conference, workshop, seminar, outreach, organization o attendance (el valor de activityType o event.type normalizado); autor = apellido de quien da la actividad (el de [author].name o el de defaultAuthor si no hay bloque), o varios apellidos separados por guion si son varios; lugar = ciudad o institución corta (granada, jaen, nancy, boston). Ejemplos: 2026-talk-manzano-nancy.md, 2026-talk-torralbo-boston.md, 2025-course-torralbo-granada.md. Si dos actividades colisionan se añade un sufijo numérico (-2). Nota: la URL de cada actividad cambia con el nombre del fichero (/activities/<nombre>/); decidir si se añaden aliases para no romper enlaces antiguos (la web aún no tiene baseURL definitivo, TASK-2, así que quizá no haga falta). Al terminar documentar la convención en README.md y CLAUDE.md, y actualizar la plantilla de content/activities (archetype).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se decide y se documenta la nomenclatura definitiva de los ficheros (propuesta: año-tipo-autor-lugar.md)
- [x] #2 Se elimina el campo external de todas las actividades y de las plantillas/archetypes, comprobando que ninguna plantilla de themes/hlab lo usa
- [x] #3 Todos los ficheros de content/activities se renombran con git mv siguiendo la convención, sin colisiones
- [x] #4 Se decide si se mantienen las URLs antiguas mediante aliases
- [x] #5 hugo --gc --minify compila sin avisos y las páginas de actividades, proyectos e inicio muestran lo mismo que antes (mismo número de páginas)
- [x] #6 README.md y CLAUDE.md documentan la convención y desaparece la mención a external
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Nomenclatura final: año-tipo-autor-lugar[-detalle].md; en las colisiones se añade un detalle descriptivo (cafe-mates, enem…) en lugar del sufijo numérico -2. Hecho el renombrado de los 55 ficheros con git mv y eliminado external. Datos incoherentes corregidos: 2024-outreach-castro-jaen-cafe-mates (date pasa a 2024-03-14), 2025-outreach-castro-jaen-bar (date, dateBegin y dateEnd pasan a 2025-03-13, de 20:30 a 21:30) y el minicurso de Jaén (autor José M. Manzano, event.type course, renombrado a 2025-course-manzano-jaen).

Decidido: sin aliases; las URLs antiguas dejan de existir (la web aún no tiene baseURL definitivo).
<!-- SECTION:NOTES:END -->
