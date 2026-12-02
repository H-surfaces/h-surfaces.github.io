---
id: TASK-8
title: Cabecera de las actividades con el mismo estilo de autores que el blog
status: Done
assignee:
  - '@claude'
created_date: '2026-12-01T15:39:29Z'
updated_date: '2026-12-02T20:40:49Z'
labels:
  - diseno
  - actividades
dependencies: []
priority: medium
type: enhancement
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La cabecera de una actividad muestra el autor como texto (nombre enlazado e institución, partial fn/activity-author.html y .byline en activities/single.html), mientras que la del blog muestra foto o iniciales, nombre, institución y, con varios autores, una pila de avatares con los nombres unidos por & y las instituciones numeradas (partial blog-author.html y fn/authors.html, con member para heredar la foto de data/members.toml). Se quiere el mismo aspecto en las actividades. Al 2026-12-01: 39 actividades declaran [author] como tabla única (campos name, institution, role, url, twitter) y 10 no lo declaran. Varias codifican a más de un autor en una sola cadena name ('Ildefonso Castro & José M. Manzano', 'J. M. Manzano y F. Torralbo', 'Andrea del Prete & José S. Santiago'), y el mismo autor aparece con nombres distintos ('José M. Manzano', 'José Miguel Manzano Prego'), lo que impide apilar las fotos y heredar la foto de members.toml sin migrar esos datos.

Decisión adicional: en las actividades el autor es siempre obligatorio y deja de existir el autor por defecto, una funcionalidad heredada de la versión anterior de la página, que estaba embebida en la página personal del usuario. Las 10 actividades que hoy no declaran autor pasan a declarar a Francisco Torralbo: 2021-talk-torralbo-darmstadt, 2022-outreach-torralbo-granada, 2022-talk-torralbo-jeonju, 2022-talk-torralbo-santiago, 2023-outreach-torralbo-granada, 2024-talk-torralbo-granada, 2025-outreach-torralbo-granada-enem, 2025-talk-torralbo-granada, 2026-talk-torralbo-boston y 2026-talk-torralbo-granada. El autor por defecto se usa hoy en hugo.toml (params.defaultAuthor), en fn/activity-author.html, en la plantilla de creación archetypes/activities.md y en share-article.html (cita del blog y de la galería cuando no hay autor); además la ficha de actividades comprueba si hay [author] antes de mostrarlo.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 La cabecera de una actividad muestra cada autor como en el blog: foto (o iniciales), nombre enlazado si hay url e institución
- [x] #2 Con varios autores se apilan los avatares (hasta tres), los nombres se unen con & y las instituciones se numeran si son distintas
- [x] #3 Las actividades que meten varios autores en un solo name pasan a tener un [[author]] por persona, con nombres unificados y member para heredar la foto
- [x] #4 Se decide qué hacer con los campos role y twitter del [author] (mostrarlos o quitarlos)
- [x] #5 Las tarjetas y filas de las listas de actividades siguen mostrando bien los autores (nombres unidos) tras el cambio
- [x] #6 Se comprueba en escritorio, móvil y modo oscuro, el sitio compila sin avisos y README, CLAUDE.md y la plantilla de actividades documentan los campos
- [x] #7 Las 10 actividades sin [author] declaran a Francisco Torralbo (con institución y member), y todas las actividades tienen al menos un autor con nombre
- [x] #8 Se elimina params.defaultAuthor de hugo.toml y todos sus usos en actividades (fn/activity-author.html, tarjetas, filas y ficha)
- [x] #9 Las plantillas de actividades asumen que hay autor: no queda ninguna comprobación de si existe ni valor por defecto
- [x] #10 Hugo emite un aviso (warnf) al compilar si una actividad no tiene autor, indicando el fichero
- [x] #11 La plantilla de creación archetypes/activities.md incluye el bloque [author] y se actualiza la nota de params.defaultAuthor
- [x] #12 Las entradas de blog y de galería también exigen autor: Hugo avisa al compilar si no se indica ninguno y se elimina el valor por defecto de share-article.html
- [x] #13 CLAUDE.md se actualiza: sección de actividades (sin autor por defecto, autor obligatorio con aviso en actividades, blog y galería), decisiones de blog y galería, y la lista de tareas
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Migrar los datos de autor de las actividades: un [[author]] por persona con member (y el nombre del miembro), nombres unificados, institución solo si difiere de la del miembro, sin role ni twitter (no se muestran en ninguna plantilla) y sin url de evento; añadir a Francisco Torralbo en las 10 actividades sin autor.
2. Cabecera de actividad con blog-author.html (foto, nombre, institución; pila de avatares con varios autores); fn/activity-author.html devuelve los nombres para tarjetas y filas.
3. Eliminar params.defaultAuthor (hugo.toml, activity-author, share-article) y las comprobaciones de si hay autor en las plantillas de actividades.
4. Aviso de Hugo (warnf) en las fichas de actividad, blog y galería sin autor; probar con una entrada sin autor.
5. Actualizar las plantillas de creación (activities, blog, galería) y la documentación (README, CLAUDE.md).
6. Verificar: compilación sin avisos, cabecera en escritorio, móvil y modo oscuro, tarjetas y filas.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-02: implementado. Datos: las 49 actividades pasan a [[author]] por persona con member (10 sin autor -> Francisco Torralbo; nombres empaquetados separados; 'Miguel Manzano' y 'José Miguel Manzano Prego' unificados en 'José M. Manzano'; institución solo cuando difiere de la del miembro, p. ej. Andrea del Prete en Pavia). Plantillas: la cabecera de actividad reutiliza blog-author.html; tarjetas y filas usan author-names.html (nuevo, también usado por blog-card); fn/activity-author.html eliminado; params.defaultAuthor eliminado (hugo.toml, share-article); el único chequeo de autor está en fn/require-author.html (warnf), llamado desde las plantillas single de actividades, blog y galería; probado con una actividad, una entrada de blog y una de galería sin autor (un aviso por entrada). Verificado: compila sin avisos (85 páginas), cabecera en escritorio, móvil y modo oscuro con foto, nombres con & e institución; CLAUDE.md, README y las tres plantillas de creación actualizados. Criterio 4 (role y twitter): propuesta aplicada = quitarlos de los [author] de las actividades porque no se mostraban en ninguna plantilla (role: Ramón y Cajal Researcher, Full Professor... y twitter: mathzano en 17 actividades de Manzano); pendiente de confirmación del usuario; el usuario puede querer pasar el twitter de Manzano a data/members.toml.

2026-12-02: decisión del usuario sobre el criterio 4: se elimina role de los [author] de las actividades (ya hecho en la migración) y el usuario de X de Manzano (mathzano) pasa a data/members.toml (twitter), que se muestra en su tarjeta con el icono x-twitter (nuevo en icons.css; el SVG se extrajo de full-sets.tar.gz y quedó en tools/icon-sources/fontawesome-free/svgs/brands/).

2026-12-02 (cambio posterior pedido por el usuario): la institución de un autor de actividad es la que tenía en el momento de la actividad, no la actual de members.toml. Las 49 actividades llevan institution explícita en cada [[author]], recuperada de los datos anteriores a la migración (commit 0324481): Manzano, Ildefonso, Santiago y Andrea del Prete (2024-2025) en University of Jaén; Torralbo en University of Granada; Jesús Castro-Infantes en Universidad Politécnica de Madrid; Andrea del Prete en University of Pavia (2024-talk-delprete-jaen). En las dos actividades de organización que antes tenían University of Granada para ambos, Manzano figura ahora en University of Jaén y Torralbo en University of Granada. fn/require-author.html avisa (warnf) si un autor de actividad no tiene institution; la plantilla de creación y la documentación lo reflejan.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Autor obligatorio en actividades, blog y galería y sin autor por defecto: las 49 actividades usan [[author]] por persona con member (las 10 sin autor, a Francisco Torralbo; autores empaquetados separados y nombres unificados), la cabecera de actividad reutiliza blog-author.html (foto, nombre, institución, pila de avatares con &), tarjetas y filas usan author-names.html, params.defaultAuthor y fn/activity-author.html se eliminan, y fn/require-author.html emite un warnf si una actividad, entrada de blog o de galería no tiene autor (probado). role se quitó de las actividades y el usuario de X de Manzano está en members.toml con icono x-twitter. Verificado: compila sin avisos (85 páginas), cabecera en escritorio, móvil y modo oscuro, tarjeta de Manzano con el icono de X; README, CLAUDE.md y las tres plantillas de creación actualizados. Riesgo: ninguno conocido.
<!-- SECTION:FINAL_SUMMARY:END -->
