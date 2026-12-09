---
id: TASK-31
title: >-
  En la sección de tesis, eliminar o precisar mejor la información de
  financiación
status: To Do
assignee: []
created_date: '2026-12-09T21:08:39Z'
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
- [ ] #1 Se decide si se elimina la información de financiación de las tesis, se reformula como vínculo con el proyecto o se añade un campo propio de financiación
- [ ] #2 La plantilla y data/theses.toml reflejan la decisión, sin afirmar una financiación que no se conoce con certeza
- [ ] #3 Los datos de cada una de las 4 tesis se revisan con la persona usuaria
- [ ] #4 La cabecera de data/theses.toml y la sección Tesis del README (incluida la frase sobre datos de ejemplo) se actualizan
<!-- AC:END -->
