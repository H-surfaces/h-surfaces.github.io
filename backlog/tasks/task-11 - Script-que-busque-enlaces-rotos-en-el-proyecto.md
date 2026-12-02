---
id: TASK-11
title: Script que busque enlaces rotos en el proyecto
status: To Do
assignee: []
created_date: '2026-12-02T21:20:30Z'
labels:
  - herramientas
  - mantenimiento
dependencies: []
priority: low
type: feature
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Los enlaces externos del sitio se rompen con el tiempo, sobre todo las webs personales alojadas en una institución (members.toml, url), las webs de eventos de las actividades (event.url) y las de proyectos y financiadores. La política acordada en TASK-10 (una sola fuente, sustituir o quitar los enlaces rotos) necesita una forma de detectarlos. Se quiere diseñar un script que los busque, que se ejecute a demanda y no como parte de la compilación (que no debe depender de la red).

Alcance a diseñar. Al 2026-12-02 hay 74 URL externas escritas a mano en content/, data/ y hugo.toml, más las que las plantillas construyen a partir de identificadores: DOI y arXiv de data/publications.toml, ORCID, Google Scholar, MathSciNet y zbMATH de data/members.toml, y los enlaces de tesis. También interesan los enlaces internos y los ficheros locales (imágenes, PDF, OBJ) del sitio compilado.

Cuestiones de diseño: solo biblioteca estándar de Python (el proyecto no usa dependencias); HEAD con vuelta a GET; tiempos de espera, reintentos y concurrencia limitada por servidor; distinguir enlace roto (404, 410, DNS), redirección permanente (informar de la nueva URL) y dudoso (403, 429, tiempo agotado: muchas webs bloquean a los robots, p. ej. MathSciNet exige acceso); lista de excepciones (hosts que bloquean robots y URL de relleno como example.org); caché de resultados fuera de Git para no repetir comprobaciones; informe por fichero y línea, en texto y en JSON, con código de salida distinto de cero si hay enlaces rotos; User-Agent genérico y sin datos personales; cada cuánto ejecutarlo y si se automatiza (por ejemplo con una acción programada en GitHub) queda como decisión aparte.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 tools/check-links.py (solo biblioteca estándar) extrae las URL externas de content/, data/ y hugo.toml indicando fichero y línea, y las construidas a partir de identificadores (DOI, arXiv, ORCID, Google Scholar, MathSciNet, zbMATH)
- [ ] #2 Comprueba los enlaces externos con HEAD y vuelta a GET, con tiempo de espera, reintentos y límite de concurrencia por servidor, y clasifica cada uno: correcto, redirección permanente (con la nueva URL), roto o dudoso (403, 429, tiempo agotado)
- [ ] #3 Comprueba los enlaces internos y los ficheros locales (imágenes, PDF, OBJ) del sitio compilado
- [ ] #4 Tiene una lista de excepciones configurable para los servidores que bloquean robots y para las URL de relleno (example.org)
- [ ] #5 Produce un informe legible agrupado por fichero y una salida JSON, y termina con código distinto de cero si hay enlaces rotos
- [ ] #6 No forma parte de la compilación de Hugo; guarda una caché fuera de Git y queda documentado en README y CLAUDE.md, con la frecuencia de uso recomendada
- [ ] #7 Se ejecuta sobre el proyecto actual y se revisan los resultados: los enlaces rotos se corrigen o se anotan, y se decide si se automatiza con una acción programada
<!-- AC:END -->
