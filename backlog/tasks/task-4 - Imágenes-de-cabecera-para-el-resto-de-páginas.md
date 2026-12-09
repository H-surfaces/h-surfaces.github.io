---
id: TASK-4
title: Imágenes de cabecera para el resto de páginas
status: Done
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-12-09T20:59:12Z'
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
- [x] #1 Cada página tiene su imagen de cabecera, o se decide qué páginas llevan
- [x] #2 El script genera las variantes (enneper, helicoide u otras superficies o soluciones de Plateau)
- [x] #3 Funcionan en modo claro y oscuro, en móvil y en Safari (sin mask-composite)
- [x] #4 El README y CLAUDE.md documentan cómo regenerarlas
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Ampliar tools/make-hero-surface.py: nodoide y onduloide (Delaunay, CMC no nula) y Schwarz-P (malla OBJ de la galería, cortada por x=0 para ver el interior), con varios ángulos.
2. Generar SVG en themes/hlab/static/img/head/.
3. Solo listados de sección (decisión del usuario): page-head.html acepta una variante (frontmatter headerArt del _index.md de cada sección); CSS como máscara con el color de acento (sin mask-composite), más tenue que la portada.
4. Verificar claro/oscuro, móvil; documentar en README y CLAUDE.md.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: implementado. Decisiones del usuario: solo listados de sección (no fichas) y 3 superficies desde distintos ángulos: nodoide y onduloide (Delaunay, H != 0) y Schwarz-P de la galería cortada por x = 0. tools/make-hero-surface.py ampliado (nodoid, unduloid, schwarzp desde el OBJ con sombreado por profundidad; opciones --size, --fit, --horizontal); tools/make-head-surfaces.sh genera 7 SVG en themes/hlab/static/img/head/ (~100-130 KB cada uno); cada _index.md elige el suyo con headerArt; CSS .page-head.has-art con máscara única (sin mask-composite). Verificado en el navegador: escritorio claro y oscuro, móvil, compilación sin avisos. Pendiente #3: probar en Safari real (no disponible aquí).

2026-12-09: el usuario confirma que se ve correctamente en Safari (#3).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Los listados de Projects, Activities, Publications, Blog, News, Theses y Gallery llevan un dibujo de línea muy tenue (nodoide, onduloide y Schwarz-P cortada por x = 0) elegido con headerArt en su _index.md. make-hero-surface.py genera las superficies nuevas y tools/make-head-surfaces.sh regenera los 7 SVG. Máscara única sin mask-composite. Verificado en escritorio claro/oscuro, móvil y Safari; compilación sin avisos; documentado en README y CLAUDE.md.
<!-- SECTION:FINAL_SUMMARY:END -->
