---
id: TASK-9
title: Posición (tipo de contrato) de los miembros en las tarjetas de la portada
status: To Do
assignee: []
created_date: '2026-12-02T20:27:55Z'
updated_date: '2026-12-02T20:30:17Z'
labels:
  - contenido
  - diseno
dependencies: []
priority: low
type: feature
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las tarjetas de miembros de la portada muestran el rol en el grupo (role: Principal investigator, Team member, External collaborator), el nombre y la institución. Se quiere añadir la posición o tipo de contrato de cada persona (profesor titular, catedrático, contratado...), en data/members.toml, y mostrarla únicamente en las tarjetas de miembros de la página principal, entre el nombre y la institución, con la posibilidad de mostrarla u ocultarla. Las tarjetas de las páginas de proyecto (projects/single.html, que usan el mismo partial member-card.html pero con los miembros declarados en cada proyecto) y los demás sitios donde aparecen los miembros no cambian.

Nombre propuesto para el parámetro: position (en inglés, como el resto de campos de members.toml; es más corto y general que contract o employment, y sirve tanto para plazas como para contratos).

Mostrar/ocultar: un ajuste en hugo.toml (propuesta: params.showMemberPosition, visible por defecto) permite ocultar la posición en las tarjetas de la portada sin borrar los datos; además, un position vacío no muestra nada en esa persona.

Datos y decisiones del usuario (los términos en inglés están confirmados):
- José M. Manzano y Francisco Torralbo: Associate Professor (profesores titulares de universidad).
- Ildefonso Castro: Full Professor (catedrático).
- Andrea del Prete: Juan de la Cierva Postdoctoral Researcher, en la Universidad de Granada. Su institution en members.toml pasa de University of Jaén a University of Granada.
- Benoît Daniel: dato no disponible; se deja marcado como pendiente (position vacío con un comentario PENDING en el fichero) hasta tenerlo.
- Barbara Nelli: Full Professor.
- José S. Santiago Villanueva y Paula Carretero Hermoso: sin contrato; position vacío a propósito.
- Jesús Castro-Infantes: Permanent Lecturer (Profesor Permanente Laboral).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 data/members.toml tiene el campo position para cada miembro con los valores acordados, y su cabecera lo documenta
- [ ] #2 Benoît Daniel queda marcado como pendiente en el fichero y se completa cuando se tenga el dato
- [ ] #3 Las tarjetas de la portada muestran la posición entre el nombre y la institución, y no muestran nada si position está vacío
- [ ] #4 La posición no aparece en ningún otro sitio: tarjetas de las páginas de proyecto, About the authors del blog, cabeceras de actividades y de blog
- [x] #5 Se confirman los textos en inglés de cada posición y la institución de Andrea del Prete
- [ ] #6 Se comprueba en escritorio, móvil y modo oscuro, el sitio compila sin avisos y README y CLAUDE.md documentan el campo
- [ ] #7 Un ajuste en hugo.toml (params.showMemberPosition, visible por defecto) permite mostrar u ocultar la posición en las tarjetas de la portada, sin borrar los datos
- [ ] #8 La institución de Andrea del Prete en members.toml es University of Granada
<!-- AC:END -->
