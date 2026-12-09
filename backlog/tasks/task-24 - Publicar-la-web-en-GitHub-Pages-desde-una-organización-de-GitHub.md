---
id: TASK-24
title: Publicar la web en GitHub Pages desde una organización de GitHub
status: To Do
assignee: []
created_date: '2026-12-09T12:32:03Z'
labels:
  - config
dependencies: []
priority: medium
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Se quiere alojar la web en una organización de GitHub para que el resto de miembros puedan editarla con su cuenta, y que se compile y publique sola con una acción de GitHub. Ya está preparado en el repositorio (sin commitear): el workflow .github/workflows/hugo.yml (compila con Hugo 0.170.1 en cada push a main y a diario, y despliega en Pages), los render hooks de enlaces e imágenes y los cambios de relURL para que funcione bajo el subdirectorio /CMC-web/, la sección «Publicación en GitHub Pages» del README y el baseURL provisional https://cmc-lab.github.io/CMC-web/. Falta decidir el nombre de la organización: cmc-lab ya existe y cmc-group y cmc-team también; no se quiere vincular el nombre a Granada-Jaén porque hay miembros de otras instituciones. Candidatos libres el 2026-12-09: cmc-surfaces (recomendado), cmc-geometry, cmc-laboratory, cmc-collective, cmc-collaboration, cmc-workgroup. El nombre del identificador fija la URL (NOMBRE.github.io/CMC-web/); el nombre visible puede ser «CMC lab». Si se usa un dominio propio o el repositorio se llama NOMBRE.github.io, el baseURL no lleva /CMC-web/.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se decide el nombre de la organización y se crea (tipo institución/grupo de investigación, plan Free)
- [ ] #2 Se actualiza baseURL en config/production/hugo.toml, README.md, CLAUDE.md y la nota de TASK-2 con el nombre elegido (el workflow no cambia)
- [ ] #3 Se hace commit de los cambios pendientes (workflow, render hooks, relURL, baseURL, README y CLAUDE.md)
- [ ] #4 El repositorio se transfiere a la organización (Settings > Danger Zone > Transfer ownership) y se actualiza el remoto local
- [ ] #5 Settings > Pages > Source: GitHub Actions
- [ ] #6 Se invita a los miembros y se les da permiso de escritura mediante un equipo; se protege main (pull request con una aprobación) y se exige verificación en dos pasos en la organización
- [ ] #7 Un push a main ejecuta el workflow en verde y la web se ve en la URL de Pages: enlaces, imágenes, modelos .obj, RSS (/blog/index.xml y /news/index.xml), canonical y sitemap con la URL real
- [ ] #8 Se prueba el flujo completo con un pull request de otra cuenta
- [ ] #9 Opcional: dominio propio en Settings > Pages (con registro DNS y Enforce HTTPS), quitando /CMC-web/ del baseURL
- [ ] #10 Se comprueba que el contenido es apto para repositorio público (emails, borradores) o se decide mantenerlo privado y se elige otro alojamiento
<!-- AC:END -->
