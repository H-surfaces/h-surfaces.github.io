---
id: TASK-28
title: >-
  Logos de financiación, un solo logo en el pie y logos por proyecto en su
  página
status: Done
assignee: []
created_date: '2026-12-09T15:16:31Z'
updated_date: '2026-12-09T20:44:54Z'
labels:
  - config
dependencies: []
priority: low
ordinal: 32000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
En el pie de todas las páginas, la sección «Funding bodies» (params.funders en hugo.toml, plantilla themes/hlab/layouts/_partials/footer.html) muestra hoy cuatro logos: Ministerio de Ciencia, Innovación y Universidades (img/logos/MICINN.jpg), Agencia Estatal de Investigación (img/logos/MCINN-AEI.jpg), Junta de Andalucía (img/logos/JdA-economia-trans.png) y Unión Europea – FEDER (img/logos/FEDER.jpg). Se quiere dejar solo el primero del ministerio (MICINN.jpg): eliminar de hugo.toml las entradas de la Junta de Andalucía y de la Unión Europea, y del ministerio la segunda (Agencia Estatal de Investigación, MCINN-AEI.jpg). Comprobaciones: que el pie siga bien con un solo logo (alineación, espacio, escritorio y móvil, claro y oscuro) y si conviene cambiar el título «Funding bodies» (singular, «Funded by» o similar) cuando solo hay un organismo; que ningún otro sitio dependa de esas entradas (la ficha del proyecto pid2019-111531ga-i00 usa su propio logo img/logos/MCINN-AEI-gris.jpg, que no se toca); y decidir si los ficheros de logo sin uso se archivan o se dejan en static/img/logos (los que quedan sin referencia: MCINN-AEI.jpg, JdA-economia-trans.png y FEDER.jpg; los demás de esa carpeta ya estaban sin usar). Atención por si la financiación del proyecto exige citar a la AEI, la Junta de Andalucía o el FEDER en la web: comprobar las condiciones de la convocatoria antes de quitarlos.

Segunda parte: cada proyecto tiene sus propias entidades financiadoras, así que su logo debe guardarse y mostrarse en la página del proyecto, no en el pie común. Los datos ya existen: cada ficha de content/projects/*.md declara `[[financialSupport]]` con institution, acronym, url y logo (p. ej. img/logos/MICINN-gris.jpg o MCINN-AEI-gris.jpg, las versiones en gris), y hoy solo se usan en el listado de proyectos (mini-logos de projects/list.html) y como texto en la ficha («Funding» de projects/single.html, sin logo). Se añadirá al final de la página de cada proyecto, tras Activities, una sección «Funding bodies» con el logotipo de cada entrada de financialSupport (enlazado a su url, con alt = institution), con el mismo aspecto que las tarjetas. Hay que revisar: que las tres fichas existentes (PID2025-174972NB-I00, pid2022-142559nb-i00, pid2019-111531ga-i00) tengan todos sus financiadores completos (p. ej. si un proyecto está cofinanciado por la AEI, la Junta o el FEDER, añadirlos a su financialSupport con su logo) y que, si no hay financialSupport, la sección no aparezca; el logo en gris y la versión en color (¿cuál se usa en la ficha?, el modo oscuro y el tamaño); el enlace de la sección en el menú de la página del proyecto («Sections of this page») si procede; y documentar en README.md (campo financialSupport) y CLAUDE.md.

Tercera parte: en la página principal, la sección «Funding bodies» (el bloque del pie) debe mostrar el logo o los logos del proyecto que esté activo, calculados a partir del `[[financialSupport]]` de su ficha, en lugar de una lista fija en hugo.toml. «Activo» = la fecha de hoy está entre startDate y endDate del proyecto (la misma lógica que la etiqueta «Ongoing» de projects/list.html); si hay varios proyectos activos, se muestran los logos de todos sin repetir (uniq por institution o logo); si no hay ninguno, se puede usar como respaldo el proyecto destacado de params.hero.project o no mostrar la sección. Con esto la lista params.funders de hugo.toml deja de ser necesaria en la portada: hay que decidir qué pasa con el pie del resto de páginas (mostrar lo mismo, mostrar solo el logo del Ministerio como pide la primera parte, o ocultarlo) y qué se hace con params.funders (eliminarla o dejarla como respaldo). Cuidado: el resultado depende de la fecha de compilación, y el workflow ya se ejecuta cada día (cron 04:15), así que la web se actualizará sola cuando un proyecto empiece o termine.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 hugo.toml solo conserva la entrada del Ministerio de Ciencia, Innovación y Universidades (MICINN.jpg) en params.funders
- [x] #2 El pie se ve bien con un solo logo en escritorio y móvil, claro y oscuro, y se decide si se cambia el título «Funding bodies»
- [x] #3 No hay referencias rotas a los logos eliminados y la ficha del proyecto pid2019-111531ga-i00 sigue mostrando su logo
- [x] #4 Se comprueba que las condiciones de la financiación no exigen mostrar los logos retirados
- [x] #5 Se decide qué hacer con los ficheros de logo sin uso (dejarlos o moverlos a un archivo)
- [x] #6 Al final de la página de cada proyecto hay una sección «Funding bodies» con el logotipo (enlazado a su url y con alt) de cada entrada de financialSupport; sin financialSupport no aparece
- [x] #7 Las fichas de los tres proyectos tienen en financialSupport todas sus entidades financiadoras con logo (se añaden las que falten: AEI, Junta de Andalucía, FEDER...)
- [x] #8 La sección nueva se ve bien en escritorio y móvil, claro y oscuro, y se decide si aparece en el menú «Sections of this page»; README.md y CLAUDE.md documentan el campo
- [x] #9 La sección «Funding bodies» de la portada muestra los logos (sin repetir) del proyecto o proyectos activos hoy (startDate ≤ hoy ≤ endDate) leídos de su financialSupport; se define el respaldo si no hay ninguno activo
- [x] #10 Se decide qué muestra el pie en el resto de páginas y si params.funders de hugo.toml se elimina o queda como respaldo; la documentación (README.md y CLAUDE.md) lo refleja
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Parcial fn/active-funders.html: logos (sin repetir) de financialSupport de los proyectos activos hoy (startDate <= hoy <= endDate); respaldo: params.hero.project.
2. Pie (footer.html) usa ese parcial en todas las páginas; se elimina params.funders de hugo.toml. Se decide el título según el número de logos.
3. Campo opcional logoColor en financialSupport (color para pie y ficha; logo gris sigue en listados).
4. Sección «Funding bodies» al final de la ficha del proyecto (tras Activities), enlazada a url, alt = institution, solo si hay financialSupport; entrada en el menú de la página si procede.
5. Datos: logoColor en los 3 proyectos; solo Ministerio como financiador (decisión del usuario; #4 lo confirma el usuario).
6. README y CLAUDE.md; verificar en navegador (escritorio/móvil, claro/oscuro), compilar sin avisos.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09: implementado (partes 2 y 3, y la 1 resuelta por la 3). fn/active-funders.html calcula el pie «Funded by» (proyectos activos hoy; respaldo params.hero.project); se elimina params.funders; campo logoColor en financialSupport (color en pie y ficha, gris en listados); sección «Funding bodies» al final de la ficha (panel blanco), sin entrada en el menú de la página. Solo el Ministerio como financiador (decisión del usuario). Verificado: hugo compila sin avisos; en el navegador, ficha en escritorio y móvil con modo oscuro, pie con un logo; pid2019 muestra MCINN-AEI.jpg. Pendiente: #1 (superado: ya no hay params.funders; decidir si se da por cumplido), #4 (el usuario debe confirmar que la convocatoria no exige AEI/Junta/FEDER), #5 (MCINN-AEI.jpg sigue en uso por pid2019; JdA-economia-trans.png y FEDER.jpg sin uso, se dejan en static/img/logos).

2026-12-09: el usuario confirma #4 (la financiación no exige mostrar los logos de AEI, Junta o FEDER), decide #5 (se dejan todos los logos en static/img/logos) y da por cumplido #1 (params.funders sustituido por el pie calculado).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
El pie «Funded by» se calcula a partir de los proyectos activos hoy (respaldo: params.hero.project) y params.funders desaparece; los financiadores de cada proyecto (financialSupport, con logo gris y logoColor) se muestran en una sección «Funding bodies» al final de su ficha. Solo figura el Ministerio, con la conformidad del usuario sobre AEI/Junta/FEDER. Verificado con compilación sin avisos y en navegador (escritorio y móvil, claro y oscuro). Documentado en README y CLAUDE.md. Los logos sin uso se conservan.
<!-- SECTION:FINAL_SUMMARY:END -->
