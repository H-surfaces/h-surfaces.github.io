# Web del grupo «H-surfaces» (Hugo)

Sitio estático generado con [Hugo](https://gohugo.io) (≥ 0.169) y un tema propio, `hlab`
(`themes/hlab`). Estilo formal: Source Serif 4 para el texto y Source Sans 3 para los títulos.
**No se carga ningún recurso externo** (fuentes, iconos, KaTeX, JavaScript de terceros): todo está en el
repositorio, y las fórmulas se renderizan en el servidor.

## Cómo trabajar

```bash
hugo server --renderToMemory --disableFastRender   # vista previa en http://localhost:1313
hugo --gc --minify                                             # construye el sitio en public/
```

* La configuración de la vista previa está en `.claude/launch.json`. `--renderToMemory` es necesario
  en Hugo 0.169+: sin él el servidor sirve lo que haya en `public/` y se desincroniza al construir a mano.
* El servidor a veces **no detecta cambios en plantillas, CSS o ficheros nuevos**. Si algo no se ve
  reflejado, reinicia el servidor y recarga la página.
* **`baseURL`**: `hugo.toml` lleva `http://localhost:1313/` (solo para `hugo server`) y `config/production/hugo.toml` la URL de
  GitHub Pages, que usa `hugo` al compilar (RSS, etiquetas canónicas y sitemap). `public/` se regenera entero
  (`rm -rf public; hugo --gc --minify`) y no se sube al repositorio.
* En TOML, **todas las claves sueltas deben ir antes de las tablas** (`[event]`, `[author]`,
  `[[file]]`…). Las entradas con fecha futura no se publican.

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Textos generales, menú, hero, logos de financiadores | `hugo.toml` |
| Miembros de la portada (foto, bio, institución, enlaces) | `data/members.toml` |
| Publicaciones (artículos, actas, preprints) | `data/publications.toml` |
| Tesis doctorales | `data/theses.toml` |
| Niveles de uso de IA (textos del indicador) | `data/ai_usage.toml` |
| Colores por tipo de actividad / categoría | `data/type_colors.toml` |
| Tipos de fichero de la galería | `data/surface_files.toml` |
| Actividades | `content/activities/*.md` |
| Proyectos | `content/projects/*.md` |
| Noticias | `content/news/*.md` |
| Entradas del blog | `content/blog/*.md` |
| Galería de superficies | `content/gallery/<nombre>/index.md` + ficheros |
| Imágenes (personas, logos, actividades) | `static/img/…` |

Plantillas de creación (`hugo new …`): `themes/hlab/archetypes/` (actividades, noticias, blog, galería).

## Portada

Secciones: presentación (`[params.hero]`, con noticias recientes a la derecha si las hay), miembros,
últimas actividades y últimas publicaciones. En la cabecera, bajo «Latest news», una tarjeta «Upcoming activities» con los próximos eventos (hasta 3).

* `params.newsMaxAgeDays` (90): las noticias más antiguas desaparecen de la portada.
* Submenú de la portada: «About» (bloque inicial) y «News» (noticias y próximos eventos), este último solo por debajo de 1000 px, donde ese bloque
  queda apilado bajo «About»; se omite si no hay noticias recientes ni eventos próximos.
* `params.latestActivities` (3): actividades pasadas en «Latest activities».
* `params.latestPublications` (5): total de entradas en «Latest publications». **Siempre se listan todos
  los preprints** y el resto de plazas se rellena con lo publicado, del año más reciente al más antiguo.
* Botones «View all activities / publications» al final de cada sección.
* Bajo el texto de presentación y en el «About» del pie se lista, sin repetir, la institución de los miembros con `current = true` de `data/members.toml` (se mantiene sola).
* `params.about` (pie de página). No hay sección de contacto: se eliminó por no ofrecer email ni formulario.

## Actividades

Un fichero por actividad en `content/activities/` (URL `/activities/<nombre>/`). **Nombre del fichero:**
`año-tipo-autor-lugar[-detalle].md`, todo en minúsculas, sin tildes y con guiones (p. ej. `2026-talk-manzano-nancy.md`,
`2025-course-castro-manzano-jaen.md`). `año` es el de la actividad; `tipo` es el de la agrupación de la web (talk,
course, outreach, organization, seminar, attendance); `autor` es el apellido de quien la da (varios, separados por
guion); `lugar` es la ciudad en inglés (`seville`, `bucharest`); `detalle` solo se
añade si dos actividades coincidirían en los cuatro campos anteriores (`-cafe-mates`, `-enem`…). No hay campo
`external` ni autor por defecto: todas las actividades son del equipo y **el autor es obligatorio** (ver más abajo).
Campos principales:
`title`, `summary` (tarjeta), `description` (resumen destacado), `date`, `projects = ["código"]`,
`image`, y el bloque `[event]` con `name`, `acronym` (se muestra como `<abbr>` con el nombre completo en
el tooltip), `url`, `location`, `type`, `dateBegin`, `dateEnd`. **Autor obligatorio:** un `[[author]]` por persona
(`name`, `member = true`, que toma la foto y la web de `data/members.toml`, e `institution`, **obligatoria: la que tenía la
persona en el momento de la actividad**, no la actual de `members.toml`, para conservar el historial; Hugo avisa si falta) y `[file]` con `slides` / `notes`. La cabecera de la actividad muestra los autores como la del blog (foto,
nombre, institución y, con varios, pila de avatares). Si una actividad, una entrada de blog o una entrada de galería no tiene
autor, Hugo lo avisa al compilar (`the author is required`).

* El **tipo** (talk, course, conference, organization, attendance, outreach, seminar) se toma de
  `activityType`, o de las etiquetas/categorías (`outreach`…), o de `event.type`.
* Las actividades se agrupan por tipo en `/activities/` y en cada proyecto, y se vinculan a un proyecto
  por su `projectCode`.

## Proyectos

`content/projects/*.md`: `projectCode` (identificador único), `acronym`, `PR`, `budget`, `startDate`,
`endDate`, `teamInfo`, `showStats` (false oculta el panel de cifras), tablas `[[financialSupport]]` y
`[[member]]`. Cada `[[member]]` solo lleva los datos propios del proyecto, que se conservan como historial (`name`, `role`,
`position`, `institution`); la foto y los enlaces se toman de `data/members.toml` por nombre (Hugo avisa si la persona no está allí) y
la bio no se muestra en las páginas de proyecto. Cada proyecto lista automáticamente sus publicaciones y actividades.

**Financiadores** (TASK-28): cada `[[financialSupport]]` lleva `institution`, `acronym`, `url`, `logo` (versión en gris, para los mini-logos
del listado de proyectos) y `logoColor` (opcional; versión en color, que se usa en el pie y en la sección «Funding bodies» al final de la
ficha del proyecto, tras Activities; sin `financialSupport` esa sección no aparece). El bloque «Funded by» del pie (igual en todas
las páginas) **se calcula solo**: muestra, sin repetir, los logos de los proyectos activos hoy (`startDate` ≤ hoy ≤ `endDate`) y, si
no hay ninguno, los del proyecto de `params.hero.project`; si tampoco hay, no se muestra. Ya no existe `params.funders`. Como depende de la fecha
de compilación, el workflow diario (04:15) lo actualiza cuando un proyecto empieza o termina. Los logos están en `static/img/logos/`.

## Publicaciones

`data/publications.toml`: dos listas, `[[paper]]` (artículos y preprints) y `[[proceeding]]` (actas). Cada `[[paper]]` empieza por `preprint = true | false`, que indica si es un preprint (se muestra en «Preprints» y siempre en la portada) o un artículo publicado o aceptado. Campos de cada entrada:
`title` (admite LaTeX), `abstract`, `DOI`, `mrcode`, `zbl`, `toAppear`, `openAccess` /
`openAccessUrl`, `projects`, `[[…author]]` (`name`, `url`, `mathscinet`) y `[….journal]` /
`[….conference]` (`name`, `abbr`, `volume`, `number`, `year`, `pageStart`, `pageEnd`) y `[….arxiv]`
(`id`, `category`).

* En un preprint, la referencia se muestra como `arXiv:<id> [<categoría>]` con enlace a
  `https://arxiv.org/abs/<id>`; el botón «arXiv» abre también la página del artículo en arXiv (no el PDF).
* Botón **«PDF»** (siempre que haya alguna fuente), con esta prioridad: 1) el DOI (o `openAccessUrl`) si la
  entrada es de acceso abierto (`openAccess = "true"`); 2) el PDF en arXiv (`https://arxiv.org/pdf/<id>`);
  3) el campo opcional `pdf` o `url`, que solo se usa si no hay ninguno de los dos anteriores: una URL
  (`https://…`) o un fichero dentro de `static/` (`pdf/mi-articulo.pdf`). El orden de los botones es
  PDF, DOI, arXiv, MR y zbMATH.
* **Aspecto de los enlaces** (`params.publicationLinks` en `hugo.toml`): `"icons"` (por defecto) muestra PDF, DOI y
  arXiv como iconos (con su texto en el tooltip) en el mismo sitio que antes, a la derecha de la línea de la
  revista, y las listas no llevan número; MR, zbMATH y «Blog post» siguen como botones de texto. `"classic"` vuelve
  al diseño original (lista numerada con botones de texto). Las referencias de las entradas de blog y de galería
  conservan siempre el número y los botones de texto. Una copia del diseño original (plantilla, CSS e iconos) está
  en `tools/backup-classic-publications/`; se puede borrar cuando ya no haga falta.
* El icono de acceso abierto enlaza al DOI (o a `openAccessUrl`).
* **Abstract**: si la entrada tiene `abstract` (admite LaTeX), la tarjeta muestra un botón «+» (tooltip «Abstract») arriba a la derecha, a la
  derecha de «Blog post» si existe, que despliega el abstract debajo de la tarjeta (HTML nativo `<details>`, oculto por defecto, sin
  JavaScript). Sin `abstract` no hay botón. Se aplica en la página Publications, la portada y las páginas de proyecto (actas incluidas);
  no en las referencias de blog y galería.
* El orden es por año descendente; una entrada sin año va la primera.

## Tesis

`data/theses.toml` (tesis reales, TASK-1.1). Los campos están descritos en la cabecera del fichero. `projects` indica los proyectos **dentro de los cuales**
se desarrolló la tesis (se muestra como «Developed within project…», con enlace) y no afirma que el proyecto la financiara; la financiación real
(contrato predoctoral, beca…) va en el campo opcional `funding` (texto, Markdown en línea), que se muestra como «Funding» solo si se rellena (TASK-31).

## Noticias

`content/news/*.md` con `title`, `date`, `summary`, `image` opcional. Feed RSS: `/news/index.xml`.

## Blog

> **Entradas de ejemplo en borrador (TASK-25).** Todas las entradas actuales del blog y de la galería, y los índices `/blog/` y
> `/gallery/`, llevan `draft = true`: la web publicada no las compila y los menús de la cabecera y del pie omiten Blog y Gallery
> mientras no tengan URL. Para verlas en local, `hugo server -D` (`--buildDrafts`; ya lo lleva `.claude/launch.json`). Cuando haya
> entradas reales, quita `draft = true` de ellas y del `_index.md` de la sección. En la vista previa, las páginas no publicadas llevan una
> banda **«Draft — this page is not published on the site»** bajo la cabecera y una etiqueta «Draft» en sus tarjetas y filas de los listados
> (el mismo mecanismo muestra «Scheduled» para fecha futura, con `-F`, y «Expired» para `expiryDate` pasada, con `-E`). Como Hugo no genera
> esas páginas en producción, el aviso nunca llega a la web publicada (partials `fn/page-status.html` y `draft-badge.html`). Los modelos 3D de ejemplo de `static/gallery/`
> sí se copian a la web publicada (no están enlazados desde ninguna página).

`content/blog/*.md`. Campos: `title`, `subtitle`, `date`, `category` (filtro y color), `summary`, `image`,
`publications` (DOI / arXiv / `key` de `data/publications.toml`: se listan como «References» y la lista
de publicaciones enlaza de vuelta), `license` / `licenseUrl` (por defecto `params.blog`). El tiempo de
lectura se calcula siempre automáticamente.

* **Autores** (obligatorios, también en la galería y en las actividades): un solo `[author]` (cabecera con foto) o varios `[[author]]` (pila de avatares, nombres
  separados con «&» e instituciones numeradas si difieren). Cada autor admite `name`, `institution`,
  `url`, `photo`, `bio` y `member = true` (o el nombre exacto de `data/members.toml`) para heredar foto,
  institución, web y enlaces; lo escrito en la entrada prevalece. El email no se muestra.
* **Tabla de contenido:** `toc = true` en la entrada la muestra (valor por defecto: `params.blog.toc`, `false`; `toc = false` la oculta aunque el
  valor global sea `true`). Lista los encabezados de los niveles `params.blog.tocStartLevel`–`tocEndLevel` (2–3: `##` y `###`), con enlaces, y se genera
  con Hugo sin JavaScript. En pantallas de 980 px o más cuelga a la derecha del texto y acompaña el scroll (`position: sticky`) sin mover ni estrechar
  el texto; en pantallas estrechas va encima del texto, tras el resumen. Si la entrada tiene referencias (`publications`), añade al final un enlace a «References». No aparece si la entrada no tiene encabezados en esos niveles. Los encabezados
  con fórmulas, cursiva o código se muestran como en el texto. No marca la sección activa (haría falta JavaScript).
* **Notas al margen (TASK-22):** se escriben con las notas al pie estándar de Markdown (`texto[^1]` y, en cualquier parte, `[^1]: nota`; varios
  párrafos con sangría de 4 espacios), sin sintaxis propia, y se ven igual en cualquier otro renderizador. La plantilla (`fn/sidenotes.html`) mueve
  cada nota junto a su referencia. En pantallas de 980 px o más salen en la columna derecha, alineadas con su referencia (si no caben, se apilan hacia
  abajo sin solaparse); en pantallas estrechas la referencia es un botón que abre la nota como un cuadro sobre el texto (atributo `popover`, sin
  JavaScript: se cierra con Esc, con otro clic o fuera del cuadro). El cuadro se abre justo debajo del botón (o encima si no cabe) con *CSS anchor positioning*; si el navegador no lo soporta, queda en la parte inferior de la pantalla. Si el navegador no soporta `popover`, en pantallas estrechas se muestran las notas
  al final, con enlaces de ida y vuelta. Una segunda referencia a la misma nota es un enlace a la primera. Si la entrada tiene notas, la tabla de contenido
  va encima del texto en todos los anchos (la columna derecha es de las notas). Una entrada sin notas no cambia. Ejemplo: `prescribed-curvature-rotational-surfaces`.
* **«About the author(s)»** aparece al final solo para los autores con `bio`.
* **Uso de IA:** bloque `[ai_usage]` con `level` (1–3: Assisted, Co-written, Generated; solo corregir ortografía y estilo **no** es un nivel y no lleva etiqueta), `label`, `tool`, `note`; se muestra como «AI: n/3» (el total sale de `data/ai_usage.toml`)
  con tooltip.
* La cabecera incluye el icono de la licencia (texto al pasar el ratón) y «Share this article»
  (cita, BibTeX y botón de correo con asunto y resumen).
* **Texto justificado (opcional):** con `justify = true` en el frontmatter de una entrada (o `params.blog.justify = true`
  en `hugo.toml` para todas; por defecto `false`) el cuerpo se justifica con guiones automáticos (`text-align: justify` +
  `hyphens: auto` + `text-wrap: pretty` en los párrafos, solo CSS, solo en pantallas de 700 px o más; las listas quedan
  alineadas a la izquierda; las fórmulas, el código y los enlaces no se parten). Los cortes los decide el navegador según
  el idioma de `<html lang>`. Un `justify` en la entrada prevalece sobre el valor global.
* El resumen (`summary`), las referencias, «About the authors» y «Share this article» (con la licencia) de las entradas de blog y de galería tienen el mismo ancho que el texto (`--measure` en `main.css`, 70 caracteres).
* Portada del blog: bloque «Latest posts» (`params.blog.latestCount`) y archivo por años con filtro por
  categoría.

**Tablas.** Se escriben en Markdown (`| a | b |`, con `:---:` para alinear) y el tema les da estilo (`.prose table`); admiten fórmulas, y si no caben
se desplazan en horizontal (`layouts/_markup/render-table.html`).

### Visor 3D dentro de una entrada

El shortcode `{{< obj >}}` de la galería (ver *Galería de superficies*) también sirve en el cuerpo de una entrada de blog, y en
cualquier otra página. Convierte la entrada en un *page bundle* (`content/blog/mi-entrada/index.md`), copia el `.obj` en la misma
carpeta y escribe en el texto `{{< obj file="superficie.obj" caption="Pie de figura con $H=0$." >}}`. `file` también admite una ruta de
`static/` (`/gallery/x.obj`) o una URL; sin `file` usa los `[[file]]` del frontmatter, como en la galería. Opciones: `caption`, `ratio`,
`color`, `colorback`, `autoload`. Cada visor carga el modelo al hacer clic, con el mismo panel «Options» (cortes, color por curvatura,
apariencia, PNG). **Pieza con simetrías:** declara en el frontmatter de la entrada el `[[file]]` con `role = "piece"` y el `[symmetry]` (mismo formato que en la
galería) y usa `{{< obj file="pieza.obj" >}}` (o `{{< obj >}}`): el visor genera el grupo y ofrece «Symmetries». Solo cabe un grupo de simetrías
por entrada (el del `[symmetry]`, aplicado al fichero con `role = "piece"`); un fichero no declarado en `[[file]]` se muestra tal cual, y
`curvature = false` afecta a todos los visores de la entrada. Ejemplo (catenoide completo, cargado desde `static/gallery/catenoid.obj` con `file="/gallery/catenoid.obj"`, y cuña con el grupo $D_3$ en la
carpeta de la entrada): `content/blog/prescribed-curvature-rotational-surfaces/` (entrada de prueba en `draft`). Los modelos pesados
(varios MB) conviene dejarlos en `static/` o en un repositorio externo y enlazarlos por URL.

### RSS

Dos feeds, uno por sección: `/blog/index.xml` y `/news/index.xml` (plantillas `layouts/blog/rss.xml` y
`layouts/news/rss.xml`; las demás secciones no generan feed). Cada elemento incluye título, autores y
categoría (blog), resumen (`description`) y **texto completo** (`content:encoded`), con las fórmulas
sustituidas por su código TeX y los enlaces locales convertidos en absolutos. Se incluyen como máximo
`params.blog.feedLimit` elementos (15). Hay un enlace «RSS feed» en `/blog/` y `/news/` y etiquetas de
autodescubrimiento en todas las páginas.

## Galería de superficies

Véase la nota sobre las entradas de ejemplo en borrador en la sección *Blog*.

Cada superficie es un *page bundle*: `content/gallery/<nombre>/index.md` con sus ficheros al lado
(`hugo new gallery/mi-superficie`). Frontmatter: `title`, `subtitle`, `date`, `kind`, `space`, `genus`, `family`, `related`, `summary`,
`image`, `publications`, `license`, `[author]`, `[ai_usage]`, `[code]` (enlace al repositorio) y una lista
`[[file]]` con `type` (`obj`, `evolver`, `stl`, `ply`, `mathematica`, `matlab`… según
`data/surface_files.toml`), `file` (en la carpeta de la entrada o ruta dentro de `static/`), `title`,
`color` y `view = false` (solo descarga).

### Clasificación y relaciones (TASK-36)

Cada entrada es una superficie con su propia URL, cita y ficheros; las relaciones se declaran con campos, no metiendo
varias superficies en una entrada (salvo el modo de superficies conjugadas, que es una vista de dos). El vocabulario está en
`data/surface_classes.toml` (`[[space]]`, `[[kind]]` con `color`, `[[family]]`; su orden es el de los chips) y las plantillas
avisan (`warnf`) si un valor no está allí:

* `space` — ambiente (`r3`, `s2xr`, `h2xr`, `nil`, `sl2r`); `kind` — tipo (`minimal`, `cmc`, `self-shrinker`, `weingarten`);
  `genus` — número (opcional); `family` — serie de superficies relacionadas (opcional, p. ej. mismos Schwarz P de distinto género).
  `category` (texto libre) sigue funcionando como `kind` pero avisa de que está obsoleto.
* `related = ["catenoid"]` — carpetas de otras entradas; el enlace sale en las dos páginas. En la ficha, «Same family» (misma `family`,
  ordenada por género) y «Related surfaces» (`fn/related-surfaces.html`). Un `related` hacia un borrador no se lista en producción.
* `/gallery/` muestra una fila de chips por criterio (Space, Type; solo si hay ≥ 2 valores), combinadas con AND, con el estado en el
  hash (`#space=s2xr&kind=minimal`; `gallery-filter.html`, aparte del filtro del blog). Sin JS se ven todas las tarjetas.
* No se usan taxonomías de Hugo (páginas por ambiente o tipo): TASK-39, para cuando la galería crezca.

### Visor 3D

El shortcode `{{< obj >}}` carga un `.obj` (clic para cargarlo; three.js empaquetado en
`themes/hlab/assets/js/obj-viewer.min.js`). Parámetros: `file`, `caption`, `ratio`, `autoload`, `color`
(cara exterior) y `colorback` (cara interior). El panel flotante «Options» (movible, contraíble y
ocultable) ofrece:

* **Cortes** por semiespacios perpendiculares a los ejes (combinables), con el plano visible u ocultable.
* **Color según función:** curvatura media H o de Gauss K, estimadas sobre la malla (escala cortada en el
  percentil 98 con un ancho mínimo proporcional al tamaño de la superficie; casilla «Fit the scale to the
  data»). El signo de H usa la normal de la cara exterior. `curvature = false` en el frontmatter oculta
  esta sección (útil si la métrica del modelo no es la euclídea).
* **Apariencia:** opacidad, fondo (página / claro / oscuro), ejes (ocultos al inicio), resaltado del borde
  y «solo borde».
* **Imagen:** guarda un PNG de la vista actual.
* **Simetrías:** ver abajo.

**Simetrías.** Para mostrar la superficie completa a partir de una pieza fundamental, marca el fichero de
la pieza con `role = "piece"` en su `[[file]]` y declara un grupo con generadores (ejemplos:
`content/gallery/schwarz-p-s2xr`, `content/gallery/catenoid-wedge`):

```toml
[symmetry]
  # swap_colors = true      # intercambia los colores de las caras en las copias que invierten la orientación
  [[symmetry.generator]]
    type = "reflection"; normal = [1, 0, 0]; label = "Reflection in x = 0"   # point = [..] opcional
  [[symmetry.generator]]
    type = "rotation"; axis = [0, 0, 1]; order = 3                           # o angle (grados), point
  [[symmetry.generator]]
    type = "inversion"; center = [0, 0, 0]; radius = 1
```

Tipos: `reflection`, `rotation`, `inversion`, `translation` (`vector`, `repeat = n` copias a cada lado) y
`matrix` (12 números, matriz afín 3×4 por filas). El visor genera el grupo (máx. 512 elementos), une las
copias soldando los vértices comunes (sombreado continuo; las costuras no cuentan como borde) y ofrece una
casilla por generador en «Symmetries». La pieza debe ser un dominio fundamental (sin solapamientos).
Por defecto el color de las caras continúa a través de los espejos; la casilla «Swap the face colours on
mirrored copies» (o `swap_colors = true`) lo invierte en las copias que invierten la orientación.

**Superficies conjugadas (dos paneles).** Para mostrar una superficie mínima y su conjugada lado a lado (apiladas en
móvil), el frontmatter declara dos ficheros con `role = "minimal"` y `role = "conjugate"` y una tabla `[conjugate]`;
`{{< obj >}}` detecta la tabla y monta el visor de dos paneles (ejemplo: `content/gallery/helicoid-catenoid`,
generado con `tools/make-conjugate-example.py`). Cada panel es un visor independiente (su cámara, sus cortes) y las
opciones son comunes: un solo panel «Options» actúa sobre los dos. Con un solo fichero el visor no cambia.

```toml
[[file]]
  type = "obj"; file = "helicoid.obj"; role = "minimal"
[[file]]
  type = "obj"; file = "catenoid.obj"; role = "conjugate"

[conjugate]
  labels = ["Helicoid", "Catenoid"]          # opcional: rótulo de cada panel
  [[conjugate.arc]]                          # opcional: texto de la leyenda de cada arco
    id = "v0"; label = "v = 0: the axis ↔ the neck circle"
```

* **Arcos correspondientes.** En cada OBJ, cada arco del borde es una polilínea `l` precedida por `g nombre`
  (el mismo `nombre` en los dos ficheros; el resto del OBJ sigue siendo `v` y `f`). El visor da a cada nombre un color
  de una paleta apta para daltonismo (Okabe-Ito) y lo usa en ambos paneles; la leyenda queda bajo los paneles, con el
  `label` de `[[conjugate.arc]]` (texto plano) o, si falta, con el nombre. Si un nombre falta en un fichero, aviso en la consola.
  Los arcos siguen a las simetrías (se copian con la pieza) y a los cortes. Casilla «Colour the corresponding curves».
* **Simetrías en pares.** Cada `[[symmetry.generator]]` lleva un `label` y dos subtablas, `minimal` y `conjugate`, con el generador
  de cada lado (mismos tipos que arriba); así las dos listas nunca quedan desalineadas. Una casilla por par activa el
  generador `i` en los dos paneles. Si falta un lado, el visor ignora las simetrías y avisa en la consola. Las etiquetas son texto plano.

  ```toml
  [symmetry]
    [[symmetry.generator]]
      label = "(u, v) → (u, −v): rotation about the z-axis ↔ reflection in z = 0"
      [symmetry.generator.minimal]
        type = "rotation"; axis = [0, 0, 1]; order = 2
      [symmetry.generator.conjugate]
        type = "reflection"; normal = [0, 0, 1]
  ```
* **Cámaras.** Enlazadas por defecto (misma orientación y distancia relativa al tamaño de cada superficie); el botón
  «Link cameras» de la barra las desvincula. En modo enlazado, «Auto-rotate» gira la primera y la otra la sigue.
* **Se desactiva** «Colour by function» (curvatura): no tiene sentido comparar escalas de dos superficies. **PNG:** compone los
  dos paneles en una sola imagen (uno al lado del otro o apilados, como en pantalla).
* El panel de opciones empieza plegado para no tapar el segundo panel.

## Miembros y enlaces

`data/members.toml` recoge a todas las personas de CMC, también a los antiguos participantes de proyectos; **la portada solo lista a
los que tienen `current = true`** (miembros actuales; `false` para los demás, y Hugo avisa si falta el marcador). Admite: `name`,
`role` (papel en el grupo), `position` (posición o tipo de contrato, en inglés: se
muestra entre el nombre y la institución en las tarjetas de la portada y en las de las páginas de proyecto (en estas, la posición
es la que figura en cada `[[member]]` del proyecto, no la de `members.toml`), y se oculta en todas con
`params.showMemberPosition = false`; vacío = no se muestra), `institution`, `photo`, `bio` (Markdown; en la portada se despliega con el botón «+» de la tarjeta y también sale en «About the authors» del blog), `url`, `email`,
`orcid`, `mrauthid` (MathSciNet), `zbmathid`, `arxiv`, `gscholar`, `researchgate`, `linkedin`, `github` (nombre de usuario), `twitter`,
`mastodon` (`"@usuario@instancia"`, el enlace lleva `rel="me"`) y `bluesky` (`"usuario.bsky.social"`).
Sin foto se muestra un avatar con las iniciales.

**Web personal (`url`).** Es el dato más cambiante: se escribe una sola vez, aquí, y es la actual (no hay historial). Si la página
desaparece, se sustituye por una estable o se quita: es preferible sin enlace a uno roto. Si hay alternativa, mejor un dominio
propio que una página alojada en la institución, que es la que suele desaparecer al marcharse la persona; ORCID, Google Scholar,
MathSciNet y zbMATH son estables. La detección de enlaces rotos con un script está pendiente (tarea por crear).

## Texto con Markdown, HTML y fórmulas

Se interpretan como Markdown en línea (con HTML suelto como `<abbr>`, `<sup>` y fórmulas LaTeX) los títulos,
subtítulos, resúmenes y descripciones; `event.name`, `event.acronym` y `event.location`; la `institution` de
los autores; `label` y `tool` de `ai_usage`; y las bios. Las fórmulas se escriben con `$…$`, `\(…\)`,
`$$…$$` o `\[…\]` y se renderizan en el servidor (`transform.ToMath`; ver
`layouts/_markup/render-passthrough.html`). En atributos y metadatos (tooltips, `<title>`, RSS) se usa la
versión en texto plano. Otros campos (categorías, instituciones de los socios de un proyecto…) son texto.

## Microformats (microformats2)

El HTML lleva clases de [microformats2](https://microformats.org/wiki/microformats2) para que lectores, herramientas de IndieWeb y
sistemas federados entiendan el contenido. No cambian el aspecto ni usan JavaScript, y salen de los datos existentes (no hay
campos nuevos).

| Dónde | Microformat | Propiedades |
|---|---|---|
| Tarjeta de miembro (portada y proyectos, `member-card.html`) | `h-card` | nombre, institución (`p-org`), posición (`p-job-title`), bio (`p-note`), foto, web y perfiles (`u-url`), correo (`u-email`) |
| Presentación de la portada | `h-card` del grupo | nombre, descripción, `u-url`, `u-logo` |
| Entradas de blog (ficha y tarjetas) | `h-entry` | nombre, url, `dt-published`, `p-summary`, `e-content`, `p-category`, autores (`p-author h-card`) |
| Noticias (ficha, listado, tarjetas) | `h-entry` | nombre, url, `dt-published`, `p-summary`, `e-content` |
| Actividades (ficha, filas y tarjetas) | `h-event` | nombre, url, `dt-start`, `dt-end` (con hora solo si la actividad la tiene), `p-location`, `p-summary`, `e-description`, autores |

* El nombre y la url de cada elemento salen de `partials/mf-core.html`, como `<data>` ocultos (con CSS) y en texto plano, para que las fórmulas
  del título no ensucien el nombre.
* No se usa `rel="me"` en las tarjetas de miembros: ese atributo afirma que el perfil enlazado es de quien es dueño de la página (aquí, el grupo).
* Cada `h-entry` lleva además `u-uid` (su URL permanente) y autor: en blog los autores de la entrada; en noticias, el grupo (`h-card` oculto, `mf-group-author.html`).
* Los listados de blog (`/blog/`) y noticias (`/news/`) son un `h-feed` (con nombre y url). En el blog solo entran las tarjetas de «Latest posts»; el RSS
  sigue siendo el canal completo.
* Publicaciones, tesis y galería no llevan microformats (decisión tomada).

**Comprobarlos** (solo en desarrollo; el entorno `tools/.venv` no se versiona):

```bash
python3 -m venv tools/.venv && tools/.venv/bin/pip install mf2py     # una vez
hugo --gc --minify
tools/.venv/bin/python tools/check-microformats.py                     # páginas representativas
tools/.venv/bin/python tools/check-microformats.py --json blog/x/index.html   # ver lo que lee el analizador
```

Sin argumentos revisa una página de cada tipo y avisa si falta alguna propiedad esperada (código de salida 1). Las rutas son relativas a `public/`.

## Mastodon y tarjetas de enlace (Open Graph)

* `<meta name="fediverse:creator" content="@usuario@instancia">` en blog y noticias, uno por autor con campo `mastodon` en `data/members.toml`
  (Mastodon lo usa para atribuir la autoría en la tarjeta de enlace). Sin campo, sin etiqueta.
* `og:image`: la imagen de la entrada o, si no tiene, `static/img/og-default.png` (1200×630; Mastodon no dibuja SVG). Se regenera con
  `python3 tools/make-og-image.py` (necesita `rsvg-convert`: `brew install librsvg`) si cambia el dibujo de cabecera, los colores o el nombre.
* También `og:site_name`, `og:locale` y, en blog y noticias, `article:published_time`.

## Datos estructurados (JSON-LD, schema.org)

Hugo los genera en tiempo de compilación, sin JavaScript (`_partials/jsonld.html`, llamado desde `head.html`), a partir de los mismos datos que la página; no hay
campos nuevos. Las URL absolutas salen de `baseURL` (provisional hasta TASK-2).

| Página | Tipo schema.org | Contenido |
|---|---|---|
| Portada | `Organization` y `WebSite` | nombre, descripción, logo y miembros actuales como `Person` (cargo, institución, foto y perfiles; nunca el correo) |
| Actividad | `Event` | nombre, descripción, fechas (con hora solo si la hay), lugar, `organizer` (organización de congresos) o `performer` (resto), evento superior (`superEvent`) |
| Entrada de blog | `BlogPosting` | titular, fechas, autores como `Person`, resumen, imagen, categoría, editor |
| Noticia | `NewsArticle` | igual; el autor es el grupo (`Organization`) |
| `/publications/` | `ItemList` de `ScholarlyArticle` | una por entrada de `data/publications.toml` (artículos, preprints y actas): título, resumen (con su TeX), autores (con MathSciNet en `sameAs`), DOI y arXiv (`identifier`/`sameAs`), revista > volumen > número o conferencia (`isPartOf`), páginas, acceso abierto y, en preprints, `creativeWorkStatus: Preprint` |

Fecha de las publicaciones (`datePublished`): el año de `journal.year` / `conference.year`; si falta (preprints), el mes derivado del identificador de arXiv
(`2611.31046` → `2026-11`, el de la primera versión). Solo se marca `/publications/` (no cada listado, para no duplicar). Esta definición está en `fn/jsonld-publication.html`.

Comprobación (solo biblioteca estándar de Python): `python3 tools/check-jsonld.py [--print] [página]`
valida el JSON y las propiedades esperadas de cada página (en `/publications/` comprueba además que haya una `ScholarlyArticle` completa por cada entrada del fichero de datos); opcionalmente, <https://validator.schema.org> y la prueba de resultados enriquecidos de Google.

## Aspecto y recursos propios

* **Fuentes:** variables, WOFF2 en `themes/hlab/static/fonts/` con sus licencias OFL (`themes/hlab/assets/css/fonts.css`).
* **KaTeX:** solo la hoja de estilos y las fuentes (`themes/hlab/assets/css/katex.css`, `themes/hlab/static/fonts/katex/`).
* **Iconos:** Font Awesome Free, Academicons y Material Design Icons (el icono de PDF), incrustados como máscaras
  SVG en `themes/hlab/assets/css/icons.css`, generado con `python3 tools/build-icons.py`. Las fuentes están en
  una **copia local** (`tools/icon-sources/`, con sus licencias; solo los SVG usados y los conjuntos completos comprimidos en
  `full-sets.tar.gz`): para añadir un icono basta apuntar su nombre en el script o dejar un SVG en
  `tools/icon-sources/custom/`, y volver a ejecutarlo (instrucciones en
  `tools/icon-sources/README.md`). Uso: `{{ partial "icon.html" "nombre" }}`.
  MathSciNet y zbMATH se muestran como distintivos de texto («MR», «zb»).
* **Logo (TASK-29):** el símbolo $\mathcal{H}$ compuesto con LaTeX (`tools/logo/logo.tex`). `tools/make-logo.sh` (necesita `pdflatex`, `latex` y `dvisvgm`)
  genera `tools/logo/logo.pdf` (dibujo vectorial de origen) y los SVG que se publican: `themes/hlab/static/img/logo-h.svg` (un solo `path`, sin fuentes,
  que el CSS usa como máscara en el cuadrado de la cabecera, `.brand-mark`, y así sigue los colores de claro y oscuro) y `themes/hlab/static/favicon.svg`
  (símbolo blanco sobre cuadrado de acento; también es el logo del JSON-LD). **Por qué SVG y no PDF:** el navegador no usa un PDF como imagen, máscara ni favicon.
  El SVG pesa ~2 KB y va como fichero aparte, no incrustado en el CSS (se cachea y no engorda `main.css`). La imagen Open Graph (`tools/make-og-image.py`) lo incluye:
  si se cambia el logo hay que ejecutar los dos scripts.
* **Imagen de la cabecera de la portada:** dibujo de línea de una superficie mínima con su borde (por defecto una
  catenoide), en `themes/hlab/static/img/hero-surface.svg`. El CSS la usa como máscara pintada con el color de
  acento (`.hero::before` en `main.css`, con su opacidad en claro, oscuro y móvil), así que sirve en ambos modos.
  Se genera con `python3 tools/make-hero-surface.py [catenoid|enneper|helicoid|nodoid|unduloid|schwarzp] [--az grados] [--el grados]`
  (opciones `--size AxB`, `--fit` para llenar el dibujo y `--horizontal` para poner el eje z en horizontal).
* **Imágenes de cabecera de las secciones (TASK-4):** los listados de Projects, Activities, Publications, Blog, News, Theses y
  Gallery llevan, muy tenue a la derecha de la cabecera, el dibujo de una superficie: nodoide y onduloide de Delaunay (curvatura media
  constante no nula) y la superficie de tipo Schwarz P de la galería cortada por el plano x = 0 (se lee de su OBJ y se sombrea por profundidad),
  desde distintos ángulos. Cada sección elige el suyo con `headerArt = "nombre"` en su `_index.md`; los ficheros están en
  `themes/hlab/static/img/head/<nombre>.svg` y se regeneran todos con `tools/make-head-surfaces.sh` (tabla de nombre, superficie, azimut y elevación;
  solo hace falta Python 3). Para añadir una variante: nueva línea en el script, regla `.art-<nombre>::before` en `main.css` y `headerArt` en el
  `_index.md`. Las fichas individuales (entrada de blog, actividad…) no llevan imagen.
* **Colores por tipo:** `data/type_colors.toml` (los no listados salen en gris); soporte de modo oscuro.
* **JavaScript (mínimo, decisión de diseño):** el sitio funciona sin él y solo lo usa donde no hay alternativa razonable. El menú móvil
  (checkbox + CSS), el submenú fijo (`--hdr` fijo en CSS) y los tooltips de IA y licencia (anclados al bloque de metadatos) no usan scripts, y la
  portada no carga ninguno. Se mantienen, por decisión expresa para no aumentar la complejidad: los filtros de `/activities/` (por tipo), del
  blog (por categoría y año) y de la galería, los botones de copiar cita, BibTeX y enlace de «Share this article», y el visor 3D (necesita WebGL).
  Si el JavaScript falla, esos controles dejan de funcionar pero ningún contenido queda oculto: las listas se ven completas, la cita y el
  BibTeX se pueden seleccionar y el visor deja el póster con los enlaces de descarga.
* **Visor 3D:** `tools/obj-viewer/viewer.src.js` se empaqueta con `tools/build-viewer.sh` (requiere
  node/npm; three.js r187, licencia MIT).

## Estadísticas de visitas

[MintyMetrics](https://github.com/dobromirdikov/mintymetrics) en modo *hub* (instalado en `wpd.ugr.es`): sin cookies ni almacenamiento en el navegador,
sin guardar IPs y respetando *Do Not Track* / *Global Privacy Control*. Es el único recurso externo del sitio. La URL está en
`params.analytics` de `config/production/hugo.toml` (quitarla lo desactiva); en `hugo server` no se carga. El dominio enviado es el del
`baseURL`, así que si cambia hay que darlo de alta en el panel.

## Licencia

El contenido de este repositorio (textos, datos y entradas) se publica bajo **Creative Commons Attribution 4.0 International**
(CC BY 4.0, fichero `LICENSE`), salvo que una entrada del blog indique otra (`license` / `licenseUrl` en su frontmatter).
No cubre los materiales de terceros: logos de instituciones y de financiación, fotografías de personas y los recursos de
la sección siguiente, que conservan sus propias licencias.

## Licencias de terceros

Source Serif 4, Source Sans 3 y Academicons (SIL OFL 1.1), Font Awesome Free (iconos CC BY 4.0, código MIT),
KaTeX (MIT) y three.js (MIT).

## Publicación en GitHub Pages

El repositorio está en la organización `h-surfaces` de GitHub y el repositorio se llama `h-surfaces.github.io` (nombre obligatorio para que sea el sitio de la organización) y la web se publica en <https://h-surfaces.github.io/>.
Cada *push* a `main` ejecuta `.github/workflows/hugo.yml`: instala Hugo (versión fijada en `HUGO_VERSION`, la misma que
en local), compila con `hugo --gc --minify` y despliega `public/`. También se ejecuta cada día (las entradas con fecha futura
solo aparecen al recompilar) y se puede lanzar a mano desde la pestaña *Actions*. Requiere *Settings → Pages → Source: GitHub Actions*.

* **Cómo editar** (miembros de la organización): editar el fichero en GitHub (icono del lápiz) o clonar el repositorio, y proponer
  el cambio en un *pull request*. Al fusionarlo en `main` la web se recompila sola (1-2 minutos). Si falla, la pestaña
  *Actions* muestra el error (suele ser un TOML mal escrito o una fórmula LaTeX inválida).
* **Enlaces dentro del sitio**: en Markdown se pueden escribir como `[texto](/projects/mi-proyecto/)`; los *render hooks*
  (`layouts/_markup/render-link.html` y `render-image.html`) les añaden el prefijo del `baseURL` cuando el sitio no está en la raíz (por ejemplo `/web/` si el repositorio no fuera el sitio de la organización).
* Si el repositorio tuviera otro nombre, o se usara un dominio propio, hay que ajustar el `baseURL` de `config/production/hugo.toml` (con otro nombre de repositorio la URL lleva su nombre al final).

## Tareas del proyecto (Backlog.md)

Las tareas pendientes están en `backlog/` (ficheros Markdown, versionados con el resto del proyecto) y se gestionan con
[Backlog.md](https://github.com/MrLesk/Backlog.md) (`brew install backlog-md`):

```bash
backlog task list                              # tareas por estado
backlog task 4                                 # ver una tarea
backlog task create "Título" -d "Por qué" --ac "Criterio de aceptación" --priority medium -l etiqueta
backlog task edit 4 -s "In Progress"           # cambiar de estado (To Do → In Progress → Done)
backlog board                                  # tablero Kanban en la terminal
backlog browser                                # interfaz web en http://127.0.0.1:6420
backlog task archive 4                         # archivar una tarea terminada
```

Los commits son manuales (`auto_commit: false` en `backlog/config.yml`). No se editan a mano los ficheros de `backlog/tasks/`.
