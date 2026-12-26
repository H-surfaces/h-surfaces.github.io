# H-surfaces: contexto del proyecto (para Claude Code)

Este fichero resume lo decidido y aprendido en las sesiones de trabajo. Claude Code lo lee al abrir la carpeta, así que
sirve de memoria si el proyecto cambia de ubicación. La documentación para personas está en `README.md`; aquí solo hay
contexto, preferencias y trampas conocidas.

## Qué es
Sitio estático Hugo (≥ 0.169) con tema propio `hlab` (`themes/hlab`) para un grupo de investigación en Análisis
Geométrico (superficies de curvatura media constante en espacios homogéneos). Todo el contenido y la interfaz, **en inglés**;
la conversación con la persona usuaria, en español. Estilo formal: Source Serif 4 (texto) + Source Sans 3 (títulos).
**Ningún recurso externo**: fuentes, iconos, KaTeX (renderizado en servidor con `transform.ToMath`) y JS propios. Única excepción, pedida por la persona usuaria: el script de estadísticas MintyMetrics (`params.analytics`, solo en `config/production/hugo.toml`).

## Preferencias de trabajo de la persona usuaria
* Le gusta ver opciones y una recomendación antes de cambios de diseño grandes ("no cambies nada aún, analiza y
  recomienda"); después implementa lo elegido y **guarda copia de lo anterior** para poder volver (p. ej.
  `tools/backup-classic-publications/`, parámetro `publicationLinks = "classic"`).
* Verifica en **Safari** además de Chrome. Cuidado con `mask-composite` y otras propiedades con soporte desigual.
* Pide cambios pequeños y concretos, uno a uno; revisa el resultado en el navegador y a veces pide "reinicia el servidor
  y comprueba la página X".
* Valora que los cambios queden documentados en el README y que los datos estén en ficheros de `data/` o en el
  frontmatter, no en las plantillas.
* No quiere números ni adornos innecesarios; prefiere texto sobrio y sutil (p. ej. la imagen de cabecera es muy tenue).

## Cómo trabajar (trampas conocidas)
* Vista previa: `hugo server --renderToMemory --disableFastRender` (config en `.claude/launch.json`). Hugo 0.169+ sin `--renderToMemory` sirve `public/` y se desincroniza.
* El servidor de vista previa **no detecta cambios** de plantillas/CSS/ficheros nuevos: reiniciarlo y recargar.
  Si "no se ve" un cambio, casi siempre es eso.
* Las capturas del navegador a veces salen antes de que termine el scroll: hacer `scrollIntoView` y esperar ~1 s.
* Al terminar, regenerar `public/`: `rm -rf public; hugo --gc --minify` (compilar sin avisos).
* En TOML, las claves sueltas van **antes** de las tablas (`[event]`, `[author]`, `[[file]]`…). Las entradas con fecha futura
  no se publican. Dentro de `[params]` en `hugo.toml`, `about` debe ir antes de `[params.blog]`.
* html/template: valores CSS sin validar acaban como `ZgotmplZ` (usar regex + `safeCSS`); `with` cambia el contexto del punto.
* Python 3 sin numpy; en macOS `sed -i ''`. Los scripts largos se pasan con `python3 - <<'E'`.
* **Ubicación:** el proyecto vive en `~/Documents/Git repositories/GitHub/h-surfaces.github.io` (repositorio de la organización `h-surfaces`; antes `CMC-web`
  en `~/Documents/Git repositories/GitHub/CMC-web`, cuenta personal, hoy desfasado, y antes `hlab-web` en una carpeta de OwnCloud).
  La carpeta del proyecto es la raíz de Hugo.
* **El README.md llegó a desaparecer una vez** del disco (no se sabe cómo) y hubo que reconstruirlo: mantener copia/versionar.
* Ya existe `.gitignore` (excluye `public/`, `resources/_gen/`, `.hugo_build.lock`, `.DS_Store` y `.claude/settings.local.json`). El proyecto
  estuvo en una carpeta sincronizada con OwnCloud; se desaconsejó tener `.git` allí y por eso se movió.

## Decisiones de diseño tomadas
* **Publicaciones** (`data/publications.toml`): dos listas, `[[paper]]` (con `preprint = true|false` como primer campo) y
  `[[proceeding]]`. Botón PDF con prioridad: DOI/`openAccessUrl` si es open access → PDF de arXiv → `pdf`/`url`. El botón
  arXiv apunta a la página `abs`. Corregido: `category` (no `cathegory`) y sin espacios en los `id` de arXiv.
  Aspecto (`params.publicationLinks`): `"icons"` por defecto (PDF/DOI/arXiv como iconos a la derecha, sin número; las
  *References* de blog/galería conservan número y texto) o `"classic"` (original). Se descartó una columna de iconos a la izquierda.
  Icono de PDF elegido: `file-pdf-box` (MDI, letras PDF); se descartó el icono tipo Acrobat por evocar la marca de Adobe.
  Abstract (TASK-23): botón «+» (tooltip «Abstract») arriba a la derecha de la tarjeta, a la derecha de «Blog post»; el abstract se despliega
  debajo de la tarjeta con `<details>` nativo (el `<summary>` va en posición absoluta en la esquina). Solo si hay `abstract`; en publicaciones,
  portada, proyectos y actas, no en las *References* de blog/galería. Ojo: ahora todos los abstracts se renderizan con KaTeX en servidor, así
  que una fórmula inválida en `publications.toml` rompe la compilación (p. ej. `\widetilde\mathrm{SL}` → `\widetilde{\mathrm{SL}}`).
* **Tesis** (`data/theses.toml`, TASK-31): `projects` = proyectos dentro de los cuales se desarrolló la tesis («Developed within project…»; **no** dice que lo financiaran); la financiación real va en el campo opcional `funding` (texto, «Funding»), que hoy no se rellena en ninguna tesis hasta confirmarlo con cada persona.
* **Miembros** (`data/members.toml`): recoge a todas las personas, incluidos antiguos participantes de proyectos; `current = true` (miembro
  actual de CMC, nombre elegido por la persona usuaria; alternativa `active`) hace que salga en la portada y `false` no; aviso si falta. `position` (posición/contrato en inglés; vacío = no se muestra; Benoît Daniel pendiente) se
  ve en las tarjetas de la portada entre nombre e institución, con `params.showMemberPosition` (true) para ocultarla. La `bio` de las tarjetas de la portada queda tras un botón «+» arriba a la derecha (`<details class="member-more">`, sin JS; TASK-1.4). Decisiones del usuario: Benoît Daniel y Paula Carretero sin foto (iniciales, a propósito); bio vacía a propósito para Magdalena Rodríguez, Barbara Nelli y Joeri Van der Veken. Las tarjetas de
  las páginas de proyecto también la muestran, pero con la posición escrita en cada `[[member]]` del proyecto (PID2025 la tiene
  completa, copiada de `members.toml`; PID2019 y PID2022 la tienen vacía y PENDIENTE). `member-card.html` la pide con `showPosition`
  (lo pasan `home.html` y `projects/single.html` según `fn/show-member-position.html`).
* **Tarjetas de proyecto**: de cada `[[member]]` del proyecto solo se guardan `name`, `role`, `position` e `institution` (historial);
  foto y enlaces se toman de `members.toml` por nombre (`fn/project-member.html`, con `warnf` si no está) y la bio no se muestra.
  Política de la web personal (`url`): una sola fuente y la actual; si desaparece, se sustituye o se quita (mejor sin enlace que roto).
  Pendiente de crear: una tarea para un script que busque enlaces rotos.
* **Portada**: `latestPublications` (5; `latestActivities` = 3) = todos los preprints + lo publicado más reciente; lista de publicaciones centrada y
  de 800 px máx.; botones "View all…"; imagen de cabecera = catenoide en SVG usada como máscara (`tools/make-hero-surface.py`,
  una sola capa de máscara porque en Safari fallaba la composición). Sin sección de contacto/«Where to find us» (TASK-14: no daba contacto real);
  los próximos eventos están en la cabecera, bajo «Latest news», como tarjeta «Upcoming activities» (`activity-mini.html`). Imágenes de cabecera del resto de listados (TASK-4): `headerArt` en el `_index.md` de cada sección (nodoide, onduloide y Schwarz P cortada por x = 0; `tools/make-head-surfaces.sh`, SVG en `themes/hlab/static/img/head/`, máscara única como la portada, sin `mask-composite`); las fichas individuales no llevan imagen (decisión del usuario).
* **Financiadores** (TASK-28): `[[financialSupport]]` de cada proyecto (`institution`, `acronym`, `url`, `logo` gris, `logoColor` color opcional). El pie «Funded by»
  sale de `fn/active-funders.html`: logos (sin repetir) de los proyectos activos hoy (misma regla que la etiqueta «Ongoing»), o los de `params.hero.project`
  si no hay ninguno; no existe `params.funders`. La ficha del proyecto tiene al final una sección «Funding bodies» con los logos (panel blanco, también en oscuro; no está en el menú
  «Project sections», porque «Funding» ya sale en el cuadro de datos). Decisión del usuario: solo el Ministerio como financiador; Junta, FEDER y AEI no se muestran
  (el usuario comprobó que la convocatoria no exige mostrarlos; los ficheros de logo sin uso se dejan en `static/img/logos/` por si hacen falta).
* **Actividades**: ficheros `content/activities/año-tipo-autor-lugar[-detalle].md` (minúsculas, sin tildes; tipo = el que calcula
  `fn/activity-type.html`; lugar = ciudad en inglés; detalle solo si hay colisión). No existe el campo `external` ni un autor por
  defecto (venían de la web personal de la persona usuaria): **el autor es obligatorio** en actividades, blog y galería, con un
  `[[author]]` por persona (`name` + `member = true` para heredar foto/web de `data/members.toml`; **`institution` obligatoria en cada actividad y es la
  del momento de la actividad** —`members.toml` guarda la actual—, para conservar el historial; sin `role` ni
  `twitter` en la actividad: el usuario de X de Manzano está ahora en `members.toml`, que lo muestra con el icono `x-twitter`). La comprobación está en un único sitio, `fn/require-author.html` (llamado desde las tres plantillas
  `single`), que emite un `warnf` si falta el autor (y, en actividades, la institución); el resto de plantillas asumen que hay autor. La cabecera de actividad reutiliza
  `blog-author.html` (foto, nombre, institución y pila de avatares); tarjetas y filas usan `author-names.html`. Ver README.
* **Blog**: varios autores (`[[author]]`, pila de avatares, "&" en cursiva serif), `member = true` + `bio` →
  "About the authors"; email nunca visible; icono de licencia con tooltip; botón "Share by email" (asunto con `%20`, cuerpo con
  resumen + enlace); RSS separado `/blog/index.xml` y `/news/index.xml` (texto completo, 15 elementos, fórmulas como TeX);
  **no hay feed conjunto** (decisión explícita). `justify` (texto justificado con guiones) existe pero está **desactivado por
  defecto**: no gustó; se puede activar por entrada con `justify = true`.
  Resumen, referencias, autores y "Share this article" y el `pager` (anterior/siguiente) miden lo mismo que el texto (`--measure`), en blog y galería (TASK-5).
* **Resumen** (`.abstract`: entradas del blog, actividades y galería) en sans-serif, 1.15rem (decisión tras probarlo contra serif). Los `.lead` (resumen de noticias y proyectos, introducciones de página, portada) y los resúmenes de las tarjetas siguen en serif.
* **Tabla de contenido del blog** (TASK-21): `toc` en el frontmatter, por defecto `params.blog.toc` (false); niveles `tocStartLevel`/`tocEndLevel` (2–3). Se construye
  con `.Fragments.Headings` (`fn/toc-items.html`) y no con `.TableOfContents`, porque este deja las fórmulas como TeX sin renderizar; `site.Config` no expone
  `markup.tableOfContents`, por eso los niveles están en params. En escritorio (≥ 980 px: columna de 12rem a 2rem del texto; más estrecho no cabe sin mover el texto, que está centrado en 820 px) **cuelga fuera** de la columna de 820 px, sticky, para que el texto no se
  mueva; el aside es `position: absolute` en `.post-body`. Enlace final a «References» si la entrada las tiene. Sin resaltado de sección activa (JS). Si la entrada tiene notas al margen, la tabla va encima del texto en todos los anchos (`post-toc-inline`).
* **Notas al margen** (TASK-22): Markdown estándar `[^1]`; `fn/sidenotes.html` (regex sobre `.Content`) coloca cada nota junto a su referencia como `<span class="sn-body" popover>`. Escritorio (≥ 980 px):
  `float` con margen negativo en la columna derecha (`clear: right` las apila); estrecho: botón `popovertarget` que abre un cuadro junto al botón (`anchor-name`/`position-anchor` inline por nota, con `@supports`; si no hay anchor positioning, queda abajo de la pantalla). Sin JavaScript. El bloque original de notas queda oculto (`.sn-fallback`) y solo
  se muestra en estrecho si no hay soporte de `popover`. Decididas por la persona usuaria: tabla de contenido encima del texto si hay notas (no a la izquierda: no cabe a 1280 px); notas largas apiladas, sin «leer más».
* **Galería** (TASK-36): una entrada por superficie; clasificación con campos del frontmatter `space`, `kind`, `genus`, `family` y `related`, cuyo vocabulario está en `data/surface_classes.toml` (`fn/surface-class.html` resuelve y avisa; `category` obsoleto = `kind`); bloques «Same family»/«Related surfaces» (`fn/related-surfaces.html`) y filtro de chips por criterio (`gallery-filter.html`, hash `#space=..&kind=..`). Sin taxonomías de Hugo por ahora (TASK-39). Ver README.
* **Galería**: visor three.js propio (`tools/obj-viewer/`, compilar con `tools/build-viewer.sh`), panel "Options" con cortes,
  color por curvatura H/K (con escala mínima relativa al tamaño), apariencia, borde, PNG y **simetrías** declaradas en
  `[symmetry]` (pieza con `role = "piece"`, generadores reflection/rotation/inversion/translation/matrix; `swap_colors`).
  Entradas de ejemplo: catenoid, catenoid-wedge, schwarz-p-s2xr, self-shrinker-genus-1/4. `curvature = false` oculta el color por
  curvatura cuando la métrica del modelo no es euclídea.
  **Modo conjugado** (TASK-33): `[conjugate]` en el frontmatter + dos `[[file]]` con `role = "minimal"` / `"conjugate"`; el shortcode `obj` pone `data-conjugate`
  y `mount()` crea dos `createView()` (cada una con su canvas, cámara y OrbitControls) que comparten un único panel (`ctx.views`; las secciones de simetrías, cortes, apariencia e imagen actúan sobre todas las vistas).
  Arcos correspondientes = polilíneas `l` con `g nombre` en los dos OBJ (`parseOBJ` → `geometry.userData.arcs`), coloreados por nombre con paleta Okabe-Ito y leyenda bajo los paneles; simetrías por pares (`minimal`/`conjugate` en cada `[[symmetry.generator]]`);
  cámaras enlazadas con botón «Link cameras»; sin «Colour by function»; PNG compuesto. Ejemplo (borrador): `content/gallery/helicoid-catenoid`, OBJ con `tools/make-conjugate-example.py`. Ver README.
* **Logo** (TASK-29): símbolo `\mathcal{H}` generado con LaTeX (`tools/logo/logo.tex`, `tools/make-logo.sh` → `logo.pdf` como fuente, `img/logo-h.svg` y `favicon.svg`). Se publica como SVG (path, un color) y no como PDF, porque el navegador no usa PDF como imagen/máscara/favicon; va como fichero, no incrustado en el CSS. La cabecera lo pinta como máscara (`.brand-mark::before`, color según claro/oscuro). Si cambia, regenerar también `og-default.png` (`tools/make-og-image.py`).
* **Iconos**: máscaras SVG en `icons.css`, generado por `tools/build-icons.py` desde `tools/icon-sources/`: solo los SVG usados
  (Font Awesome Free, Academicons, Material Design Icons) y `custom/` para SVG propios; los conjuntos completos están en
  `full-sets.tar.gz` y el script extrae de ahí cualquier icono nuevo. Para añadir uno: ver `tools/icon-sources/README.md`.
* Campos con Markdown/HTML en línea permitidos: `event.name/acronym/location`, `institution` de autores, `ai_usage.label/tool`,
  títulos, resúmenes, bios. En atributos y metadatos se usa texto plano (`plain.html`).
* **JavaScript mínimo** (TASK-12): ya sin script el menú móvil (checkbox + CSS; sin JS el menú era inaccesible en móvil), el
  submenú fijo (`--hdr` = 73px fijo en CSS; el header mide 73px en todos los anchos) y los tooltips de IA/licencia (anclados a `.post-meta`,
  no al badge, con `max-width` acotado). Se eliminaron el resaltado de sección del submenú y el shortcode `cloakemail`. **Se mantienen con
  JS, por decisión expresa de la persona usuaria (no quiere más complejidad)**: filtros de actividades (tipo), del blog (categoría y año) y de la
  galería, botones de copiar de «Share this article» y el visor 3D (necesita WebGL). Si el JS falla, esos controles simplemente no funcionan;
  ningún contenido queda oculto. No proponer sustituirlos por CSS (`:has()`, páginas estáticas) salvo que lo pida.
* **Microformats2** (TASK-16): `h-card` (miembros, grupo en la portada), `h-entry` (blog, noticias), `h-event` (actividades); nombre y url como `<data>`
  ocultos con CSS (`mf-core.html`; si no, las fórmulas ensucian `p-name` y, sin `display: none`, ocupan celdas de las filas en rejilla). Sin `rel="me"` en
  tarjetas de miembros. Publicaciones, tesis y galería, sin marcar (decisión expresa). Verificación con `tools/check-microformats.py` (mf2py en `tools/.venv`, solo
  desarrollo; ver README). `h-feed` en `/blog/` y `/news/`; `u-uid` y autor en cada `h-entry` (en noticias, el grupo, oculto). TASK-19: `fediverse:creator` (campo `mastodon` de members.toml),
  `og:image` por defecto `static/img/og-default.png` (PNG; se regenera con `tools/make-og-image.py`, requiere `rsvg-convert`) y `og:site_name/locale`, `article:published_time`. **JSON-LD** (schema.org: Organization/WebSite, Event, BlogPosting, NewsArticle) generado por Hugo en
  `_partials/jsonld.html`; `/publications/` lleva un `ItemList` de `ScholarlyArticle` (TASK-18; fecha del arXiv si no hay año; sin `h-cite`, decisión expresa); comprobar con `tools/check-jsonld.py`.
* **Fotos de personas** (`static/img/people/*.png`, casi todas con transparencia): sus contenedores (`.member-photo`, `.bio-photo`, `img.avatar`) usan `--photo-bg` (claro, el mismo en modo oscuro; no sigue `--paper-2`), para que en oscuro el recorte no se vea negro (TASK-30).
* Modo oscuro soportado (variables CSS). El texto de los botones `.button-ghost` en oscuro se corrigió.

## Datos de ejemplo / inventados (sustituir)
Autores y emails de ejemplo en las entradas de galería; el segundo autor del post
`prescribed-curvature-rotational-surfaces` (Daniel López-López) y las bios de muestra. Faltan los datos de año/volumen de una publicación aceptada en
*American Journal of Mathematics* (aparece como "To appear in").

## Tareas pendientes
Se gestionan con **Backlog.md** (carpeta `backlog/`, versionada; `backlog task list`, `backlog board`, `backlog browser`). Ya no se
listan aquí (`backlog task list`): datos de ejemplo por sustituir (TASK-1), `baseURL` definitivo (TASK-2), datos de la publicación aceptada (TASK-3). Los cambios en las tareas se hacen
con el CLI (`backlog task edit …`), no editando los ficheros a mano; `auto_commit` está desactivado, así que los commits son manuales.

<!-- BACKLOG.MD GUIDELINES START -->
<!-- backlog.md-instructions-version: 1.57.4 -->
<CRITICAL_INSTRUCTION>

## Backlog.md Workflow

This project uses Backlog.md for task and project management.

**At the beginning of each conversation in this project, run `backlog instructions overview` before answering or taking action. Re-read it only if you have not read it yet in the current conversation.**

Use the overview to decide whether to search, read, create, or update Backlog tasks.

Before task lifecycle actions, read the matching detailed guide:
- `backlog instructions task-creation` before creating or splitting tasks
- `backlog instructions task-execution` before planning, changing status or assignee, adding a plan or implementation notes, or implementing task work
- `backlog instructions task-finalization` before checking acceptance criteria, writing final summaries, or moving tasks to terminal statuses

Use `backlog <command> --help` before running unfamiliar commands. Help shows options, fields, and examples.

Do not edit Backlog task, draft, document, decision, or milestone markdown files directly. Use the `backlog` CLI so metadata, relationships, and history stay consistent.

</CRITICAL_INSTRUCTION>
<!-- BACKLOG.MD GUIDELINES END -->

## Publicación (GitHub Pages)
* Organización `h-surfaces`; repositorio `h-surfaces.github.io` y web en `https://h-surfaces.github.io/` (`baseURL` de `config/production/hugo.toml`), compilada por `.github/workflows/hugo.yml`
  en cada push a `main` y a diario (fechas futuras). Fijar `HUGO_VERSION` igual que `hugo version` local.
* **Trampa:** `relURL` deja **sin tocar** las rutas que empiezan por `/` (no añade el subdirectorio del `baseURL`); hay que pasarle la
  ruta sin la barra inicial (`"projects/" | relURL`, `strings.TrimPrefix "/" $p | relURL`). Por eso los *render hooks* de enlaces e imágenes
  y `fn/resolve-file.html` quitan la barra. El `baseURL` de producción está en `config/production/hugo.toml` y el de `hugo.toml` es `http://localhost:1313/`: así `hugo server` (entorno development) sirve en la raíz sea cual sea el `launch.json` (el de la carpeta H-lab no lleva flags; poner el `baseURL` de producción en `hugo.toml` dejaba la vista previa sin CSS y con 404 en `/`).

## Entradas de ejemplo en borrador (TASK-25)
* Las 3 entradas del blog y las 5 de la galería (y los `_index.md` de `blog` y `gallery`) tienen `draft = true`; en producción no se publican y
  `header.html`/`footer.html` omiten las entradas de menú sin URL (`.URL` vacío cuando la página está en borrador; ojo: `.Page` no es nil). Ver en
  local con `hugo server -D` (el `launch.json` del repositorio lo lleva; el de la carpeta H-lab no, así que allí no se ven).
* Se borraron las copias de seguridad de fotos (`static/img/people/bak/`; siguen en el historial de git) y con ellas la exclusión de `static/` en `config/production/hugo.toml`. Decisión del usuario: **no** se excluye `static/gallery/` (los dos `.obj` de ejemplo se publican aunque
  no estén enlazados), para no tener que acordarse de quitar la exclusión al publicar entradas reales de la galería.
* Indicativo de borrador (TASK-27): `baseof.html` pone una banda `.draft-banner` bajo la cabecera y `draft-badge.html` una etiqueta en tarjetas y
  filas (blog, noticias, actividades, galería, proyectos, archivo del blog, portada) cuando `fn/page-status.html` devuelve «Draft», «Scheduled»
  (fecha futura, `-F`) o «Expired» (`expiryDate`, `-E`). Al añadir un listado o tarjeta nuevos de páginas hay que incluir `{{ partial "draft-badge.html" . }}`.
  En producción esas páginas no existen, así que no hay aviso en `public/` (solo la regla CSS).
* Visor 3D en entradas de blog: `{{< obj file="x.obj" >}}` funciona en cualquier página (la entrada debe ser un *page bundle* con el `.obj` al lado, o usar
  una ruta de `static/` o una URL). La entrada de prueba `content/blog/prescribed-curvature-rotational-surfaces/` lo usa con el catenoide (en `static/gallery/catenoid.obj`, ruta `/gallery/catenoid.obj`) y con una cuña (`wedge.obj`, en el bundle) con simetrías;
  las simetrías se declaran con `[[file]]` `role = "piece"` + `[symmetry]` en el frontmatter de la entrada (un solo grupo por entrada).

