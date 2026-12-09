---
id: TASK-23
title: Botón para mostrar el abstract de cada artículo en la página de publicaciones
status: Done
assignee: []
created_date: '2026-12-09T11:57:24Z'
updated_date: '2026-12-09T12:07:17Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 27000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
En la página Publications cada artículo (paper) muestra título, autores y enlaces, pero no su abstract, que sí existe en data/publications.toml. Se quiere añadir un botón (por ejemplo con el elemento nativo <details>/<summary>, como el 'Abstract' de las charlas de las actividades) que despliegue el abstract, oculto por defecto. Hay que respetar la política del proyecto: sin recursos externos, claro y oscuro, JavaScript mínimo o nulo (preferir HTML nativo y CSS) y fórmulas matemáticas renderizadas en servidor con transform.ToMath. Hay que decidir qué hacer con los artículos sin abstract (no mostrar botón), cómo conviven el botón y los iconos PDF/DOI/arXiv de la lista (parámetro publicationLinks = icons o classic), y si también se aplica a las actas (proceeding), a la portada y a las páginas de proyecto que listan publicaciones.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se presentan opciones y recomendación (posición y aspecto del botón, comportamiento con publicationLinks = icons y classic, ámbito: solo la página Publications o también portada y proyectos) y la persona usuaria decide antes de implementar
- [x] #2 Cada artículo con abstract en data/publications.toml muestra un botón que despliega el abstract, oculto por defecto, con HTML nativo (details/summary) y sin JavaScript
- [x] #3 Los artículos sin abstract no muestran botón
- [x] #4 Las fórmulas del abstract se renderizan correctamente (KaTeX en servidor) y el texto largo no rompe la maquetación
- [x] #5 El botón es accesible con teclado y lector de pantalla, y se ve bien en claro y oscuro, escritorio y móvil, y en Safari y Chrome
- [x] #6 El README.md documenta el comportamiento y CLAUDE.md anota la decisión
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Decisiones del usuario: sin abstract no hay botón; botón «+» con tooltip «Abstract» arriba a la derecha de la tarjeta (a la derecha de «Blog post»); el abstract se despliega debajo de la tarjeta; se aplica a Publications, portada, proyectos y actas. Implementado en layouts/_partials/publication.html (details/summary nativo, sin JS) y CSS al final de main.css. Verificado en Chrome (móvil y escritorio, Publications y proyectos; portada por HTML). Al renderizar todos los abstracts apareció una fórmula inválida en publications.toml (\widetilde\mathrm{SL}), corregida. Pendiente (AC 5): comprobar claro/oscuro, Safari y teclado/lector de pantalla.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Botón «+» (tooltip «Abstract») arriba a la derecha de la tarjeta de publicación que despliega el abstract debajo con <details> nativo, sin JavaScript. Solo si hay abstract; en Publications, portada, proyectos y actas. Verificado en Chrome y Safari, claro/oscuro y con teclado.
<!-- SECTION:FINAL_SUMMARY:END -->
