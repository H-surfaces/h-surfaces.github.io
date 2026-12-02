---
id: TASK-9
title: Posición (tipo de contrato) de los miembros en las tarjetas de la portada
status: Done
assignee:
  - '@claude'
created_date: '2026-12-02T20:27:55Z'
updated_date: '2026-12-02T20:40:49Z'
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
- [x] #1 data/members.toml tiene el campo position para cada miembro con los valores acordados, y su cabecera lo documenta
- [x] #2 Benoît Daniel queda marcado como pendiente en el fichero y se completa cuando se tenga el dato
- [x] #3 Las tarjetas de la portada muestran la posición entre el nombre y la institución, y no muestran nada si position está vacío
- [x] #4 La posición no aparece en ningún otro sitio: tarjetas de las páginas de proyecto, About the authors del blog, cabeceras de actividades y de blog
- [x] #5 Se confirman los textos en inglés de cada posición y la institución de Andrea del Prete
- [x] #6 Se comprueba en escritorio, móvil y modo oscuro, el sitio compila sin avisos y README y CLAUDE.md documentan el campo
- [x] #7 Un ajuste en hugo.toml (params.showMemberPosition, visible por defecto) permite mostrar u ocultar la posición en las tarjetas de la portada, sin borrar los datos
- [x] #8 La institución de Andrea del Prete en members.toml es University of Granada
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. data/members.toml: añadir position a cada miembro con los valores acordados (Benoît Daniel vacío con comentario PENDING; Santiago y Paula vacíos a propósito), corregir la institución de Andrea del Prete a University of Granada y documentar el campo en la cabecera.
2. member-card.html: mostrar position entre el nombre y la institución solo si la tarjeta lo pide (showPosition) y no está vacío; home.html lo pide según params.showMemberPosition (hugo.toml, visible por defecto). Las tarjetas de proyecto no lo piden.
3. Estilo sobrio de la posición en main.css.
4. Documentar en README y CLAUDE.md.
5. Verificar: compilación sin avisos; portada en escritorio, móvil y modo oscuro; ajuste a false oculta la posición; tarjetas de proyecto y About the authors sin cambios.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-02: implementado. data/members.toml: position para los 9 miembros (Associate Professor x2, Full Professor x2, Permanent Lecturer, Juan de la Cierva Postdoctoral Researcher; vacío en Santiago y Paula; Benoît Daniel vacío con comentario PENDING) y cabecera documentada; institución de Andrea del Prete cambiada a University of Granada. member-card.html muestra position entre nombre e institución solo si la tarjeta recibe showPosition (lo pasa home.html según params.showMemberPosition, true por defecto); no se muestra si position está vacío. Verificado: compila sin avisos; portada en escritorio y móvil/modo oscuro; con showMemberPosition = false no sale ninguna posición; las tarjetas de proyecto no la muestran (0 en pid2022-142559nb-i00); README y CLAUDE.md actualizados. Efecto lateral: Andrea del Prete hereda ahora University of Granada también en las cabeceras de sus actividades y en About the authors, que usan member.

2026-12-02 (cambio posterior pedido por el usuario): position también en las tarjetas de las páginas de proyecto si params.showMemberPosition es true, tomando el dato de cada [[member]] del proyecto. PID2025 lleva los datos de members.toml (Benôit Daniel con comentario PENDING); PID2019 y PID2022 llevan position vacío con comentario PENDING para completar. member-card.html la pide con showPosition (lo pasan home.html y projects/single.html mediante fn/show-member-position.html). Verificado: PID2025 muestra 6 posiciones; PID2019 y PID2022 ninguna (vacías).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Campo position en data/members.toml para los miembros acordados (Benoît Daniel pendiente, Santiago y Paula vacíos a propósito), mostrado solo en las tarjetas de la portada entre el nombre y la institución, con el ajuste params.showMemberPosition (true por defecto) para ocultarlo, y la institución de Andrea del Prete corregida a University of Granada. Verificado en escritorio, móvil y modo oscuro; compila sin avisos; documentado en README y CLAUDE.md. Pendiente a futuro: completar la posición de Benoît Daniel.
<!-- SECTION:FINAL_SUMMARY:END -->
