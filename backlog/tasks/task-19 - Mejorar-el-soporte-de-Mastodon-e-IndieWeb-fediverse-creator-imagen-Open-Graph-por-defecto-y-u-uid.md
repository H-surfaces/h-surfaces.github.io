---
id: TASK-19
title: >-
  Mejorar el soporte de Mastodon e IndieWeb: fediverse:creator, imagen Open
  Graph por defecto y u-uid
status: Done
assignee: []
created_date: '2026-12-03T21:59:25Z'
updated_date: '2026-12-03T22:06:31Z'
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
- [x] #1 Las entradas de blog y noticias emiten <meta name="fediverse:creator" content="@usuario@instancia"> por cada autor con campo mastodon en members.toml, sin campos nuevos y sin etiqueta si nadie lo tiene
- [x] #2 Hay una imagen PNG por defecto de 1200x630 (derivada de la catenoide de cabecera con tools/make-hero-surface.py) usada como og:image en las páginas sin imagen propia
- [x] #3 Se añaden og:site_name, og:locale y, en blog y noticias, article:published_time
- [x] #4 Los h-entry llevan u-uid con la URL permanente y las noticias declaran como autor al grupo (h-card) sin cambiar el aspecto
- [x] #5 tools/check-microformats.py comprueba u-uid y el resultado se verifica con una tarjeta de enlace real o con un validador de Open Graph cuando haya URL pública
- [x] #6 README.md y CLAUDE.md documentan las etiquetas añadidas y de dónde salen sus datos
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Partial fn/fediverse-creators.html + meta fediverse:creator en head.html para blog/noticias (authors con campo mastodon, desde members.toml). 2. tools/make-og-image.py: PNG 1200x630 (superficie del hero + nombre) en static/img/og-default.png con rsvg-convert; usarlo como og:image por defecto. 3. og:site_name, og:locale, article:published_time. 4. u-uid en mf-core y autor-grupo (h-card oculto) en las plantillas de noticias. 5. check-microformats.py comprueba u-uid; verificar; README y CLAUDE.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: fediverse:creator (fn/fediverse-creators.html), og-default.png (tools/make-og-image.py), og:site_name/locale, article:published_time, u-uid en mf-core y autor (mf-group-author.html en noticias, mf-authors.html en tarjetas del blog). check-microformats.py exige u-uid y autor en h-entry (0 errores); check-jsonld.py 0 errores; compilación sin avisos. Criterio 5 pendiente: comprobar la tarjeta real con URL pública (TASK-17).

La comprobación de la tarjeta de enlace con URL pública pasa a TASK-17 por decisión de la persona usuaria; aquí queda verificado con tools/check-microformats.py.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Mastodon e IndieWeb: etiqueta fediverse:creator (campo mastodon de members.toml), og:image por defecto en PNG 1200x630 generado con tools/make-og-image.py, og:site_name/og:locale/article:published_time, u-uid y autor en los h-entry (el grupo en noticias). Verificado con check-microformats.py y check-jsonld.py (0 errores) y compilación sin avisos; README.md y CLAUDE.md actualizados. La comprobación de la tarjeta real con URL pública pasa a TASK-17.
<!-- SECTION:FINAL_SUMMARY:END -->
