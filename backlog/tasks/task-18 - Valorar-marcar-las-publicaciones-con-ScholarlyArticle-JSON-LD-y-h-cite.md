---
id: TASK-18
title: Valorar marcar las publicaciones con ScholarlyArticle (JSON-LD) y h-cite
status: To Do
assignee: []
created_date: '2026-12-03T21:55:06Z'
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
- [ ] #1 Se presenta una evaluación con opciones y recomendación: dónde marcar (página /publications/ o cada entrada), qué campos usar (autores, revista, año, DOI, arXiv, PDF, acceso abierto) y si incluir h-cite
- [ ] #2 Se decide el alcance, incluyendo qué ocurre con los preprints y las actas (proceedings)
- [ ] #3 Si se implementa, se genera con Hugo desde data/publications.toml sin campos nuevos obligatorios y sin cambiar el aspecto
- [ ] #4 Se verifica con tools/check-jsonld.py (ampliado con ScholarlyArticle) y, si hay h-cite, con tools/check-microformats.py
- [ ] #5 README.md y CLAUDE.md documentan el resultado
<!-- AC:END -->
