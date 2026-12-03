---
id: TASK-14
title: >-
  Eliminar «Where to find us» de la portada y mover «Upcoming activities» bajo
  «Latest news»
status: Done
assignee: []
created_date: '2026-12-03T15:08:23Z'
updated_date: '2026-12-03T15:13:56Z'
labels:
  - enhancement
dependencies: []
priority: low
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
La sección «Where to find us» de la portada solo muestra las dos sedes (UGR y UJA), no ofrece contacto real (no hay email ni formulario) y la dirección es fácil de encontrar; además los miembros pertenecen a otras instituciones. Decisión: eliminarla (opción 3). Los próximos eventos pasan a una tarjeta «Upcoming activities» en la cabecera, bajo «Latest news».
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se elimina la sección «Where to find us» (#contact) de la portada y su entrada del submenú
- [x] #2 Se elimina params.contact de hugo.toml y los estilos CSS que queden sin uso
- [x] #3 Los próximos eventos se muestran con el título «Upcoming activities» en la cabecera, bajo «Latest news», con estilo similar
- [x] #4 Si no hay próximos eventos o noticias recientes, la cabecera se muestra bien (sin tarjetas vacías)
- [x] #5 Comprobado en escritorio y móvil, claro y oscuro; README.md y CLAUDE.md actualizados
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Además: lista de instituciones de los miembros actuales (sin repetir, generada de members.toml) bajo el texto de presentación. Nueva plantilla activity-mini.html. Probado con --clock 2026-03-01 (hoy no hay eventos futuros) en escritorio; móvil y modo oscuro sin revisar en navegador.

Pie de página (About) con la lista de instituciones vía fn/member-institutions.html. Móvil y modo oscuro comprobados por la persona usuaria.
<!-- SECTION:NOTES:END -->
