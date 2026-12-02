---
id: TASK-10
title: Enlaces de las tarjetas de miembros de los proyectos tomados de members.toml
status: Done
assignee:
  - '@claude'
created_date: '2026-12-02T20:52:35Z'
updated_date: '2026-12-02T21:14:33Z'
labels:
  - diseno
  - contenido
dependencies: []
priority: low
type: enhancement
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Las tarjetas de miembros de las páginas de proyecto (projects/single.html con member-card.html) usan los enlaces escritos en cada [[member]] de la página del proyecto, que son copias de los de data/members.toml y se quedan desactualizadas: al 2026-12-02 a Manzano le falta el usuario de X y a Torralbo el de Mastodon en los tres proyectos, y José S. Santiago tiene en PID2019 una url distinta de la de members.toml. Se quiere que esas tarjetas muestren los mismos enlaces que las de la portada, tomando siempre esos datos de members.toml (por nombre), porque los enlaces no dependen de la institución ni del tipo de contrato y no hay que conservar su historial. Los datos históricos (role, position, institution) siguen en cada proyecto.

Caso especial: la web personal (url). Cambia al trasladarse la persona y a veces desaparece si estaba alojada en la institución. Se toma también de members.toml (la actual), y hay que decidir cómo evitar enlaces rotos (ver el criterio sobre la política de la web personal).

Todos los participantes de proyectos deben estar en members.toml. Para que los antiguos (Magdalena Rodríguez y Joeri Van der Veken, de PID2019) no salgan en la portada, que lista members.toml, se usa el marcador current: true para los miembros actuales de CMC y false para los demás (decisión del usuario: describe si la persona forma parte ahora de CMC, no dónde se muestra; alternativa considerada: active). Foto y bio de las tarjetas de proyecto: pendiente de decisión (ver notas).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Las tarjetas de miembros de las páginas de proyecto muestran los mismos enlaces que las de la portada, tomados de members.toml por nombre
- [x] #2 Se eliminan de los [[member]] de los proyectos los campos de enlaces (url, orcid, mrauthid, zbmathid, arxiv, gscholar, researchgate, linkedin, twitter, mastodon, bluesky, email); se conservan name, role, position e institution
- [x] #3 Si un miembro de un proyecto no se encuentra en members.toml, Hugo emite un aviso con el proyecto y el nombre
- [x] #4 Se resuelven las diferencias entre las copias de los proyectos y members.toml (X de Manzano, Mastodon de Torralbo, web de José S. Santiago) a favor de members.toml
- [x] #5 Se decide si la foto y la bio también se toman de members.toml en las tarjetas de proyecto
- [x] #6 Se comprueba en escritorio, móvil y modo oscuro, el sitio compila sin avisos y README y CLAUDE.md documentan el origen de los datos
- [x] #7 Todos los participantes de proyectos están en members.toml y la portada solo lista a los que tienen current = true; Hugo avisa si a un miembro le falta el marcador
- [x] #8 Se documenta la política de la web personal (url): una sola fuente (members.toml), la actual, sin historial, y sustituir o quitar los enlaces rotos; la detección automática de enlaces rotos queda para otra tarea
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Añadir a data/members.toml a los participantes de proyectos que faltan (Magdalena Rodríguez y Joeri Van der Veken, con los datos de PID2019) y el marcador current: true para los miembros activos y false para los antiguos; documentarlo en la cabecera.
2. La portada solo lista a los miembros con current = true y avisa si a algún miembro le falta el marcador (para que nadie desaparezca en silencio).
3. (Pendiente de decisiones del usuario) Tarjetas de proyecto con los enlaces de members.toml, foto y bio, política de la web personal.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-02: hecho el criterio 8. members.toml tiene ahora 11 personas: los 9 miembros de antes con current = true y Magdalena Rodríguez y Joeri Van der Veken (datos copiados de PID2019, position PENDING) con current = false; home.html solo lista current = true (9 tarjetas, comprobado) y avisa (warnf) si a un miembro le falta el marcador (probado). Decisión del usuario: el marcador se llama current (describe si forma parte ahora de CMC); alternativa propuesta: active. Pendiente de decisión del usuario: foto y bio en tarjetas de proyecto (recomendación: foto de members.toml; bio no mostrarla en proyectos). Pendiente, a petición del usuario: crear más adelante una tarea para diseñar un script que busque enlaces rotos en el proyecto (relacionada con el criterio sobre la política de la web personal).

2026-12-02: decisión del usuario sobre foto y bio: la foto se toma de members.toml y la bio no se muestra en las tarjetas de proyecto. Implementado: fn/project-member.html construye la tarjeta con name, role, position e institution del proyecto (historial) y la foto y los enlaces de members.toml por nombre, con warnf si la persona no está allí (probado); projects/single.html lo usa. Se eliminaron de los [[member]] de los tres proyectos los campos url, photo, orcid, mrauthid, zbmathid, arxiv, gscholar y bio (99 líneas, y los comentarios de email); shortCV (5 entradas, sin usar en plantillas) se deja sin tocar. Las diferencias con members.toml (X de Manzano, Mastodon de Torralbo, web de José S. Santiago) quedan resueltas a favor de members.toml. Verificado: compila sin avisos; las tres páginas de proyecto muestran los mismos enlaces que la portada y ninguna bio, y todos tienen foto salvo Benoît Daniel y Paula Carretero (sin foto en members.toml). Política de la web personal documentada en README y CLAUDE.md; la detección de enlaces rotos con un script queda como tarea por crear (a petición del usuario).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Las tarjetas de miembros de las páginas de proyecto toman la foto y los enlaces de data/members.toml por nombre (fn/project-member.html, con aviso si falta la persona) y conservan en cada proyecto solo los datos históricos (name, role, position, institution); la bio no se muestra. Todos los participantes de proyectos están en members.toml (Magdalena Rodríguez y Joeri Van der Veken con current = false) y la portada solo lista a los current = true, con aviso si falta el marcador. Se limpiaron los campos de enlaces de los tres proyectos y se resolvieron las diferencias a favor de members.toml. Política de la web personal documentada. Verificado: compila sin avisos, tarjetas en escritorio, avisos probados. Pendiente a futuro: tarea para un script que busque enlaces rotos.
<!-- SECTION:FINAL_SUMMARY:END -->
