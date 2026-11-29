---
id: TASK-2
title: Poner el baseURL definitivo en hugo.toml
status: To Do
assignee: []
created_date: '2026-11-29T17:51:54Z'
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
- [ ] #1 baseURL de hugo.toml es la URL de producción
- [ ] #2 /blog/index.xml y /news/index.xml tienen enlaces absolutos correctos
- [ ] #3 Las etiquetas canonical y el sitemap apuntan a la URL real
<!-- AC:END -->
