---
id: TASK-15
title: Formulario para que los miembros propongan nuevas actividades o publicaciones
status: To Do
assignee: []
created_date: '2026-12-03T15:23:22Z'
labels:
  - feature
dependencies: []
priority: medium
ordinal: 19000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Hoy añadir una actividad o una publicación exige editar ficheros TOML/Markdown (content/activities/*.md, data/publications.toml) siguiendo el README, algo que no todos los miembros pueden o quieren hacer. Se quiere un formulario con el que cualquier miembro avise a la persona que administra la web de una actividad o publicación nueva, para que esta la incorpore. El sitio es estático (Hugo, sin servidor propio) y el proyecto evita recursos externos, así que el mecanismo de envío y de acceso restringido es una decisión de diseño que debe presentarse con opciones y recomendación antes de implementarse. El formulario NO publica nada: solo notifica al administrador, que revisa y crea la entrada. Los campos deben salir de lo documentado en las secciones Actividades y Publicaciones del README y de los ficheros de ejemplo (content/activities, data/publications.toml); autores y instituciones deben seguir la política de members.toml (institución del momento de la actividad).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se presentan opciones y una recomendación para el envío (p. ej. correo preparado, servicio externo, función serverless) y para restringir el acceso, y la persona usuaria elige antes de implementar
- [ ] #2 El formulario solo es accesible para los miembros (URL no pública o autenticación única compartida) y no aparece enlazado en menús, sitemap ni feeds, ni es indexable por buscadores
- [ ] #3 El formulario de actividad pide todos los campos necesarios según el README: tipo, título, fechas, evento y lugar en inglés, autores con su institución en ese momento, resumen y enlaces
- [ ] #4 El formulario de publicación pide todos los campos necesarios según el README: tipo (artículo/preprint/actas), autores, título, revista o actas, año, DOI, arXiv, enlace al PDF y acceso abierto
- [ ] #5 Se validan los campos obligatorios y los formatos (fechas, DOI, identificador de arXiv, URL) antes de enviar
- [ ] #6 El administrador recibe toda la información en un formato fácil de copiar a un nuevo fichero de actividad o a data/publications.toml
- [ ] #7 La solución cumple la política del proyecto: sin recursos externos innecesarios, sin romper la compilación y funcionando en Safari y Chrome, en claro y oscuro y en móvil
- [ ] #8 README.md y CLAUDE.md documentan cómo funciona, quién lo administra y cómo cambiar el acceso
<!-- AC:END -->
