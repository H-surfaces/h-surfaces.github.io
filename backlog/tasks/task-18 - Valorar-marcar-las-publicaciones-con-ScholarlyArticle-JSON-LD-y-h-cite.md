---
id: TASK-18
title: Valorar marcar las publicaciones con ScholarlyArticle (JSON-LD) y h-cite
status: Done
assignee: []
created_date: '2026-12-03T21:55:06Z'
updated_date: '2026-12-03T22:32:19Z'
labels:
  - enhancement
dependencies: []
priority: low
ordinal: 22000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
En TASK-16 se marcaron actividades, blog, noticias y miembros, pero no las publicaciones (data/publications.toml), que son lo que más se busca del grupo. Se valora si merece la pena añadir datos estructurados schema.org ScholarlyArticle (y, opcionalmente, el microformat h-cite, que es un borrador). Las publicaciones se listan en varios sitios (portada, /publications/, páginas de proyecto y referencias de los posts), todos a través de themes/hlab/layouts/_partials/publication.html. Primero se evalúa y se presentan opciones; la implementación depende de la decisión de la persona usuaria.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se presenta una evaluación con opciones y recomendación: dónde marcar (página /publications/ o cada entrada), qué campos usar (autores, revista, año, DOI, arXiv, PDF, acceso abierto) y si incluir h-cite
- [x] #2 Se decide el alcance, incluyendo qué ocurre con los preprints y las actas (proceedings)
- [x] #3 Si se implementa, se genera con Hugo desde data/publications.toml sin campos nuevos obligatorios y sin cambiar el aspecto
- [x] #4 Se verifica con tools/check-jsonld.py (ampliado con ScholarlyArticle) y, si hay h-cite, con tools/check-microformats.py
- [x] #5 README.md y CLAUDE.md documentan el resultado
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Evaluar datos y plantillas (hecho, en notas). 2. Presentar opciones y recomendación; esperar decisión. 3. Si se aprueba: JSON-LD ScholarlyArticle desde data/publications.toml (partial reutilizable), ampliar check-jsonld.py, documentar.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Evaluación: 17 [[paper]] (4 preprints; 17 con arXiv, 13 con DOI y revista, 7 openAccess, 17 con resumen) y 2 [[proceeding]]. Los datos NO traen fecha: solo journal.year (a veces vacío); los preprints no tienen año (se podría derivar de arXiv id YYMM). Las publicaciones no tienen página propia: se pintan con publication.html en portada, /publications/, páginas de proyecto, referencias de blog y galería. Google no genera resultados enriquecidos para ScholarlyArticle; la visibilidad real de los artículos viene de DOI, arXiv y Google Scholar. Opciones: 1) no marcar; 2) JSON-LD solo en /publications/ como ItemList de ScholarlyArticle (recomendada); 3) JSON-LD en cada listado (duplica); 4) añadir h-cite (borrador, pocos consumidores). Pendiente de decisión de la persona usuaria.

Decisión: opción 2 (solo /publications/), fecha derivada del arXiv, incluye actas, sin h-cite. Implementado en fn/jsonld-publication.html + jsonld.html; check-jsonld.py ampliado (19 entradas = 19 ScholarlyArticle completas); 81 páginas ok; compilación sin avisos. El resumen conserva el TeX (plain.html desfiguraba las fórmulas). Sin commit.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
JSON-LD ScholarlyArticle en /publications/ (ItemList con una entrada por cada publicación de data/publications.toml, incluidas actas y preprints), generado por Hugo sin campos nuevos ni cambio visual. Fecha: año de la revista/conferencia o, en preprints, el mes derivado del identificador de arXiv. Sin h-cite ni marcado en otros listados (decisión expresa). tools/check-jsonld.py comprueba que cada entrada tenga su ScholarlyArticle completa (81 páginas ok); compilación sin avisos; README.md y CLAUDE.md actualizados.
<!-- SECTION:FINAL_SUMMARY:END -->
