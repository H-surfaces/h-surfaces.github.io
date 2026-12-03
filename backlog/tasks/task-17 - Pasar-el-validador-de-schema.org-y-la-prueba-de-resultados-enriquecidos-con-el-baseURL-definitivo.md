---
id: TASK-17
title: >-
  Pasar el validador de schema.org y la prueba de resultados enriquecidos con el
  baseURL definitivo
status: To Do
assignee: []
created_date: '2026-12-03T21:55:06Z'
labels:
  - chore
dependencies:
  - TASK-2
priority: low
ordinal: 21000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
El JSON-LD y los microformats (TASK-16) se comprueban hoy solo con tools/check-jsonld.py y tools/check-microformats.py. Los validadores online (https://validator.schema.org y https://search.google.com/test/rich-results) necesitan una URL pública real, y las URL absolutas del JSON-LD salen de baseURL, que sigue siendo provisional (example.org). Cuando la web esté publicada con su baseURL definitivo hay que pasarlos sobre páginas representativas y corregir lo que señalen.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Con el baseURL definitivo y la web publicada, se pasa schema.org Validator a la portada, una actividad, una entrada de blog y una noticia
- [ ] #2 Se pasa la prueba de resultados enriquecidos de Google a una actividad (Event) y a una entrada de blog
- [ ] #3 Los errores se corrigen en las plantillas (_partials/jsonld.html y fn/jsonld-person.html) y los avisos se valoran y se decide cuáles atender
- [ ] #4 tools/check-jsonld.py se actualiza si hay propiedades nuevas obligatorias, y el README.md anota el resultado y la fecha de la comprobación
<!-- AC:END -->
