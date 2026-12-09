---
id: TASK-29
title: Usar el símbolo $\mathcal{H}$ como logo de la página
status: To Do
assignee: []
created_date: '2026-12-09T20:55:32Z'
labels:
  - diseno
dependencies: []
priority: low
type: feature
ordinal: 33000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Hoy el logo es una «H» en cursiva serif como texto: el cuadrado .brand-mark de la cabecera (themes/hlab/layouts/_partials/header.html, main.css) y themes/hlab/static/favicon.svg (un <text> con fuente Georgia, que depende de la fuente del sistema). Se quiere usar como logo el símbolo matemático $\mathcal{H}$ (la H caligráfica de las curvaturas medias), el mismo de «$\mathcal{H}$-Workshop». Pasos: generar el símbolo con LaTeX (pdflatex/xelatex/lualatex y dvisvgm están instalados) como PDF; decidir si se convierte a SVG (con los trazos como path, sin depender de fuentes) para usarlo como imagen o máscara CSS (un SVG de un solo color se puede pintar con var(--accent) y funciona en modo claro y oscuro, como las máscaras de icons.css) o si es mejor dejarlo como fichero .pdf (el navegador no lo usa como imagen de página ni como favicon, así que el PDF sería solo la fuente del dibujo). Recomendación previa a validar: conservar el PDF/.tex como fuente en tools/ y publicar el SVG (path) tanto para el logo de la cabecera como para el favicon. Sitios que lo usan y habría que revisar: cabecera (.brand-mark), favicon.svg y la imagen Open Graph (tools/make-og-image.py, static/img/og-default.png), y el logo del JSON-LD (_partials/jsonld.html usa favicon.svg).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se genera el símbolo con LaTeX (fuente .tex y PDF) guardados en tools/
- [ ] #2 Se decide y se documenta si se publica como SVG (path, incrustado o como máscara CSS) o como PDF, con la razón
- [ ] #3 El logo de la cabecera usa el símbolo y se ve bien en modo claro y oscuro, escritorio y móvil, y en Safari
- [ ] #4 El favicon y la imagen Open Graph por defecto usan el mismo símbolo
- [ ] #5 README.md y CLAUDE.md documentan cómo regenerar el logo
<!-- AC:END -->
