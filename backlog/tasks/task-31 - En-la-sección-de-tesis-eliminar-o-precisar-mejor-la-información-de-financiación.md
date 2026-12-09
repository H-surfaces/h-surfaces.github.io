---
id: TASK-31
title: >-
  En la sección de tesis, eliminar o precisar mejor la información de
  financiación
status: Done
assignee: []
created_date: '2026-12-09T21:08:39Z'
updated_date: '2026-12-09T21:22:39Z'
labels:
  - contenido
  - tesis
dependencies: []
priority: low
type: enhancement
ordinal: 35000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Cada tesis de la sección Theses (data/theses.toml, themes/hlab/layouts/_partials/thesis-item.html) muestra una línea «Funded by: <código del proyecto>» construida con el campo `projects` (hoy las 4 tesis tienen uno: PID2025-174972NB-I00, PID2022-142559NB-I00 (dos) y PID2019-111531GA-I00). Esa línea afirma que el proyecto financió la tesis, y puede no ser exacto: un proyecto de investigación normalmente no financia una tesis (la financia un contrato predoctoral, una beca o un programa FPI/FPU/JdC), sino que la tesis se desarrolla en su marco o está vinculada a él. Hay que decidir si se elimina la información o se precisa. Opciones a comparar: (a) eliminarla (quitar el bloque de la plantilla y el campo `projects`); (b) mantener el vínculo pero con otro texto más neutro, p. ej. «Related project» / «Developed within project»; (c) añadir un campo propio de financiación (p. ej. `funding` o `scholarship`, con la entidad y la referencia del contrato o de la beca, por ejemplo «FPI contract PRE2020-…») además del proyecto, y mostrar solo lo que se conoce. Revisar también: el comentario de cabecera de data/theses.toml («Project codes that funded the thesis»), que el README (sección Tesis) dice aún que los datos «son de ejemplo» aunque ya son reales (TASK-1.1), y si el JSON-LD o los microformats usan el campo (las tesis no llevan microformats por decisión previa). Datos a confirmar por la persona usuaria para cada tesis: ¿tiene contrato o beca propios? ¿de qué entidad y con qué referencia?
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se decide si se elimina la información de financiación de las tesis, se reformula como vínculo con el proyecto o se añade un campo propio de financiación
- [x] #2 La plantilla y data/theses.toml reflejan la decisión, sin afirmar una financiación que no se conoce con certeza
- [x] #3 Los datos de cada una de las 4 tesis se revisan con la persona usuaria
- [x] #4 La cabecera de data/theses.toml y la sección Tesis del README (incluida la frase sobre datos de ejemplo) se actualizan
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: decisión del usuario: quitar «Funded by» pero mantener `projects` para indicar que la tesis se desarrolló dentro de uno o varios proyectos, y añadir un campo `funding`. Implementado: thesis-item.html muestra «Developed within project(s): <código>» (enlace) y, si existe, «Funding: …» (Markdown en línea); CSS .thesis-funding; cabecera de data/theses.toml y sección Tesis del README actualizadas (ya no dicen que los datos sean de ejemplo). Verificado: compila sin avisos y el campo funding se renderiza (probado con un valor temporal, revertido). Pendiente #3: confirmar con el usuario el campo funding de cada una de las 4 tesis (hoy ninguna lo lleva).

2026-12-09: el usuario añade funding a 3 de las 4 tesis (Santiago: Acción 10 del Plan Propio de la UJA; Del Prete: Università dell'Aquila; Castro Infantes: FPU, Ministerio de Ciencia, Innovación y Universidades). Paula Carretero (en curso) sin funding por ahora. Compila sin avisos y se muestran en /theses/. Pendiente: dato de Paula Carretero y revisar los códigos de projects (fechas de Del Prete y Carretero).

2026-12-09: el usuario da por revisadas las tesis; la de Paula Carretero queda sin funding hasta que haya dato (el campo es opcional y no se muestra vacío).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
En Theses, la línea «Funded by» pasa a «Developed within project(s)», que mantiene `projects` sin afirmar financiación, y se añade el campo opcional `funding` (Markdown en línea, mostrado como «Funding»). El usuario ha rellenado funding en 3 de las 4 tesis; la cuarta (en curso) queda sin dato. Documentado en la cabecera de data/theses.toml, el README y CLAUDE.md; compilación sin avisos.
<!-- SECTION:FINAL_SUMMARY:END -->
