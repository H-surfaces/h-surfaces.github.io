---
id: TASK-4
title: Imágenes de cabecera para el resto de páginas
status: To Do
assignee: []
created_date: '2026-11-29T17:51:54Z'
labels:
  - diseno
dependencies: []
priority: medium
type: feature
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La cabecera de la portada tiene una catenoide en SVG (máscara con el color de acento, generada con tools/make-hero-surface.py). Se decidió añadir imágenes de cabecera sutiles y asociadas al proyecto al resto de páginas: actividades, proyectos, publicaciones, blog, noticias, tesis y galería.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Cada página tiene su imagen de cabecera, o se decide qué páginas llevan
- [ ] #2 El script genera las variantes (enneper, helicoide u otras superficies o soluciones de Plateau)
- [ ] #3 Funcionan en modo claro y oscuro, en móvil y en Safari (sin mask-composite)
- [ ] #4 El README y CLAUDE.md documentan cómo regenerarlas
<!-- AC:END -->
