# Fuentes de iconos (copia local)

Copia local de los conjuntos de iconos de los que `tools/build-icons.py` extrae los iconos que usa la web
(`themes/hlab/assets/css/icons.css`). No hace falta descargar nada para añadir un icono nuevo.

**Qué hay en esta carpeta.** Para no llenar el repositorio de miles de ficheros, aquí solo están los SVG de los iconos
que se usan (más las licencias y los `package.json`). Los conjuntos **completos** están comprimidos en
`full-sets.tar.gz` (unos 3 MB). Si añades al script un icono que no está en la carpeta, el script lo extrae solo del archivo
(y lo deja aquí, para que se versione).

| Carpeta | Conjunto | Versión | Licencia | Se usa para |
|---|---|---|---|---|
| `fontawesome-free/svgs/{solid,brands}/` | [Font Awesome Free](https://fontawesome.com/search?o=r&m=free) | 7.3.1 | iconos CC BY 4.0, código MIT (`LICENSE.txt`) | la mayoría de los iconos de interfaz y las marcas (Mastodon, Bluesky, Creative Commons) |
| `academicons/fonts/academicons.svg` | [Academicons](https://jpswalsh.github.io/academicons/) | 1.9.5 | fuente SIL OFL 1.1 (ver `README.md`) | arXiv, ORCID, Google Scholar, acceso abierto, DOI (el script lee los glifos de este fichero) |
| `mdi/svg/` | [Material Design Icons](https://pictogrammers.com/library/mdi/) | 7.4.47 | Apache 2.0 (`LICENSE`) | icono de PDF (`file-pdf-box`) |
| `custom/` | tus propios SVG | – | la de cada icono | cualquier icono suelto |
| `full-sets.tar.gz` | los tres conjuntos completos (todos los SVG, `meta.json` de MDI con nombres y etiquetas) | – | las anteriores | buscar y extraer iconos nuevos |

Los iconos de Font Awesome exigen atribución (CC BY 4.0): ya figura en la cabecera de `icons.css`, que genera el script.

## Cómo añadir un icono

1. **De uno de estos conjuntos.** Busca el nombre en el archivo (es el nombre del fichero sin `.svg`):

   ```bash
   tar -tzf tools/icon-sources/full-sets.tar.gz | grep -i pdf
   ```

   Para MDI, `mdi/meta.json` dentro del archivo trae también etiquetas y alias, y se puede buscar en
   [pictogrammers.com/library/mdi](https://pictogrammers.com/library/mdi/). Añade el nombre a la lista correspondiente
   al principio de `tools/build-icons.py` (`FA_SOLID`, `FA_REGULAR`, `FA_BRANDS`, `ACADEMICONS` o `MDI`).
2. **De cualquier otro sitio.** Guarda el SVG en `custom/<nombre>.svg` (un solo color, con `viewBox`; el color
   lo pone la web). Todos los ficheros de `custom/` se incluyen automáticamente, con el nombre del fichero.
3. Ejecuta, desde la raíz del proyecto:

   ```bash
   python3 tools/build-icons.py
   ```

   Un icono que no esté en la carpeta se extrae de `full-sets.tar.gz` automáticamente.
4. Úsalo en una plantilla con `{{ partial "icon.html" "nombre" }}` (o `<span class="icon icon-nombre"></span>`).
   Los nombres no se pueden repetir; el script avisa si falta un icono o hay un nombre duplicado.

Si necesitas una versión más nueva de un conjunto, sustituye su carpeta y regenera `full-sets.tar.gz` con el contenido del
paquete de npm correspondiente (`@fortawesome/fontawesome-free`, `academicons`, `@mdi/svg`) conservando la misma estructura.
