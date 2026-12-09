---
id: TASK-24
title: Publicar la web en GitHub Pages desde una organización de GitHub
status: To Do
assignee: []
created_date: '2026-12-09T12:32:03Z'
updated_date: '2026-12-09T20:35:22Z'
labels:
  - config
dependencies: []
priority: medium
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Se quiere alojar la web en una organización de GitHub para que el resto de miembros puedan editarla con su cuenta, y que se compile y publique sola con una acción de GitHub. Ya está preparado en el repositorio (sin commitear): el workflow .github/workflows/hugo.yml (compila con Hugo 0.170.1 en cada push a main y a diario, y despliega en Pages), los render hooks de enlaces e imágenes y los cambios de relURL para que funcione bajo el subdirectorio /CMC-web/, la sección «Publicación en GitHub Pages» del README y el baseURL de producción https://h-surfaces.github.io/ (config/production/hugo.toml; el repositorio debe llamarse h-surfaces.github.io para que la web salga sin /CMC-web/). Nombre elegido para la organización: h-surfaces (el 2026-12-09 se descartaron cmc-lab, cmc-group y cmc-team por estar cogidos y se evitó vincular el nombre a Granada-Jaén porque hay miembros de otras instituciones). El nombre del identificador fija la URL (NOMBRE.github.io/CMC-web/); el nombre visible puede ser «CMC lab». Si se usa un dominio propio o el repositorio se llama NOMBRE.github.io, el baseURL no lleva /CMC-web/.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se crea la organización h-surfaces en GitHub (tipo institución/grupo de investigación, plan Free; nombre visible «CMC lab» o similar)
- [x] #2 Se actualiza baseURL en config/production/hugo.toml, README.md, CLAUDE.md y la nota de TASK-2 con el nombre elegido (el workflow no cambia)
- [x] #3 Se hace commit de los cambios pendientes (workflow, render hooks, relURL, baseURL, README y CLAUDE.md)
- [x] #4 El repositorio se transfiere a la organización (Settings > Danger Zone > Transfer ownership), se renombra a h-surfaces.github.io (Settings > General > Repository name) y se actualiza el remoto local
- [x] #5 Settings > Pages > Source: GitHub Actions
- [ ] #6 Se invita a los miembros y se les da permiso de escritura mediante un equipo; se protege main (pull request con una aprobación) y se exige verificación en dos pasos en la organización
- [x] #7 Un push a main ejecuta el workflow en verde y la web se ve en la URL de Pages: enlaces, imágenes, modelos .obj, RSS (/blog/index.xml y /news/index.xml), canonical y sitemap con la URL real
- [ ] #8 Se prueba el flujo completo con un pull request de otra cuenta
- [x] #9 Se comprueba que el contenido es apto para repositorio público (emails, borradores) o se decide mantenerlo privado y se elige otro alojamiento
- [ ] #10 Opcional: dominio propio en Settings > Pages (con registro DNS y Enforce HTTPS) y ajustar el baseURL de config/production/hugo.toml
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: organización H-surfaces creada; repositorio transferido y renombrado a H-surfaces/h-surfaces.github.io (hecho público); Pages con GitHub Actions (el primer run falló en configure-pages hasta activar Pages); segundo run en verde. Comprobado en https://h-surfaces.github.io/: CSS e imágenes 200, canonical y sitemap con la URL de la organización, RSS de noticias con 3 elementos, /blog/ y /gallery/ 404 como se espera (entradas en draft), menú sin Blog ni Gallery, enlaces internos 200. Pendiente: invitar miembros/equipo, proteger main, exigir 2FA, probar un PR de otra cuenta, dominio propio opcional y revisar que el contenido sea apto para repositorio público.

2026-12-09: auditoría de contenido para repositorio público: sin secretos ni emails en HEAD ni en el historial (solo un ftorralbo@ugr.es comentado en dos commits antiguos y marcadores example.org). Decisiones del usuario: (1) commits futuros con el email noreply de GitHub (git config local; los 57 commits existentes conservan el Gmail, no se reescribe la historia); (2) licencia CC BY 4.0 para el contenido salvo indicación en la entrada del blog (LICENSE + sección «Licencia» del README); (3) fotos de personas: autorizadas; (4) logos: ok; (5) añadido tools/icon-sources/academicons/LICENSE (SIL OFL 1.1 de la fuente; CSS MIT).
<!-- SECTION:NOTES:END -->
