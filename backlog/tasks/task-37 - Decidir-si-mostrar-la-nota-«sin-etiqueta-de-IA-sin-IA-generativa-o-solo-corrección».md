---
id: TASK-37
title: >-
  Decidir si mostrar la nota «sin etiqueta de IA = sin IA generativa o solo
  corrección»
status: To Do
assignee: []
created_date: '2026-12-15T18:18:18Z'
labels:
  - contenido
  - diseño
dependencies: []
priority: low
type: enhancement
ordinal: 41000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Con el cambio a tres niveles de IA (data/ai_usage.toml, igual que en la página personal lykeion), corregir ortografía y estilo ya no es un nivel y esas entradas no llevan etiqueta «AI: n/3». Sin una explicación visible, una entrada sin etiqueta puede leerse como «no declarado» en lugar de «sin IA generativa o solo para corregir». En lykeion se resuelve con una frase fija en el pie del blog (clave `note` de data/ai_usage.toml, mostrada en layouts/partials/footer-blog.html bajo el título «Use of AI»): «Posts without an AI label were written without generative AI, or used it only for proofreading.» En este sitio se copiaron los niveles pero no la frase, porque no existe un pie específico del blog (el pie global es footer.html y las entradas terminan en «Share this article» y el paginador anterior/siguiente). Hay que decidir si se muestra y dónde: (a) en el pie global del sitio; (b) en el final de cada entrada, junto a «Share this article» o a su licencia; (c) en la página del listado del blog; (d) en una página de política de uso de IA enlazada desde el badge; (e) no mostrarla. Considerar que la frase solo tiene sentido para entradas del blog y de la galería, que las entradas de ejemplo en borrador aún no son reales, y que el texto debe ser veraz para este grupo (¿se admite que algunas entradas usen IA sin declarar nivel?). Si se muestra, tomar el texto de la clave `note` de data/ai_usage.toml (editable sin tocar plantillas) y reflejar la decisión en README, CLAUDE.md y PORTING.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Se decide si se muestra la nota y dónde (opciones a–e), con una recomendación y el visto bueno del usuario
- [ ] #2 El texto de la nota se revisa y se guarda en data/ai_usage.toml (clave note) si se muestra
- [ ] #3 Las plantillas muestran la nota solo cuando existe la clave note y no en páginas sin entradas con IA
- [ ] #4 La decisión queda documentada en el README, CLAUDE.md y PORTING.md
<!-- AC:END -->
