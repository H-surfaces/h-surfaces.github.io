---
id: TASK-36
title: >-
  Evaluar cómo organizar la galería de superficies: relaciones entre entradas y
  clasificación
status: Done
assignee: []
created_date: '2026-12-15T15:38:04Z'
updated_date: '2026-12-21T19:34:39Z'
labels:
  - galería
  - diseño
dependencies: []
priority: medium
type: enhancement
ordinal: 40000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Hoy cada entrada de la galería (content/gallery/<nombre>/index.md) es una superficie independiente y se clasifica con un único campo de texto libre `category` («Minimal surfaces», «Self-shrinkers»), que alimenta el filtro de la página /gallery/ (chips con JavaScript, partial category-filter.html). La galería irá creciendo con familias de superficies relacionadas (p. ej. varias superficies mínimas de tipo Schwarz P en S²×ℝ con distinto género) y con más ambientes (R³, S²×ℝ, H²×ℝ, Nil, SL₂(ℝ), …), y el modelo actual no lo soporta bien: no hay forma de enlazar entradas entre sí ni de filtrar por ambiente, y una sola categoría de texto libre no basta para clasificar. Hay que decidir el modelo antes de rellenar la galería real (TASK-1.3), porque cambiarlo después obliga a reescribir todas las entradas. Dos preguntas: (1) Relación entre superficies: ¿una familia (p. ej. Schwarz P de géneros distintos) va en una sola entrada con varios modelos/visores, o en entradas separadas enlazadas entre sí (campo de relación, «Related surfaces», familia o serie con navegación anterior/siguiente)? Considerar el peso de los ficheros .obj y del visor por página, la URL y la cita («How to cite») de cada superficie, el JSON-LD/SEO, y el encaje con el visor de superficies conjugadas (TASK-33). (2) Agrupación: sustituir o ampliar el filtro por tipo con una clasificación estructurada: ambiente (S²×ℝ, H²×ℝ, R³…), tipo de superficie (mínima, CMC, self-shrinker, Weingarten…), género, simetrías u otras etiquetas, probablemente con taxonomías de Hugo o campos tipados en el frontmatter, y un filtro multicriterio sin añadir complejidad de JavaScript (el proyecto mantiene JS mínimo; el filtro actual ya usa JS por decisión expresa del usuario). Presentar opciones con una recomendación antes de implementar y conservar compatibilidad con las entradas existentes (catenoid, catenoid-wedge, schwarz-p-s2xr, self-shrinker-genus-1/4, hoy en borrador).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se comparan al menos dos modelos de relación entre superficies (entrada única con varios modelos frente a entradas separadas y enlazadas) con ventajas, inconvenientes y una recomendación
- [x] #2 Se define el esquema de clasificación (ambiente, tipo, género u otros campos) y se decide si usa taxonomías de Hugo o campos del frontmatter
- [x] #3 Se decide cómo se filtra y agrupa la galería (más de un criterio) y cómo se muestra la relación entre entradas, sin aumentar el uso de JavaScript
- [x] #4 El usuario aprueba la propuesta antes de implementar
- [x] #5 Se aplica el modelo elegido a las entradas existentes y a las plantillas, y se documenta en el README y en CLAUDE.md
- [x] #6 La decisión se tiene en cuenta en TASK-1.3 (entradas reales) y TASK-33 (visor de conjugadas)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Decisiones del usuario (2026-12-21): relación = híbrido C (una entrada por superficie + campos family y related, bloques «Same family» y «Related surfaces»); clasificación = campos del frontmatter con vocabulario en data/surface_classes.toml (space, kind, genus, family), SIN taxonomías de Hugo por ahora (anotado en TASK-39 para cuando la galería crezca); filtro = chips por criterio (Space, Type) combinados con AND y estado en el hash.
Implementación: 1) data/surface_classes.toml ([[space]], [[kind]] con color, [[family]]) y fn/surface-class.html (resuelve valores, warnf si no existen; category queda como alias de kind). 2) surface-card y single.html muestran espacio/tipo/género; eyebrow enlaza a gallery/#kind=... 3) fn/related-surfaces.html: misma familia (orden por genus) + related (simétrico) y bloque en la ficha. 4) gallery-filter.html propio (el category-filter del blog no se toca) con una fila de chips por criterio. 5) Migrar las 6 entradas de ejemplo, README y CLAUDE.md, verificar y avisar en TASK-1.3 y TASK-33.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: data/surface_classes.toml, fn/surface-class.html, fn/related-surfaces.html, gallery-filter.html (chips por criterio), tarjeta y ficha con espacio/tipo/género, bloques Same family / Related surfaces, 6 entradas migradas (category → kind/space/genus/family/related), README y CLAUDE.md. Taxonomías de Hugo: TASK-39. Para TASK-1.3: usar kind/space/genus/family/related en las entradas reales (vocabulario en data/surface_classes.toml). Para TASK-33: el par conjugado es una entrada propia con related hacia las superficies individuales.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Galería: una entrada por superficie, clasificada con kind, space, genus, family y related (vocabulario en data/surface_classes.toml; category obsoleto = kind, con aviso). Fichas con «Same family» y «Related surfaces»; /gallery/ filtra con una fila de chips por criterio (Space, Type), combinadas con AND y estado en el hash, sin JS adicional al existente. Seis entradas de ejemplo migradas; README y CLAUDE.md actualizados. Verificado en el navegador (filtros, combinaciones sin resultados, bloque de familia) y con build limpio. Sin taxonomías de Hugo por decisión del usuario: TASK-39. Notas para TASK-1.3 (entradas reales) y TASK-33 (par conjugado como entrada propia con related).
<!-- SECTION:FINAL_SUMMARY:END -->
