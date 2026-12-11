---
id: TASK-32
title: Evaluar y, si procede, añadir un buscador a la web (Hugo SearchClient)
status: To Do
assignee: []
created_date: '2026-12-11T11:59:07Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 36000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Prioridad muy baja. Hugo 0.172.0 incorpora un buscador integrado y experimental: con [search] enable = true genera un índice estático por fragmentos en /_search/ y site.SearchClient devuelve un módulo JavaScript (createSearch() con init(), search(consulta, {limit, offset, filters, groupByPage}) y filters()) que se carga con import() dinámico y consulta el índice en el navegador, sin servidor. Documentación: https://gohugo.io/methods/site/searchclient/ y https://gohugo.io/configuration/search/ (ambas marcadas como experimentales: la configuración y la API de JavaScript pueden cambiar antes de estabilizarse).

Configuración principal ([search]): enable (false por defecto), includes/excludes (por defecto indexa páginas, secciones y portada), fields (pesos: title 5, keywords 3, summary 2, description 2, content 1), facets (filtros por taxonomía o parámetro), fragments (indexa por encabezados con id), positions (frases y proximidad), chunkSize (80 KB), path y outputFormat.

Volumen actual del sitio (para decidir si compensa): unas 60 páginas de contenido (49 actividades, 3 proyectos, 3 noticias, 1 entrada de blog y 5 de galería, estas últimas en draft), unos 160 KB de Markdown en total, y datos que no son páginas: 18 artículos y 2 actas (data/publications.toml), 4 tesis y 11 miembros. Es un sitio pequeño: el índice cabría en un solo fichero (meta.json) y el coste en tamaño sería despreciable.

Beneficio. Moderado y limitado: ya hay una navegación clara por secciones (proyectos, actividades con filtro por tipo, publicaciones, noticias, tesis) y listas cortas; la búsqueda del navegador (Ctrl+F) y la de Google con site:h-surfaces.github.io cubren buena parte de la necesidad. Lo que añadiría de verdad: encontrar charlas o actividades (49 y creciendo) por tema o persona sin recorrer la lista, y buscar términos en resúmenes de actividades y bios. Contra: las publicaciones, que son lo más buscable, están en data/publications.toml y no son páginas, así que el índice por defecto NO las incluye; habría que generarles páginas o un formato de salida propio para indexarlas, lo que sube el coste. Los títulos y resúmenes llevan fórmulas (KaTeX) que ensucian el índice.

Coste. 1) Subir Hugo a ≥ 0.172.0 en local y en el workflow (hoy 0.170.1, HUGO_VERSION de .github/workflows/hugo.yml) y comprobar que no rompe nada; 2) mantenimiento: al ser experimental, cada actualización de Hugo puede cambiar claves de [search] o la API de JavaScript; 3) interfaz: campo de búsqueda en la cabecera, JavaScript propio (hasta ahora el sitio usa JS mínimo y propio, sin recursos externos), lista de resultados accesible por teclado y lectores de pantalla, modo claro y oscuro, móvil, alternativa sin JavaScript; 4) decidir qué se indexa (excluir 404, listados duplicados, borradores) y cómo se muestran resultados de tipos distintos; 5) pruebas en Safari y Chrome. Estimación: de media jornada a una jornada para algo básico, más si se indexan las publicaciones.

Alternativas: no hacer nada (opción por defecto), Pagefind (índice estático generado tras compilar sobre el HTML final, madura y muy usada con Hugo, indexa también el HTML de las listas de publicaciones sin generar páginas, pero añade un paso al workflow y un binario/JS externo, lo que va contra la regla de no depender de recursos externos salvo que se incluya en el repositorio), o un filtro de texto en las listas largas (actividades y publicaciones) con unas pocas líneas de JavaScript propio, que cubre el 80 % de la necesidad con un coste mínimo.

Recomendación provisional: no implementarlo ahora. Reevaluar si el número de páginas supera con claridad el centenar y medio, si los visitantes o los miembros piden buscador, o cuando Hugo declare estable la función; mientras tanto, considerar el filtro de texto en la lista de actividades y de publicaciones, que es lo que más se aprovecharía.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se decide con datos (número de páginas, uso, peticiones de miembros) si el volumen del sitio justifica un buscador, y se anota la decisión en la tarea y en CLAUDE.md
- [ ] #2 Si se implementa: Hugo ≥ 0.172.0 en local y en .github/workflows/hugo.yml, [search] configurado y sin errores de compilación
- [ ] #3 Si se implementa: las publicaciones (data/publications.toml), que no son páginas, se pueden encontrar, y los borradores, el 404 y los listados duplicados no aparecen en los resultados
- [ ] #4 Si se implementa: interfaz accesible (teclado, lector de pantalla), en modo claro y oscuro, móvil, Safari y Chrome, sin recursos externos y con alternativa sin JavaScript
- [ ] #5 Si se implementa: README.md y CLAUDE.md documentan la configuración y la advertencia de que la función es experimental y puede cambiar en actualizaciones de Hugo
<!-- AC:END -->
