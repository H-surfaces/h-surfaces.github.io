---
id: TASK-34
title: >-
  Refactorizar el CSS del tema en ficheros por componente y documentar las
  plantillas
status: To Do
assignee: []
created_date: '2026-12-11T12:18:06Z'
labels:
  - refactor
dependencies: []
priority: medium
ordinal: 38000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Estado actual. Casi todo el CSS del tema está en un solo fichero, themes/hlab/assets/css/main.css (927 líneas y unos 73 KB; muchas líneas son muy largas), más fonts.css, katex.css (de terceros) e icons.css (generado por tools/build-icons.py, no se edita a mano). head.html los une con resources.Concat en este orden: fonts, katex, main, icons; los minimiza y les añade una huella. Dentro de main.css hay secciones con cabecera (Cabecera, Portada, Miembros, Actividades, Publicaciones, Blog, Galería, Pie...), pero el fichero ha crecido añadiendo reglas al final según se pedían cambios, así que un mismo componente está repartido en varios sitios (por ejemplo, el blog aparece en al menos seis bloques, la galería en tres, la portada en cinco, los modos oscuro y las reglas para pantallas estrechas están intercaladas) y hay comentarios en español e inglés mezclados. Resultado: para tocar algo a mano hay que buscar por todo el fichero.

Objetivo. Que una persona sin experiencia en CSS pueda localizar y editar el estilo de un elemento sin buscar en todo el fichero: dividir el CSS en varios ficheros pequeños por componente y que cada plantilla de Hugo indique qué HTML genera y qué ficheros CSS la estilan. No cambiar el aspecto del sitio: es una refactorización pura.

Propuesta de estructura (sencilla y sin metodologías formales; si se prefiere otra, se decide al empezar). Una carpeta por tipo de pieza, un fichero por componente, y dentro de cada fichero todo lo de ese componente junto (estilo normal, modo oscuro con prefers-color-scheme y pantallas estrechas con @media), en este orden:
- assets/css/base/ : variables (colores, tipografías, anchos: el bloque :root actual y el de modo oscuro), reinicio y elementos básicos (body, enlaces, encabezados, listas, tablas), tipografía y utilidades (wrap, etiquetas, botones, insignias, tooltips).
- assets/css/layout/ : estructura común de todas las páginas: cabecera y menú, pie, cabecera de página (page-head), submenú de la página (subnav).
- assets/css/components/ : un fichero por pieza reutilizable: member-card.css, activity-card.css, activity-row.css, project-card.css, publication.css (incluye el resumen con el botón «+»), news-card.css, blog-card.css, surface-card.css, thesis.css, draft-badge.css, obj-viewer.css (visor 3D y su panel), toc-sidenotes.css (índice y notas al margen del blog), etc.
- assets/css/pages/ : lo propio de cada página que no es un componente: home.css, projects.css, blog.css (índice del blog y archivo), blog-post.css, gallery.css, gallery-entry.css.
- assets/css/vendor/ : fonts.css, katex.css e icons.css (generado), que no se tocan a mano.
Se mantienen los nombres de clase actuales (no hace falta renombrarlos). El orden de carga se declara de forma explícita en una lista en head.html (o con css.Build y @import en un único main.css que solo contenga la lista de ficheros), porque en CSS el orden importa; así el resultado sigue siendo un único fichero minimizado y no hay penalización de rendimiento ni cambia el número de peticiones.

Comentario en las plantillas. Cada plantilla o partial que genera HTML con estilo propio (member-card.html, activity-card.html, activity-row-compact.html, publication.html, blog-card.html, news-card.html, surface-card.html, projects/list.html, home.html, header.html, footer.html, page-head.html, etc.) empezará con un comentario Hugo {{- /* ... */ -}} con: (1) qué hace y qué parámetros recibe; (2) la estructura final del HTML que genera, como árbol con las clases (por ejemplo, article.member-card > p.member-role + div.member-main > (div.member-photo > img | span.member-initials) + div.member-id > h3.member-name + p.member-position + p.member-inst; div.member-body > details.member-more + ul.member-links); (3) los ficheros CSS asociados (por ejemplo: assets/css/components/member-card.css; variables en base/variables.css). Los ficheros CSS llevarán a su vez una cabecera con el nombre del componente, la plantilla que lo genera y un esquema breve de sus clases. Se añadirá al README.md una tabla «componente: plantilla - fichero CSS» como índice, y a CLAUDE.md la regla de mantener ese comentario y esa tabla al tocar una plantilla o un fichero CSS.

Cómo hacerlo sin romper nada (por fases, con comprobación en cada una).
1) Antes de tocar nada, guardar el CSS minimizado de producción y capturas de referencia de las páginas clave (portada, proyectos y ficha de proyecto, actividades y ficha, publicaciones, entrada de blog con tabla de contenidos y notas, índice del blog, galería y ficha con el visor, tesis, noticias, 404) en claro y oscuro, escritorio y móvil.
2) Primera fase mecánica: dividir main.css en ficheros respetando el orden actual de las reglas (el resultado concatenado debe ser idéntico al original, comprobable comparando el CSS minimizado); esto garantiza que no cambia nada.
3) Segunda fase: agrupar por componente las reglas dispersas y fusionar duplicados, comprobando que ninguna regla posterior pisa a una anterior de forma que cambie el orden de la cascada (cuidado con las reglas que sobrescriben a otras y con las que dependen de la especificidad o del orden, p. ej. las de modo oscuro y las de pantalla estrecha). Si el orden importa entre componentes, se anota en la cabecera del fichero.
4) Tercera fase: retirar las reglas sin uso (si se encuentran clases que ninguna plantilla genera) y unificar el idioma de los comentarios (inglés, como el resto de la interfaz).
5) Añadir los comentarios a las plantillas y a los ficheros CSS y actualizar README.md y CLAUDE.md.
6) Comparar las capturas antes y después; probar en Safari y Chrome. Opcionalmente, un script en tools/ que compruebe que cada fichero CSS está incluido en head.html y cada fichero listado existe.

Riesgos: la cascada (el orden de las reglas) es lo más delicado; la huella del CSS cambiará (es normal); hay que tener cuidado con las clases generadas por Hugo o por el JavaScript (visor 3D, filtros de categoría) que no se ven al leer las plantillas. Relacionada con TASK-27 (draft-badge) y con la futura TASK-33 (visor de conjugación), que añadirán más CSS.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 El CSS de main.css se divide en ficheros pequeños por componente, agrupados por tipo (base, layout, components, pages, vendor), con todo lo de un componente (normal, modo oscuro y pantallas estrechas) junto en su fichero
- [ ] #2 head.html lista los ficheros en un orden explícito y el sitio sigue sirviendo un único CSS minimizado
- [ ] #3 Fase mecánica verificada: el CSS minimizado de producción tras dividir sin reordenar es idéntico al original
- [ ] #4 Tras agrupar por componente y limpiar duplicados, las capturas de las páginas clave (portada, proyectos, actividades, publicaciones, blog, galería, tesis, noticias, 404) en claro y oscuro, escritorio y móvil coinciden con las de referencia, y se prueba en Safari y Chrome
- [ ] #5 Cada plantilla con HTML estilado empieza con un comentario con la estructura del HTML que genera (árbol con clases) y los ficheros CSS asociados, y cada fichero CSS lleva una cabecera con su componente y la plantilla que lo genera
- [ ] #6 README.md incluye una tabla componente - plantilla - fichero CSS y CLAUDE.md la regla de mantener comentarios y tabla al tocar una plantilla o un fichero CSS
- [ ] #7 Los comentarios del CSS quedan en inglés y las reglas sin uso se retiran o se anotan
<!-- AC:END -->
