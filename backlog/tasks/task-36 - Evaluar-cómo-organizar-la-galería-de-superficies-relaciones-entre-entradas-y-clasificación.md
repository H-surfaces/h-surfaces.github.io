---
id: TASK-36
title: >-
  Evaluar cómo organizar la galería de superficies: relaciones entre entradas y
  clasificación
status: To Do
assignee: []
created_date: '2026-12-15T15:38:04Z'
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
- [ ] #1 Se comparan al menos dos modelos de relación entre superficies (entrada única con varios modelos frente a entradas separadas y enlazadas) con ventajas, inconvenientes y una recomendación
- [ ] #2 Se define el esquema de clasificación (ambiente, tipo, género u otros campos) y se decide si usa taxonomías de Hugo o campos del frontmatter
- [ ] #3 Se decide cómo se filtra y agrupa la galería (más de un criterio) y cómo se muestra la relación entre entradas, sin aumentar el uso de JavaScript
- [ ] #4 El usuario aprueba la propuesta antes de implementar
- [ ] #5 Se aplica el modelo elegido a las entradas existentes y a las plantillas, y se documenta en el README y en CLAUDE.md
- [ ] #6 La decisión se tiene en cuenta en TASK-1.3 (entradas reales) y TASK-33 (visor de conjugadas)
<!-- AC:END -->
