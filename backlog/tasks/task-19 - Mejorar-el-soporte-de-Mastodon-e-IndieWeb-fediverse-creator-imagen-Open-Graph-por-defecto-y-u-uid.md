---
id: TASK-19
title: >-
  Mejorar el soporte de Mastodon e IndieWeb: fediverse:creator, imagen Open
  Graph por defecto y u-uid
status: To Do
assignee: []
created_date: '2026-12-03T21:59:25Z'
labels:
  - enhancement
dependencies: []
priority: low
ordinal: 23000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Mastodon no lee microformats: para las tarjetas de enlace usa Open Graph y, para atribuir autoría, la etiqueta fediverse:creator. Hoy og:image solo se emite si la página tiene imagen (y el favicon es SVG, que Mastodon no muestra), y no hay fediverse:creator aunque members.toml ya guarda el campo mastodon de cada miembro. Además, las entradas h-entry no tienen identificador permanente (u-uid) y las noticias no declaran autor. Son mejoras sin servicios externos ni JavaScript, que siguen a TASK-16. La parte que depende del dominio definitivo está en otra tarea.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Las entradas de blog y noticias emiten <meta name="fediverse:creator" content="@usuario@instancia"> por cada autor con campo mastodon en members.toml, sin campos nuevos y sin etiqueta si nadie lo tiene
- [ ] #2 Hay una imagen PNG por defecto de 1200x630 (derivada de la catenoide de cabecera con tools/make-hero-surface.py) usada como og:image en las páginas sin imagen propia
- [ ] #3 Se añaden og:site_name, og:locale y, en blog y noticias, article:published_time
- [ ] #4 Los h-entry llevan u-uid con la URL permanente y las noticias declaran como autor al grupo (h-card) sin cambiar el aspecto
- [ ] #5 tools/check-microformats.py comprueba u-uid y el resultado se verifica con una tarjeta de enlace real o con un validador de Open Graph cuando haya URL pública
- [ ] #6 README.md y CLAUDE.md documentan las etiquetas añadidas y de dónde salen sus datos
<!-- AC:END -->
