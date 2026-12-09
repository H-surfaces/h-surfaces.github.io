---
id: TASK-2
title: Poner el baseURL definitivo en hugo.toml
status: Done
assignee: []
created_date: '2026-11-29T17:51:54Z'
updated_date: '2026-12-09T12:14:53Z'
labels:
  - config
dependencies: []
priority: medium
type: chore
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
baseURL vale https://example.org/ (provisional). Lo usan las URL absolutas de los feeds RSS, las etiquetas canonical y el sitemap, así que el sitio publicado necesita la URL real.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 baseURL de hugo.toml es la URL de producción
- [x] #2 /blog/index.xml y /news/index.xml tienen enlaces absolutos correctos
- [x] #3 Las etiquetas canonical y el sitemap apuntan a la URL real
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
baseURL de producción = https://cmc-lab.github.io/CMC-web/ (config/production/hugo.toml; hugo.toml lleva http://localhost:1313/ para la vista previa). Comprobado en una compilación de producción: canonical, sitemap y enlaces con el prefijo /CMC-web/; el RSS usa el mismo baseURL. Pendiente de comprobar tras el primer despliegue real.
<!-- SECTION:NOTES:END -->
