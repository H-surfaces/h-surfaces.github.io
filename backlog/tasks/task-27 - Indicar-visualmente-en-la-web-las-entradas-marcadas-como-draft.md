---
id: TASK-27
title: Indicar visualmente en la web las entradas marcadas como draft
status: To Do
assignee: []
created_date: '2026-12-09T12:50:04Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 31000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Con hugo server --buildDrafts (la vista previa local) las entradas con draft = true se ven igual que las publicadas, y no hay forma de distinguirlas sin abrir el fichero. Se quiere un indicativo visible para que quien edite tenga claro que esa entrada no se publicará. Idea inicial: un texto «Draft» bien visible en la cabecera de la entrada (blog, galería, actividades, noticias y cualquier otra con Hugo .Draft verdadero), con el mismo aspecto en claro y oscuro. Hay que decidir y comprobar: 1) dónde se muestra: cabecera de la página de la entrada (partial page-head.html y las cabeceras propias de blog/single.html, gallery/single.html, activities, news y projects/single.html) y también en las tarjetas y filas de los listados (blog-card, activity-card, activity-row, surface-card, news-card, portada, búsqueda por tipo), para que se vea desde la lista; 2) aspecto: una etiqueta o banda discreta pero inconfundible (por ejemplo «Draft — not published», en el color de aviso del tema); 3) los índices de sección en borrador (_index.md de blog y gallery, ahora en draft) y los menús; 4) otras entradas no publicadas por fecha: las de fecha futura (date o publishDate posterior a hoy) y las caducadas (expiryDate) solo aparecen con --buildFuture o --buildExpired; se podría mostrar también «Scheduled» o «Expired» con el mismo mecanismo; 5) seguridad: en la compilación de producción los borradores no existen, así que el indicativo nunca llega a la web publicada, pero conviene una comprobación (p. ej. que la compilación de producción no contenga el texto del indicativo) y que no se añada en el HTML de las entradas publicadas; 6) accesibilidad: texto real (no solo color) y el aviso no debe aparecer en el RSS, JSON-LD, microformats ni tarjetas de enlace (Open Graph). Relacionada con TASK-25 (entradas de ejemplo en borrador).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se decide dónde y cómo se muestra el indicativo (cabecera de la entrada, tarjetas y listados; texto y estilo) y si también se marcan las entradas programadas (fecha futura) y las caducadas
- [ ] #2 Las entradas con draft = true muestran un texto «Draft» visible en la cabecera de su página: blog, galería, actividades, noticias y proyectos
- [ ] #3 Las tarjetas y filas de los listados y de la portada muestran el indicativo para las entradas en borrador
- [ ] #4 El indicativo es texto real, se ve bien en claro y oscuro, escritorio y móvil, y en Safari y Chrome
- [ ] #5 La compilación de producción no incluye el indicativo en ninguna página (comprobado buscando el texto en public/) y no aparece en RSS, JSON-LD, microformats ni Open Graph
- [ ] #6 El README.md documenta el indicativo y CLAUDE.md anota la decisión
<!-- AC:END -->
