---
id: TASK-29
title: Usar el símbolo $\mathcal{H}$ como logo de la página
status: Done
assignee: []
created_date: '2026-12-09T20:55:32Z'
updated_date: '2026-12-09T21:03:23Z'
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
- [x] #1 Se genera el símbolo con LaTeX (fuente .tex y PDF) guardados en tools/
- [x] #2 Se decide y se documenta si se publica como SVG (path, incrustado o como máscara CSS) o como PDF, con la razón
- [x] #3 El logo de la cabecera usa el símbolo y se ve bien en modo claro y oscuro, escritorio y móvil, y en Safari
- [x] #4 El favicon y la imagen Open Graph por defecto usan el mismo símbolo
- [x] #5 README.md y CLAUDE.md documentan cómo regenerar el logo
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. tools/logo/logo.tex con $\mathcal{H}$; script tools/make-logo.sh: pdflatex -> logo.pdf (fuente) y latex + dvisvgm --no-fonts -> SVG con trazos como path.
2. Comparar SVG (máscara CSS pintada con var(--accent)) frente a PDF y decidir.
3. Cabecera (.brand-mark), favicon.svg y og-default.png (make-og-image.py) con el mismo símbolo.
4. Verificar claro/oscuro, escritorio/móvil.
5. README y CLAUDE.md.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: tools/logo/logo.tex y tools/make-logo.sh (pdflatex + latex/dvisvgm) generan logo.pdf, img/logo-h.svg (un path, ~2 KB) y favicon.svg. Decisión: se publica SVG (path) como fichero aparte y no PDF (el navegador no usa PDF como imagen, máscara ni favicon) ni incrustado en el CSS (se cachea y no engorda main.css); el PDF queda como fuente. Cabecera: .brand-mark::before con máscara y currentColor (claro/oscuro). Open Graph regenerado con el logo sobre el título. Verificado en navegador: escritorio, móvil y oscuro; compila sin avisos. Pendiente #3: Safari.

2026-12-09: el usuario confirma que se ve correctamente en Safari (#3).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
El logo es el símbolo \mathcal{H} compuesto con LaTeX (tools/logo/logo.tex, tools/make-logo.sh). Se publica como SVG de un solo path (no PDF: el navegador no lo usa como imagen, máscara ni favicon), como fichero aparte. La cabecera lo pinta como máscara (claro/oscuro); el favicon, el logo del JSON-LD y la imagen Open Graph usan el mismo símbolo. Verificado en escritorio, móvil, oscuro y Safari; compilación sin avisos; documentado en README y CLAUDE.md.
<!-- SECTION:FINAL_SUMMARY:END -->
