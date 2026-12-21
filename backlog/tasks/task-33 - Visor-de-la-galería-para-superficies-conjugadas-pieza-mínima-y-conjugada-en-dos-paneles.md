---
id: TASK-33
title: >-
  Visor de la galería para superficies conjugadas (pieza mínima y conjugada, en
  dos paneles)
status: Done
assignee: []
created_date: '2026-12-11T12:07:13Z'
updated_date: '2026-12-21T19:34:29Z'
labels:
  - feature
dependencies: []
priority: medium
ordinal: 37000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Nuevo modo del visor 3D de la galería (tools/obj-viewer/viewer.src.js, empaquetado con tools/build-viewer.sh en themes/hlab/assets/js/obj-viewer.min.js; shortcode themes/hlab/layouts/_shortcodes/obj.html) pensado para la conjugación de superficies mínimas (Plateau conjugado): una superficie mínima y su conjugada se muestran juntas, cada una en su panel. Hoy el visor muestra un único modelo, con una pieza fundamental opcional (role = «piece») y un grupo de simetrías declarado en [symmetry] (ver README.md, sección «Simetrías», y los ejemplos content/gallery/schwarz-p-s2xr y catenoid-wedge).

Requisitos funcionales.
1) Entrada: dos ficheros OBJ, la pieza mínima y su pieza conjugada, más las simetrías que se aplican a cada una. Se propone un tipo de fichero o un rol nuevo en el frontmatter (por ejemplo role = «piece» con pair = «minimal» y pair = «conjugate», o una tabla [conjugate] con minimal = «...obj» y conjugate = «...obj») y que el shortcode lo detecte para activar el modo de dos paneles.
2) Dos paneles lado a lado (apilados en móvil): la pieza mínima a un lado y la conjugada al otro, cada uno con su propia cámara. Hay que decidir si las cámaras van enlazadas (un solo gesto de rotación y zoom mueve ambas) o independientes, y ofrecer el control para cambiar entre ambas; el panel de opciones es común (cortes, apariencia, imagen PNG, color por curvatura H/K si procede), y la captura de imagen debe poder sacar los dos paneles juntos.
3) Correspondencia por colores en el borde: el borde de cada pieza se colorea por tramos de modo que las curvas del mismo color se correspondan por la conjugación (una geodésica o curva de simetría de la mínima corresponde a la curva homóloga de la conjugada: p. ej. una curva plana de simetría (reflexión) en una pieza corresponde a una geodésica de la otra y viceversa). El color debe asociarse a cada arco de borde, no a la cara. Hay que decidir cómo se declara la correspondencia: (a) los dos OBJ llevan los arcos de borde etiquetados con el mismo identificador (grupos o líneas g/o/l del OBJ o un índice por segmento), y el visor colorea el arco con el color del identificador; o (b) un fichero de metadatos o una tabla [[conjugate.edge]] en el frontmatter con pares de arcos (índices de vértices o rangos) y un color o etiqueta. Con una paleta distinguible (también para daltonismo) y una leyenda opcional.
4) Simetrías en correspondencia: los grupos de simetrías de cada panel se declaran con el formato [symmetry] actual, pero los generadores de ambos deben corresponderse uno a uno. Propuesta: dos listas, [[symmetry.minimal.generator]] y [[symmetry.conjugate.generator]] (o [symmetry] para la mínima y [conjugate.symmetry] para la conjugada), con la misma longitud y en el mismo orden: el generador i de la mínima corresponde al generador i de la conjugada (por ejemplo, una reflexión en un plano en la mínima corresponde a una rotación de π respecto de una recta en la conjugada). El visor valida que ambas listas tengan la misma longitud y usa una sola casilla por pareja en «Symmetries» (activa el generador i en los dos paneles a la vez), con la etiqueta de cada uno. Esto hay que documentarlo con claridad en README.md y en el frontmatter de ejemplo (comentario junto a las listas): el orden es el que establece la correspondencia.
5) Compatibilidad: el modo de un panel actual no cambia; las entradas existentes siguen funcionando sin tocar su frontmatter. Una entrada de ejemplo (puede ser ficticia y en draft) que use el modo conjugado, por ejemplo el helicoide y el catenoide, que son conjugados, o el catenoide y el helicoide con sus simetrías; sirve como prueba y documentación.

Aspectos técnicos a evaluar. Reutilizar la lógica existente de generación del grupo (máx. 512 elementos), soldadura de vértices y sombreado, instanciándola dos veces; un renderizador o dos (un solo WebGLRenderer con scissor/viewport dividido evita dos contextos y facilita capturar el PNG con ambos paneles); tamaño y rendimiento con dos mallas (cuidado con los ficheros grandes, ya hay avisos de tamaño en TASK de ficheros de galería); el borde coloreado como líneas (LineSegments) por arco sobre la malla, compatible con «solo borde»; el modo oscuro y la accesibilidad (alt/descripción, controles con teclado, la leyenda como texto); documentación de cómo preparar los OBJ (cómo etiquetar los arcos) y, si ayuda, un pequeño script en tools/ que genere la correspondencia a partir de una parametrización. Dependencias: el empaquetado del visor necesita node (tools/build-viewer.sh), y hay que reconstruir y versionar obj-viewer.min.js. Relacionada con TASK-1.3 (entradas de galería reales) y con TASK-25 (las entradas de ejemplo están en draft).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Se define y documenta el formato de entrada: dos ficheros OBJ (mínima y conjugada), cómo se etiquetan o declaran los arcos de borde en correspondencia y cómo se declaran las simetrías de cada pieza
- [x] #2 El visor muestra dos paneles (lado a lado, apilados en móvil) con la pieza mínima y la conjugada, con cámaras enlazadas o independientes según se decida, y un panel de opciones común
- [x] #3 Los arcos del borde se colorean de forma que las curvas del mismo color se corresponden por la conjugación, con una paleta distinguible (también para daltonismo) y leyenda opcional
- [x] #4 Las simetrías de las dos piezas se declaran en listas con el mismo orden y longitud; el visor valida que coincidan y aplica la pareja i en ambos paneles con una sola casilla; el orden está documentado en README.md y en el frontmatter de ejemplo
- [x] #5 Una entrada de ejemplo (p. ej. helicoide y catenoide) demuestra el modo conjugado, en draft si es ficticia
- [x] #6 El modo de un solo panel y las entradas existentes siguen funcionando sin cambios; el PNG exportado puede incluir los dos paneles
- [x] #7 obj-viewer.min.js se reconstruye con tools/build-viewer.sh y se versiona; el visor se prueba en claro y oscuro, escritorio y móvil, Safari y Chrome, y el README.md y CLAUDE.md documentan el modo nuevo
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Decisiones (usuario, 2026-12-21): arcos = polilíneas 'l' con grupo 'g nombre' en los dos OBJ + etiquetas opcionales en frontmatter [[conjugate.arc]]; simetrías = pares en una sola tabla ([[symmetry.generator]] con minimal={..} y conjugate={..}); cámaras enlazadas por defecto con casilla; arquitectura = dos vistas (dos canvas/cámaras) con panel común, PNG compuesto con drawImage.
2. Refactor de viewer.src.js: parseOBJ lee g/o y l (arcos); mount() se divide en createView(); el modo de un panel no cambia.
3. Modo conjugado: dos paneles lado a lado (apilados en móvil), cámaras enlazadas, secciones del panel (simetrías, cortes, apariencia, imagen) aplicadas a las dos vistas; sin 'Colour by function' en este modo.
4. Arcos coloreados (paleta Okabe-Ito) + leyenda; simetrías aplicadas también a los arcos.
5. Script tools/make-conjugate-example.py (catenoide/helicoide con parametrización común) y entrada de ejemplo en draft.
6. Shortcode obj.html, README y CLAUDE.md; reconstruir obj-viewer.min.js con tools/build-viewer.sh; verificar en navegador (claro/oscuro, móvil).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado: createView() (una vista = canvas+cámara+controles) y mount() con modo conjugado; parseOBJ lee g/l (arcos); simetrías en pares (minimal/conjugate); cámaras enlazadas; PNG compuesto; ejemplo content/gallery/helicoid-catenoid (draft) + tools/make-conjugate-example.py. Verificado en Chrome del panel (claro/oscuro, móvil) y regresión en catenoid-wedge. Pendiente: probar en Safari (AC 7) y que la persona usuaria dé el visto bueno.

Safari verificado por el usuario (2026-12-21).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Modo conjugado del visor 3D: dos vistas independientes (canvas, cámara y controles propios) con un único panel Options; cámaras enlazadas con botón «Link cameras»; arcos del borde como polilíneas «l» con «g nombre» en los OBJ, coloreados por nombre (Okabe-Ito) con leyenda bajo los paneles; simetrías en pares (minimal/conjugate en cada generador); PNG compuesto; sin «Colour by function» en este modo. Ejemplo en borrador content/gallery/helicoid-catenoid generado con tools/make-conjugate-example.py. Documentado en README.md y CLAUDE.md; obj-viewer.min.js reconstruido. Verificado en el navegador del panel (claro/oscuro, escritorio/móvil, regresión en un panel) y en Safari por el usuario. Seguimiento: TASK-38 (fórmulas KaTeX en las etiquetas).
<!-- SECTION:FINAL_SUMMARY:END -->
