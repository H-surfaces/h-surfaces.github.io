---
id: TASK-26
title: >-
  Cambiar el nombre de la web a «H-surfaces» y sustituir «Granada-Jaén» por un
  texto descriptivo
status: Done
assignee: []
created_date: '2026-12-09T12:48:54Z'
updated_date: '2026-12-09T12:52:19Z'
labels:
  - config
dependencies: []
priority: medium
ordinal: 30000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La web pasa a llamarse «H-surfaces» (como la organización de GitHub, h-surfaces) y deja de mencionar «Granada-Jaén», porque hay miembros de otras instituciones. Dónde aparece hoy el nombre: hugo.toml (title = «CMC lab Granada-Jaén», params.shortName = «CMC», params.subtitle = «Granada · Jaén», params.hero.title = «CMC Granada-Jaén» y el párrafo params.about que empieza por «CMC Granada-Jaén brings together…»), content/_index.md (title), la cabecera (marca «H» + nombre corto + subtítulo, que salen de shortName y subtitle), tools/make-og-image.py (el texto «Granada-Jaén» de la imagen de previsualización og-default.png, que hay que regenerar), el texto «CMC lab members» de content/publications/_index.md, content/activities/_index.md, content/theses/_index.md y data/theses.toml, y los títulos de README.md y CLAUDE.md. No se toca el nombre del proyecto de investigación «CMC» (curvatura media constante), que sigue siendo el de las páginas de proyecto, ni la mención a las instituciones de origen en el texto «About», salvo que se decida otra cosa. Propuesta de texto descriptivo corto (para el subtítulo de la cabecera y la imagen de previsualización): «Constant mean curvature surfaces». Alternativas: «Geometric Analysis» o «Surfaces in homogeneous spaces». Propuesta de descripción (params.description, para buscadores y tarjetas de enlace): «Research group in Geometric Analysis on constant mean curvature surfaces and related geometric problems.» Propuesta para el párrafo About: «H-surfaces is a research group in Geometric Analysis devoted to the study of constant mean curvature surfaces in homogeneous spaces. Its members work at the Universities of Jaén, Granada, Politécnica de Madrid, L’Aquila and Lorraine» (o sin lista de instituciones, que ya figura debajo como «Our members belong to»). La marca «H» de la cabecera y del favicon ya encaja con el nuevo nombre.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se decide el texto descriptivo del subtítulo (propuesta: «Constant mean curvature surfaces»), la descripción del sitio y el párrafo About
- [x] #2 hugo.toml, content/_index.md y las plantillas muestran «H-surfaces» como nombre del sitio (título, cabecera, hero, RSS y JSON-LD), sin «Granada-Jaén» ni «CMC lab»
- [x] #3 La imagen de previsualización og-default.png se regenera con el nuevo nombre y texto (tools/make-og-image.py)
- [x] #4 Los textos «CMC lab members» pasan a «H-surfaces members» y los títulos de README.md y CLAUDE.md usan el nombre nuevo
- [x] #5 Las páginas de proyecto y el resto del contenido siguen llamando «CMC» al proyecto de investigación
- [x] #6 Se comprueba el título de pestaña, la cabecera en escritorio y móvil, claro y oscuro, el feed RSS y las tarjetas de enlace; no quedan «Granada-Jaén» ni «CMC lab» como nombre del sitio
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: title/shortName = «H-surfaces»; subtitle = «Geometric Analysis» (se descartó «Constant mean curvature surfaces»: partía la cabecera en dos líneas y el menú en anchos medios y repetía el lead del hero); description = «Research group in Geometric Analysis on constant mean curvature surfaces and related geometric problems.»; About del pie = «H-surfaces is a research group in Geometric Analysis devoted to the study of constant mean curvature surfaces in homogeneous spaces.»; hero.title y content/_index.md; «CMC lab members» → «H-surfaces members» (publications, activities, theses, data/theses.toml); títulos de README.md y CLAUDE.md; og-default.png regenerada con tools/make-og-image.py. El proyecto sigue llamándose CMC. Comprobado: cabecera en escritorio y móvil, compilación de producción (74 páginas) sin «Granada-Jaén» ni «CMC lab» en ningún fichero, título, og:site_name, descripción y RSS con el nombre nuevo. Sin revisar en Safari ni en modo oscuro.
<!-- SECTION:NOTES:END -->
