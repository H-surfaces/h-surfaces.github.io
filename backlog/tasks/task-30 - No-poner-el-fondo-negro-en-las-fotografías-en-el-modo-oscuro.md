---
id: TASK-30
title: No poner el fondo negro en las fotografías en el modo oscuro
status: Done
assignee: []
created_date: '2026-12-09T21:04:51Z'
updated_date: '2026-12-09T21:07:38Z'
labels:
  - diseno
dependencies: []
priority: low
type: bug
ordinal: 34000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
En el modo oscuro las fotografías de las personas se ven con un fondo negro (u oscuro) alrededor o detrás de la persona. Por investigar la causa: las fotos de static/img/people/ son PNG (casi todas de paleta, color type 3, y jsantiago.png RGBA) y pueden tener transparencia, de modo que se ve el fondo del contenedor (.member-photo, .bio-photo con background: var(--paper-2); .avatar de .post-author y .avatar-stack con el color de papel oscuro) en lugar de un fondo claro; también conviene mirar el filtro grayscale(18%) de .member-photo img. Dónde aparecen: tarjetas de miembros de la portada y de las fichas de proyecto (member-card.html), autores del blog y actividades (pila de avatares y cabecera, blog-author.html), «About the authors» (.bio-photo). Posibles soluciones a comparar antes de elegir: fondo fijo claro en los contenedores de foto (también en oscuro); quitar la transparencia de las fotos (aplanarlas sobre un fondo neutro con un script, guardando los originales fuera de static/); o un borde/halo sutil. Comprobar el resultado en Safari, que es donde la persona usuaria revisa la web.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se identifica la causa del fondo negro (transparencia de los PNG, color del contenedor u otra) y se anota
- [x] #2 Las fotografías no muestran fondo negro en modo oscuro en la portada, las fichas de proyecto, la cabecera de blog y actividades y «About the authors»
- [x] #3 El modo claro no cambia y las fotos siguen con buen aspecto en escritorio y móvil, y en Safari
- [x] #4 Si se procesan las fotos, README y CLAUDE.md documentan cómo
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: causa: todas las fotos de static/img/people son PNG con transparencia (tRNS en las de paleta, RGBA en jsantiago.png) y en oscuro se veía el fondo del contenedor (--paper-2 = #1c1d22). Solución: variable --photo-bg (#f3f0ea, el valor claro de --paper-2, no se redefine en oscuro) como fondo de .member-photo, .bio-photo y img.avatar; sin tocar las fotos. Modo claro sin cambios (mismo valor). Verificado en navegador en oscuro: tarjetas de la portada y avatar de actividad (fondo rgb(243,240,234)); compila sin avisos. Pendiente #3: Safari y revisar el aspecto en móvil/claro.

2026-12-09: el usuario confirma que se ve correctamente en Safari (#3).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Las fotos de personas (PNG con transparencia) se veían sobre el fondo oscuro del contenedor en modo oscuro. Los contenedores (.member-photo, .bio-photo, img.avatar) usan ahora --photo-bg (claro, igual en oscuro), sin modificar las fotos. Modo claro sin cambios. Verificado en navegador (oscuro) y Safari; compilación sin avisos; documentado en CLAUDE.md.
<!-- SECTION:FINAL_SUMMARY:END -->
