---
id: TASK-35
title: >-
  Generar PDF y EPUB de cada entrada del blog con pandoc y enlazarlos en su
  cabecera
status: To Do
assignee: []
created_date: '2026-12-11T12:21:45Z'
labels:
  - feature
dependencies: []
priority: low
ordinal: 39000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Prioridad baja. Generar automáticamente, para cada entrada publicada del blog, una versión PDF (con una plantilla de LaTeX propia) y otra EPUB, con una utilidad como pandoc; guardarlas en static/ y mostrar un enlace de descarga en la cabecera de la entrada solo si el fichero existe.

Qué hay hoy. Las entradas están en content/blog/<entrada>/index.md (o <entrada>.md) con frontmatter TOML (autores en [[author]], category, summary, publications con DOI o arXiv, ai_usage, etc.), texto en Markdown con fórmulas $...$, notas al pie [^n] (la web las muestra como notas al margen), shortcodes de Hugo como obj (visor 3D) y figure, e imágenes. La cabecera de la entrada es themes/hlab/layouts/blog/single.html (bloque .post-meta con fecha, tiempo de lectura, licencia e insignia de IA). En local ya están pandoc y xelatex/lualatex (MacTeX); el workflow de GitHub Pages (.github/workflows/hugo.yml, ubuntu) no los tiene.

Diseño propuesto.
1) Script tools/make-blog-ebooks.py (o .sh) que recorre las entradas no draft y genera static/blog/<slug>.pdf y static/blog/<slug>.epub. Pandoc no entiende el frontmatter TOML (+++) de Hugo ni los shortcodes, así que el script primero convierte el frontmatter a metadatos YAML de pandoc (título, subtítulo, autores con institución, fecha, categoría, licencia, URL de la entrada, resumen) y sustituye los shortcodes: obj pasa a un párrafo con la imagen estática de la entrada y un enlace al visor interactivo en la web, figure a una imagen con pie de figura; las rutas de imágenes se resuelven respecto a la carpeta de la entrada.
2) Bibliografía: la sección References de la web la genera una plantilla a partir de data/publications.toml (campo publications de la entrada); el script debe añadirla al final del texto (título, autores, revista, DOI/arXiv enlazado) para que PDF y EPUB sean completos. La nota de uso de IA (ai_usage) y la licencia (CC BY 4.0) también deben constar.
3) PDF: plantilla LaTeX propia (tools/pandoc/template.tex) con la tipografía del sitio (Source Serif 4 y Source Sans 3, con xelatex o lualatex y fontspec; fuentes ya incluidas en static/fonts), título, autores e instituciones, fecha, resumen, notas al pie, fórmulas, enlaces, pie con la URL de la entrada y la licencia, márgenes cómodos y un diseño sobrio acorde con la web. Probar con fórmulas, listas, notas largas y figuras.
4) EPUB: metadatos completos (título, autores, idioma en, fecha, derechos CC BY 4.0, identificador con la URL), hoja de estilo sencilla propia (tools/pandoc/epub.css) y fórmulas con MathML (--mathml) o convertidas a imagen si algún lector no las soporta; portada con la imagen de la entrada o la imagen por defecto del sitio.
5) Dónde se generan. Dos opciones, a decidir: (a) generarlos en el workflow justo antes de hugo, sin versionarlos (se añade static/blog/*.pdf y *.epub a .gitignore; el repositorio no crece, pero en local no existen hasta ejecutar el script y hay que instalar pandoc y TeX Live en el runner: apt-get install pandoc texlive-xetex texlive-latex-recommended texlive-fonts-recommended, o la imagen pandoc/latex; unos minutos y cientos de MB por ejecución, se puede cachear); (b) generarlos en local y versionarlos (más sencillo y sin tiempo extra en el workflow, pero los binarios engordan el repositorio y pueden quedar desactualizados respecto al texto). Un término medio: el script solo regenera los ficheros cuyo texto haya cambiado (comparar una huella del Markdown y de la plantilla).
6) Enlace en la cabecera: en blog/single.html, junto a licencia e insignia de IA, enlaces «PDF» y «EPUB» (con icono; ya existe file-pdf-box, el de EPUB hay que añadirlo con tools/build-icons.py) que se muestran solo si existe el fichero (fileExists "static/blog/<slug>.pdf"), con tamaño en el título del enlace y atributo download. Si el fichero no existe, no aparece nada. Considerar también un enlace en el índice del blog y añadir los ficheros como enclosure en el RSS del blog.
7) Entradas en draft: no se generan. Las entradas de prueba no deben acabar publicadas.

Riesgos y cuestiones abiertas: las fórmulas con macros de KaTeX que LaTeX no conozca (comprobar con las entradas reales); notas al margen largas; nombres de autores con caracteres no ASCII (xelatex lo resuelve); tiempo y peso del workflow si se instala TeX Live; el EPUB con fórmulas depende del lector; accesibilidad (etiquetas del PDF, texto alternativo en las figuras); los modelos 3D no tienen versión impresa.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Un script (tools/make-blog-ebooks) genera static/blog/<slug>.pdf y .epub de cada entrada no draft con pandoc, convirtiendo el frontmatter TOML a metadatos y sustituyendo los shortcodes (obj, figure)
- [ ] #2 El PDF usa una plantilla LaTeX propia (tools/pandoc/template.tex) con la tipografía y el estilo del sitio, autores e instituciones, fecha, resumen, notas, fórmulas, licencia y URL; incluye la bibliografía de la entrada y la nota de uso de IA
- [ ] #3 El EPUB tiene metadatos completos (título, autores, idioma, fecha, derechos, identificador), hoja de estilo propia, fórmulas legibles y portada
- [ ] #4 Se decide y documenta dónde se generan (en el workflow antes de hugo o en local y versionados) y, si es en el workflow, se instalan pandoc y TeX Live o se usa una imagen con ellos y se mide el tiempo añadido
- [ ] #5 blog/single.html muestra enlaces PDF y EPUB (con icono, tamaño y download) en la cabecera solo si el fichero existe; si no existe, no aparece nada
- [ ] #6 Las entradas en draft no generan ficheros; los PDF y EPUB se prueban con una entrada con fórmulas, notas al pie e imágenes y se abren en un lector (Apple Books o similar) y en un visor de PDF
- [ ] #7 README.md y CLAUDE.md documentan el script, la plantilla, cómo regenerar los ficheros y cómo añadir los enlaces
<!-- AC:END -->
