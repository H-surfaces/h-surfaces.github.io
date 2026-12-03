---
id: TASK-20
title: >-
  Presencia en el fediverso: puente Bridgy Fed, perfil de Mastodon del grupo y
  WebFinger
status: To Do
assignee: []
created_date: '2026-12-03T21:59:25Z'
labels:
  - feature
dependencies:
  - TASK-2
priority: low
ordinal: 24000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La web es estática y no puede ser un servidor ActivityPub. Con el dominio definitivo (TASK-2) y los microformats de TASK-16 (h-card representativo, h-entry, h-feed) se puede exponer el sitio en el fediverso mediante Bridgy Fed, un servicio externo que lee el HTML y publica noticias y entradas como una cuenta seguible desde Mastodon. Si el grupo tiene o crea una cuenta propia de Mastodon, se enlaza con rel=me desde la portada (aquí sí es correcto, porque la página es del grupo) para obtener la verificación, y un archivo estático /.well-known/webfinger permitiría buscar al grupo con su dominio. Antes de implementar hay que revisar la documentación vigente de Bridgy Fed (fed.brid.gy/docs) y decidir qué se publica, quién modera y si se acepta depender de un servicio de terceros.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se presentan opciones y recomendación (Bridgy Fed, solo cuenta de Mastodon con rel=me, o ninguna) y la persona usuaria decide, incluyendo moderación y qué contenido se publica
- [ ] #2 Se revisan los requisitos actuales de Bridgy Fed y se cumplen en las plantillas sin añadir JavaScript ni recursos externos al sitio
- [ ] #3 Si el grupo tiene cuenta de Mastodon, la portada la enlaza con rel=me y el perfil queda verificado
- [ ] #4 Si se decide, /.well-known/webfinger se sirve como archivo estático y la búsqueda del grupo por su dominio funciona desde Mastodon
- [ ] #5 Se comprueba desde una cuenta de Mastodon que el perfil se encuentra, se puede seguir y recibe una entrada nueva
- [ ] #6 README.md y CLAUDE.md documentan la configuración, el servicio externo usado y cómo desactivarlo
<!-- AC:END -->
