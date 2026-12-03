---
id: TASK-16
title: Añadir microformats (microformats2) a la web
status: Done
assignee: []
created_date: '2026-12-03T21:30:22Z'
updated_date: '2026-12-03T21:55:06Z'
labels:
  - enhancement
dependencies: []
priority: low
ordinal: 20000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La web no marca su contenido con microformats (ni con datos estructurados de otro tipo). Los microformats añaden clases (h-card, h-entry, h-event, h-cite, h-feed…) al HTML existente para que personas, lectores de feeds y herramientas de IndieWeb puedan leer de forma fiable quién es cada persona, qué es cada entrada o evento y sus fechas. Referencia: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Microformats. Primero se evalúa dónde tiene sentido añadirlos y la persona usuaria decide el alcance; solo después se implementa. La lista de candidatos y las decisiones abiertas están en las notas de la tarea.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se presenta una lista de dónde tiene sentido añadir microformats, con valor, esfuerzo y recomendación para cada caso, y la persona usuaria decide el alcance
- [x] #2 Se decide si se complementan o sustituyen por JSON-LD de schema.org, que es lo que leen los buscadores
- [x] #3 Los microformats elegidos se añaden a las plantillas del tema sin cambiar el aspecto visual ni añadir JavaScript ni recursos externos
- [x] #4 El marcado se alimenta de los datos existentes (members.toml, frontmatter, publications.toml) sin campos nuevos obligatorios
- [x] #5 El resultado se verifica con un analizador de microformats2 y se corrigen los errores
- [x] #6 La compilación sigue sin avisos y el README.md y el CLAUDE.md documentan qué páginas llevan qué microformats
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Instalar mf2py en tools/.venv (solo desarrollo) y script tools/check-microformats.py. 2. h-card en member-card.html (y rel=me), h-card del grupo en el pie/portada. 3. h-entry en blog y noticias (ficha y tarjetas), h-feed pendiente de decisión. 4. h-event en actividades (ficha y tarjetas/filas). 5. Verificar con el analizador y documentar en README y CLAUDE.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Evaluación inicial (estado: ninguna plantilla usa microformats ni JSON-LD). Candidatos: 1) h-card para cada miembro (member-card.html: p-name, p-org, u-url, u-photo, p-note, rel=me en enlaces personales): valor alto, esfuerzo bajo. 2) h-card del grupo en la portada/pie (p-name, u-url, u-logo): valor medio, esfuerzo bajo. 3) h-entry en entradas del blog (p-name, dt-published, p-author h-card, p-summary, e-content, p-category) y h-feed en /blog/: valor alto, esfuerzo bajo-medio. 4) h-entry en noticias y h-feed en /news/: valor medio, esfuerzo bajo. 5) h-event en actividades (p-name, dt-start, dt-end, p-location, p-summary, p-author), en la ficha y en tarjetas/filas: valor alto, esfuerzo medio. 6) h-cite en publicaciones (publication.html, usado en portada, /publications/, proyectos y referencias de blog): valor medio (h-cite es borrador), esfuerzo medio. 7) h-cite en tesis: valor bajo. 8) h-card de los miembros en las páginas de proyecto: se reutiliza member-card.html (sin coste añadido). 9) Galería (u-photo / h-entry): valor bajo. No recomendados: h-product, h-recipe, h-review, h-resume, p-adr/p-geo (las ubicaciones son texto libre). Decisiones abiertas: alcance; si se añade también JSON-LD schema.org (Event, ScholarlyArticle, Person, Organization), que es lo que usan los buscadores, mientras que microformats2 lo consumen sobre todo lectores y herramientas IndieWeb; qué analizador usar para verificar; si se marca h-feed en las listas.

Decisiones: alcance 1,2,3,5,6,7; analizador mf2py en tools/.venv (solo desarrollo). Implementado y verificado con tools/check-microformats.py (12 páginas ok). Pendiente: decisión sobre JSON-LD y h-feed (criterio 2). Sin commit.

Decidido: h-feed en blog y noticias; JSON-LD (Organization/WebSite, Event, BlogPosting, NewsArticle) generado por Hugo. ScholarlyArticle se valora aparte. Verificado: tools/check-jsonld.py (81 páginas ok) y check-microformats.py; compilación sin avisos. Sin commit.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Microformats2 (h-card en miembros y grupo, h-entry en blog y noticias, h-event en actividades, h-feed en /blog/ y /news/) y JSON-LD de schema.org (Organization/WebSite, Event, BlogPosting, NewsArticle) generados por Hugo desde los datos existentes, sin JavaScript ni campos nuevos. Verificado con tools/check-microformats.py (mf2py en tools/.venv, solo desarrollo) y tools/check-jsonld.py (81 páginas), compilación sin avisos y revisión visual de las listas de actividades. Documentado en README.md y CLAUDE.md. Pendientes: validadores online con el baseURL definitivo y valorar ScholarlyArticle (tareas aparte).
<!-- SECTION:FINAL_SUMMARY:END -->
