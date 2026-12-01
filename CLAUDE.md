# CLAUDE.md — Portfolio de Joan Ferre Vañó

Memoria del proyecto para futuras sesiones de Claude Code. Describe lo que **existe de verdad** en el repositorio (revisado el 01-12-2026). Si el código cambia, actualiza este archivo.

> Aviso: este repositorio se sirve como sitio estático (ver «Hosting»), así que los archivos de la raíz pueden ser accesibles públicamente, igual que `README.md`. Por eso este documento no incluye datos privados ni internos. No añadas nada sensible aquí.

---

## 1. Descripción del proyecto

Portfolio personal de **Joan Ferre Vañó** (Banyeres de Mariola, Alicante). Presenta dos facetas con una identidad común:

- **Programación** (prioridad estratégica: busca mejores oportunidades como programador).
- **Edición de vídeo** (visible y cuidada, sin mostrar trabajo que no exista).

Sitio **100 % estático**: HTML + CSS + JavaScript sin framework, sin bundler, sin `package.json`, sin dependencias. El JavaScript son módulos ES nativos y el CSS, varios archivos enlazados con `<link>`. El idioma es el español (`<html lang="es">`); el inglés está previsto para otra fase, no existe aún.

Sistema visual actual: **«Marfil»** (minimalismo cálido). Está **aprobado** por Joan: no se rediseña ni se reabren propuestas creativas sin que lo pida.

### Páginas (secciones públicas)

| Archivo | Papel |
|---|---|
| `index.html` | Portada: presentación, acceso a las dos áreas, proyecto destacado, una línea de contexto profesional, contacto |
| `dev.html` | Área **Programación**: proyecto principal, otros proyectos, stack, experiencia (resumen) |
| `video.html` | Área **Edición de vídeo**: introducción + piezas de vídeo (hoy tres, ver §13 y §15) |
| `batoilogic.html` | Ficha del proyecto BatoiLOGIC (proyecto final del ciclo DAM) |
| `about.html` | **Sobre mí**: cita propia, trayectoria detallada, formación |
| `contact.html` | Contacto: correo, perfiles, formulario (API propia, ver §7) |
| `ahora.html` | **Ahora**: qué está haciendo Joan este mes, con fecha de actualización (ver §13). Solo en el pie y la paleta |
| `equipo.html` | **Mi equipo**: grabación, edición, programación, servidor casero y próximas compras. En el pie, la paleta y Sobre mí |
| `youtube.html` | **Solo redirige a la portada** (conserva la URL antigua). No tiene contenido |

Git: el rediseño Marfil está en el commit `2f480e1`. Tras él hay cambios sin commitear (contenido, contacto, redirección). Consulta siempre `git status` antes de trabajar.

---

## 2. Reglas de trabajo acordadas con Joan (leer primero)

1. **No hacer `git commit`, `git push` ni despliegue sin autorización explícita.** Cada orden de «implementa» se entiende como cambios locales. Los commits y PR van **sin atribución**: nada de `Co-Authored-By` ni de ninguna línea que mencione a Claude.
2. **No reabrir la dirección creativa.** Marfil está aprobado. Hay que mantener paleta, tipografías, estructura y las pocas interacciones. Solo ajustes de composición necesarios para integrar contenido.
3. **No inventar contenido**: ni proyectos, ni clientes, ni métricas, ni habilidades, ni fechas, ni funciones, ni tecnologías. Solo se publica lo que Joan confirma. Los campos vacíos, textos entre corchetes o placeholders **no se publican**.
4. **No presentar una revisión de código como prueba visual o de ejecución.** Distinguir siempre lo implementado de lo realmente comprobado.
5. **No borrar recursos originales** (imágenes, CSS/JS antiguos, vídeos) sin su aprobación explícita.
6. **No cambiar el stack** ni instalar dependencias sin permiso.
7. No cambiar el destinatario del correo, la URL de la API del formulario ni los identificadores de servicios.
8. Responde en español.
9. **CV:** antes de sustituir `cv/joan-ferre-cv.pdf`, comprobar texto, aspecto y metadatos: sin teléfono, dirección postal ni fecha de nacimiento. El nombre del archivo no cambia (lo usan `about.html`, `contact.html` y la paleta en el JS).

Reglas de contenido ya decididas (aplican a cualquier cambio):

- Enlaces personales y de contacto públicos **solo**: correo, LinkedIn y GitHub. No añadir otras redes sociales ni promocionar canales personales. Siguen permitidos los enlaces técnicos de proyectos (repositorios, organizaciones de GitHub de un proyecto, GitBook, demos).
- YouTube solo puede aparecer como **alojamiento técnico** de un edit incrustado, nunca como promoción de un canal.
- **Excepción acordada para TikTok:** solo para ver las piezas «Último día en Múnich», «Motor y arquitectura» y «De Alicante a Múnich» (reproductor y enlace «Ver en TikTok» a cada vídeo). No enlazar el perfil ni usarlo en otro sitio.
- Nombre público de la empresa actual: **«Ondulados del Papel»** (no «de Papel»). No publicar duraciones calculadas («2 meses»); usar periodos con fechas confirmadas.
- No atribuir a Joan en solitario lo hecho en equipo. No decir que un repositorio está actualizado o revisado.
- No dar a entender que lo estudiado en el ciclo es dominio profesional avanzado.
- No cuantificar beneficios de herramientas propias (por ejemplo «ahorra horas») sin confirmación.

---

## 3. Estructura de archivos

```
joanferre/
├── index.html · dev.html · video.html · about.html · contact.html · batoilogic.html
├── ahora.html · equipo.html
├── youtube.html                  Redirección a index.html (meta refresh + JS, noindex)
├── 404.html                      Página de error (noindex; TODAS sus URL son completas)
├── css/                          Varios <link>, sin @import ni compilación (ver §6)
│   ├── tokens.css                ÚNICO sitio de los tokens
│   ├── base.css · layout.css
│   ├── componentes/              botones · cabecera · pie · listas · formulario · piezas
│   │                             linea-tiempo · paleta · montaje
│   ├── paginas/                  portada · programacion · sobre-mi · equipo
│   └── animaciones.css           Se carga siempre la última
├── js/                           Módulos ES (ver §7)
│   ├── main.js                   Importa lo común
│   ├── comun/                    utilidades · revelado · tema · correo · reloj
│   │                             transiciones · paleta · consola
│   └── paginas/                  formulario · piezas-video · despiece
│                                 linea-tiempo · demo-silencios · cita · resumen-ahora
├── _herramientas/                NO se publica (Jekyll excluye lo que empieza por «_»)
│   ├── servir.ps1                Servidor local (ver §4)
│   └── banner_linkedin_joan_v5.html   Generador de banner (1584×396), independiente
├── fonts/                        Bricolage Grotesque e Inter (woff2) + licencias OFL
├── sitemap.xml                   Las 8 páginas activas (sin youtube.html)
├── cv/joan-ferre-cv.pdf          CV enlazado desde Sobre mí, Contacto y la paleta
├── images/                       Por tipo
│   ├── og.png                    Imagen al compartir, 1200×630 (estilo Marfil)
│   ├── favicon/                  ico, 16, 32, apple-touch-icon, android-chrome 192/512
│   ├── video/                    Pósters de vídeo en WebP (los PNG originales, IGNORADOS por git)
│   ├── equipo/                   Despiece de la cámara, versión clara y oscura (MP4, WebM, 2 WebP cada una); despiece.mp4 original, IGNORADO por git
│   └── perfil/                   profile.webp (Sobre mí y datos estructurados); profile.png, IGNORADO por git
├── preview-dev/                  Muestras de desarrollo (IGNORADA por git; ver §14)
├── .review/                      Capturas de revisión local (IGNORADA por git)
├── README.md                     Resumen y cómo añadir una pieza de vídeo
├── CLAUDE.md                     Este archivo
└── .gitignore                    .claude, preview-dev/, .review/, images/video/*.png, images/perfil/profile.png, images/equipo/despiece.mp4
```

El módulo más largo es `formulario.js` (unas 300 líneas); las hojas CSS rondan las 100 como mucho.

---

## 4. Hosting y cómo ejecutarlo

- **URL pública:** `https://joanferrevano.github.io/joanferre/` (confirmada por Joan; más adelante comprará un dominio, ver «Cambiar a dominio propio»).
- **Hosting:** GitHub Pages desde la rama `main` (raíz), según `README.md` y el remoto `origin = joanferrevano/joanferre`. No hay `CNAME`, workflows ni `_config.yml`. **No se ha verificado la configuración real de Pages.**
- Como el repositorio se llama `joanferre`, el sitio puede servirse bajo un subdirectorio (`usuario.github.io/joanferre/`). Por eso **todas las rutas son relativas** (sin `/` inicial). Mantenlo así.
- No dependas de URLs sin extensión (`/programacion`): con hosting estático la ruta es `dev.html`, `video.html`, etc.

### Cambiar a dominio propio

La URL base `https://joanferrevano.github.io/joanferre/` está escrita **solo** en estos sitios:

| Archivo | Etiquetas |
|---|---|
| `index.html`, `dev.html`, `video.html`, `about.html`, `contact.html`, `batoilogic.html`, `ahora.html`, `equipo.html` | `<link rel="canonical">`, `og:url`, `og:image` |
| `index.html` | `url` e `image` de los datos estructurados `Person` (JSON-LD) |
| `404.html` | todos sus `href` y `src` internos (se sirve desde cualquier ruta, no puede usar rutas relativas) |
| `sitemap.xml` | los `<loc>` |

Todo se cambia en un paso (PowerShell, desde la raíz del repo; sustituye `DOMINIO`):

```powershell
$old = 'https://joanferrevano.github.io/joanferre/'; $new = 'https://DOMINIO/'
$utf8 = New-Object System.Text.UTF8Encoding $false
Get-ChildItem *.html, sitemap.xml | ForEach-Object {
  $t = [IO.File]::ReadAllText($_.FullName, $utf8)
  if ($t.Contains($old)) { [IO.File]::WriteAllText($_.FullName, $t.Replace($old, $new), $utf8) }
}
```

Además, fuera de ese reemplazo:
- Archivo `CNAME` en la raíz con el dominio (o configurarlo en GitHub → Settings → Pages, que lo crea) y DNS del proveedor apuntando a GitHub Pages.
- Crear `robots.txt` con `Sitemap: https://DOMINIO/sitemap.xml` (hoy no existe a propósito: en una web de proyecto los buscadores no lo leen).
- Google Search Console: añadir la propiedad del dominio y enviar de nuevo el sitemap.
- API del formulario: solo acepta el `Origin` `https://joanferrevano.github.io` (CORS). Añadir el dominio nuevo en el servidor de la API; si no, el formulario dejará de enviar.
- Actualizar la URL en este archivo y en `README.md` si aparece.

`images/og.png` no contiene la URL: no hay que regenerarla.

### Ver en local

- **Con servidor, siempre:** los módulos ES no funcionan con `file://` (doble clic: se ve el contenido, pero sin funciones de JS). Desde la raíz del repo:
  ```powershell
  powershell -ExecutionPolicy Bypass -File _herramientas\servir.ps1
  ```
  y abre `http://localhost:8765/` (Ctrl+C para pararlo). Las rutas inexistentes devuelven `404.html` con las URL publicadas cambiadas por las locales.

- En esta máquina **no hay `node`, `python` ni `gh`**. Sí hay **Microsoft Edge** (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`) y Chrome.
- Capturas headless (sin instalar nada):
  ```bash
  msedge.exe --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=5000 --window-size=1440,2400 \
    --screenshot=C:/ruta/captura.png http://localhost:8765/index.html
  ```
- **Móvil:** Edge headless impone un ancho mínimo de ventana (~500 px), así que una captura a `--window-size=390,...` sale recortada. Para probar móvil de verdad, carga la página dentro de un `<iframe width="390">` en una página auxiliar (fuera del proyecto) y ábrela con `--allow-file-access-from-files`; así las media queries responden al ancho del iframe. Con el mismo truco se mide el desbordamiento (`documentElement.scrollWidth` vs `clientWidth`) a 320, 390, 768 y 1440 px.
- Guarda archivos temporales fuera del repo (scratchpad de la sesión). Las capturas de revisión, si se guardan en el proyecto, van a `.review/` (ignorada).

---

## 5. HTML

### Esqueleto común (las 8 páginas activas)

1. `<head>`: `charset`, `viewport`, `<title>`, `meta description`, `canonical`, etiquetas Open Graph y `twitter:card` (URLs absolutas, ver §4; `index.html` lleva además el JSON-LD `Person`), `theme-color #FAF7F2`, favicons (ico, 32, 16, apple-touch), `<link rel="preload">` de `fonts/bricolage-latin.woff2`, las hojas de estilo (§6), los `modulepreload` de `js/comun/` y un `<script>` inline que añade la clase `js` a `<html>` (ver §7).
2. `<a class="skip-link" href="#contenido">` (enlace de salto).
3. `<header class="site-header">` con `.wordmark` («Joan Ferre») y `<nav class="nav" aria-label="Principal">` con **Programación · Edición · Sobre mí · Contacto**.
4. `<main id="contenido">` con las secciones.
5. `<footer class="site-footer">`: bloque de contacto («¿Tienes algo en mente?», correo, GitHub, LinkedIn, enlace al formulario) y pie con copyright (`<span data-year>`) y navegación secundaria. En `contact.html` el pie es mínimo (sin el bloque de contacto, con unos pocos `style` inline).
6. Al final del `<body>`: `<script type="module" src="js/main.js">` y, después, un `<script type="module">` por cada módulo de `js/paginas/` que use esa página.

La cabecera y el pie están **duplicados a mano** en cada página (no hay plantillas). Cualquier cambio de navegación o contacto se hace en las 8 páginas (y mantén `aria-current` correcto).

### Contenido por página

- **`index.html`:** `.hero` (H1 `.hero__title` «Joan Ferre.» con el punto en `.dot`; `.hero__grid` con la línea «Programador y editor de vídeo.» y, a la derecha, la frase «Cuento historias reales. También las programo.» + localidad) → `.areas` con dos `.area` (Programación, Edición de vídeo) → `.feature` con BatoiLOGIC (resumen) → dos `.context`: «Experiencia» (actual y anterior, con enlace a Sobre mí) y «Ahora» (frase traída de `ahora.html`, §11) → footer de contacto. Un comentario HTML marca dónde añadir un segundo destacado cuando haya una pieza de edición real.
- **`dev.html`:** `.page-head` (H1 «Programación») → `.feature` «Proyecto principal» (BatoiLOGIC, enlaces a ficha, memoria GitBook y organización GitHub) → «Otros proyectos» en dos `.group` de `.rows` («Herramientas y aplicaciones»; «Videojuegos y realidad virtual») → `dl.stack` (Lenguajes · Frameworks y plataformas · Datos y despliegue) → «Experiencia» (resumen de 2 filas con enlace a Sobre mí) → puente `.areas` hacia Edición.
- **`video.html`:** `.page-head` (H1 «Edición de vídeo») → piezas (`.pieces`, hoy tres verticales alojadas en TikTok, en este orden: «Último día en Múnich», «Motor y arquitectura», «De Alicante a Múnich») → un bloque «¿Tienes un proyecto de vídeo?» con botón a `contact.html` → puente `.areas` hacia Programación.
- **`about.html`:** `.page-head.page-head--photo` (H1 «Joan Ferre Vañó» y foto a la derecha; debajo en ≤960) → cita propia (`.quote`) → «Trayectoria» (2 `.row--3`: empresa actual y prácticas anteriores, con datos y funciones) → «Formación» (ciclo superior con detalle y proyecto final enlazado; bachillerato como `.row--minor`; inglés) → `.areas` hacia las dos áreas.
- **`batoilogic.html`:** breadcrumb «Programación / Proyecto» → `dl.facts` → botones (memoria, GitHub) → «El proyecto» (`.split`) → «Aplicaciones» (5 `.row--3`) → «Tecnología» (`dl.facts`, 9 elementos) → «Mi contribución» (5 `.row--3` con `.row__wide`) → `.areas` hacia Programación y Edición.
- **`contact.html`:** `.page-head` → `.contact-grid` con `.contact-grid__info` (correo, perfiles profesionales GitHub/LinkedIn) y `.contact-grid__form` (formulario). Sin bloque de «otras redes».
- **`ahora.html`:** `.page-head` (H1 «Ahora» y «Actualizado: mes año» en `.lead`, con `<time>`) → una lista `.rows` de `.row--3`, un bloque por tema (Trabajo, Proyectos, Editando, Aprendiendo), con la etiqueta en `<h2 class="eyebrow">`.
- **`equipo.html`:** `.page-head.page-head--despiece` (H1 «Mi equipo» y, a la derecha, `figure.despiece`, §7; debajo en ≤960) → la misma lista `.rows` (Grabación, Edición, Programación, Servidor casero, Próximamente). Sin enlaces de afiliado ni de tiendas.
- **`youtube.html`:** documento mínimo con `<meta http-equiv="refresh" content="0; url=index.html">`, `location.replace('index.html')` y un enlace de respaldo «Ir a la portada». Enlaza `tokens`, `base`, `layout` y `botones` por estética. Su contenido antiguo vive solo en el historial de git.

### Accesibilidad en el marcado

- Un solo `<h1>` por página. Jerarquía: H1 → H2 de sección → H3 de grupo/entrada → H4 de fila de proyecto (`dev.html`).
- Secciones con `aria-labelledby`/`aria-label`. Flechas decorativas con `aria-hidden="true"`. Enlaces externos con `target="_blank" rel="noopener"` y `aria-label` descriptivo en los enlaces «GitHub ↗» de cada proyecto.
- Navegación: la sección actual se marca con `aria-current="page"` en el `<a>` correspondiente (en `batoilogic.html`, `aria-current="true"` sobre «Programación», porque es una ficha de esa área).

---

## 6. CSS — `css/`

Varias hojas enlazadas con `<link>` en el `<head>` (se descargan en paralelo; **sin `@import`**). Todo el diseño parte de los tokens de `css/tokens.css`: para cambiar color, tipografía, espaciado, anchos, radios o tiempos, edita solo ese archivo.

### Reparto y orden de carga

El orden de los `<link>` es parte de la cascada: no lo cambies.

| Orden | Archivo | Contiene | Páginas |
|---|---|---|---|
| 1 | `tokens.css` | `:root` claro y oscuro | todas |
| 2 | `base.css` | fuentes, reset, tipografía, `.sr-only`, `.skip-link` | todas |
| 3 | `layout.css` | `.wrap`, `.section`, `.page-head`, `.section-head`, `.split`, `.availability` | todas |
| 4 | `componentes/botones.css` | enlaces, botones, copiar correo | todas |
| 5 | `componentes/cabecera.css` | cabecera, navegación, botón de tema | las 8 y 404 |
| 6 | `componentes/pie.css` | pie y bloque de contacto | las 8 y 404 |
| 7 | `componentes/listas.css` | `.area`, `.feature`, `.context`, `.row`, `.group`, `.facts` | todas menos Contacto |
| 7 | `componentes/formulario.css` | `.contact-grid`, `.form` | Contacto |
| 8 | `componentes/piezas.css` | piezas de vídeo | Edición |
| 8 | `componentes/linea-tiempo.css` | línea de tiempo | Programación, Sobre mí, BatoiLOGIC |
| 9 | `componentes/paleta.css`, `montaje.css` | paleta y vista de montaje | las 8 y 404 |
| 10 | `paginas/*.css` | `portada` (hero) · `programacion` (stack, demo) · `sobre-mi` (foto, cita) · `equipo` (despiece) | la suya |
| 11 | `animaciones.css` | entradas, revelados, View Transitions, movimiento reducido | todas, **la última** |

`youtube.html` solo carga `tokens`, `base`, `layout` y `botones`. Cada archivo lleva dentro, en este orden, sus reglas base, su `:hover`, sus `@media` y su `@media print`. Los estilos de la muestra de vídeo viven en `preview-dev/`.

### Paleta (tokens)

| Token | Valor | Función |
|---|---|---|
| `--ivory` | `#FAF7F2` | Fondo general |
| `--bone` | `#F1ECE4` | Superficies: `.feature`, escenario de vídeo, hover de filas de área |
| `--sand` | `#E8E1D6` | Hover de botones outline y del contacto de la cabecera |
| `--line` | `#DDD5C8` | Divisores decorativos |
| `--line-strong` | `#8A8176` | Contornos de controles, subrayado de enlaces |
| `--charcoal` | `#24201C` | Texto principal, títulos, botón primario |
| `--stone` | `#5E564D` | Texto secundario, metadatos |
| `--clay` | `#A94A2A` | **Único acento**: foco, indicador de sección actual, punto del H1, hover de enlaces |
| `--clay-deep` | `#8C3B1F` | Acento en hover (botones, enlaces) |
| `--error` / `--ok` | `#B3261E` / `#2F6B3F` | Avisos del formulario |

**Tema oscuro («Marfil de noche»)**, aprobado el 26-11-2026. Mismos tokens con otros valores: `--ivory #1A1714`, `--bone #231F1B`, `--sand #2E2924`, `--line #3A342E`, `--line-strong #7D746A`, `--charcoal #F1ECE4`, `--stone #B8AFA3`, `--clay #E08A66`, `--clay-deep #EDA27F`, `--error #F2968F`, `--ok #8FC9A0`. Los nombres describen el papel en el tema claro (`--charcoal` es «texto», `--ivory` es «fondo»). El bloque está **repetido dos veces** en `tokens.css` (sistema y elección manual): cambia ambos. Solo se aplica en pantalla. Contrastes calculados sobre `--ivory`/`--bone`/`--sand`: texto y acentos entre 5,48:1 y 15,18:1; borde de control entre 3,14:1 y 3,89:1.

Contrastes del tema claro **calculados con fórmula WCAG** (no con herramienta externa), que cumplen AA para texto: carbón/marfil 15,14:1; carbón/hueso 13,75; gris/marfil 6,74; gris/hueso 6,13; gris/arena 5,55; arcilla/marfil 5,31; arcilla/hueso 4,83 (el más ajustado); arcilla oscura/marfil 7,12; marfil/carbón 15,14; borde de control 3,58:1. Si cambias un color, recalcula estas combinaciones.

### Tipografía

- **Titulares y wordmark:** `--font-display` = *Bricolage Grotesque* (variable, pesos 500–800; usa 600 en H2/H3, 700 en H1 y hero). Interlineado ajustado y tracking negativo (`-0.025em` a `-0.045em`).
- **Cuerpo, navegación, metadatos:** `--font-text` = *Inter* (400–600). Cuerpo 17 px (`--fs-body`).
- Escala fluida con `clamp()`: `--fs-hero` (3,5–9,25 rem), `--fs-h1`, `--fs-area`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-small`, `--fs-meta`.
- `.eyebrow`: Inter 600, 13 px, mayúsculas con tracking 0,09em, color `--stone`. `.meta`: 13 px, minúsculas.
- Fuentes **autoalojadas** en `fonts/` (descargadas de Google Fonts con sus textos de licencia SIL OFL). Si faltan, caen a `Segoe UI`/`system-ui`.
- `text-wrap: balance` en titulares y `pretty` en párrafos; medida de lectura `--w-text: 62ch`.

### Espaciado, anchos y radios

- Escala de 4 px: `--s-1` (0,25 rem) … `--s-10` (8 rem). Separación vertical de sección: `--section: clamp(4rem, 9vw, 8rem)`.
- Contenedor `.wrap`: máximo `--w-page: 1200px`, márgenes laterales `--gutter: clamp(1.25rem, 4vw, 3rem)`.
- Radios: `--r-s` 8 px, `--r-m` 12 px, `--r-l` 24 px. **Las esquinas son un detalle secundario**: no hay que aplicarlas por sistema.

### Componentes (clases reales) y composición

- **Rejillas de 12 columnas** (con `column-gap: var(--s-5)`): `.hero__grid`, `.feature`, `.context`, `.split`, `.site-footer__top`, `.contact-grid`. En la práctica las zonas se reparten así: etiqueta/lateral en columnas 1–3 y contenido en 5–12 (`.feature__side`/`__main`, `.split`, `.context`); título del pie 1–6 y contacto 8–12; contacto: info 1–5 y formulario 7–12. El reparto 7/5 era una orientación; adáptalo al contenido real.
- `.area` (fila grande de acceso): rejilla `6fr / 4fr / auto`, nombre en `--fs-area`, fondo `--bone` al pasar el ratón, flecha que se desplaza 8 px. Separada por filete `--line`.
- `.feature`: superficie `--bone` con `--r-l` y relleno fluido; título con `clamp(2.25rem, 7vw, 5.5rem)` y `overflow-wrap: anywhere` (necesario a 320 px).
- `.rows` / `.row`: filas separadas por filetes. `.row` (proyectos) = 4 columnas `3fr / 5fr / 2.4fr / 6rem` (nombre, descripción, tecnología, enlace). `.row--3` (experiencia, formación, ficha) = `3fr / 5fr / 4.4fr`. `.row__wide` ocupa columnas 2–fin. `.row--minor` reduce peso visual. `.row__facts` (datos en líneas) y `.row__list` (lista con guion fino) se usan en la experiencia detallada.
- `.stack` y `.facts`: 3 columnas → 2 (≤960) → 1 (≤640).
- `.piece` (vídeo): ver §7 y §13.
- Botones: `.btn` (carbón relleno, marfil texto, radio 12 px, hover arcilla oscura) y `.btn--outline`. Enlaces: `.link` (subrayado `--line-strong`, hover arcilla) y `.link-arrow` (flecha que se mueve 4 px).
- Cabecera: `.site-header` sticky en escritorio con filete inferior. `.nav a` tiene un subrayado de 2 px en arcilla que **crece de izquierda a derecha** (`scaleX`) en hover y en la sección actual (`[aria-current]`). `.nav__contact` es un botón outline que, si es la página actual, se rellena de carbón.
- Formulario: campos con borde `--line-strong`, foco con contorno arcilla de 3 px; `.form__trap` = honeypot fuera de pantalla; `.form__aviso.is-error|is-warn|is-ok` coloca el color de los avisos.

### Animaciones

Tokens: `--dur` (220 ms, hover y foco), `--dur-slow` (420 ms, filas y transición entre páginas), `--dur-enter` (600 ms, entradas y filetes), `--stagger` (60 ms), `--ease` y `--ease-out`. Solo `opacity` y `transform` (más los cambios de color en hover).

1. **Entradas al cargar** (CSS puro): `.rise` en cabeceras de página; en la portada, `.mask` (el nombre sube desde una máscara y el punto entra el último) y `.beat` (la frase en dos tiempos, todo por debajo de 1 s); en Edición, `.wipe` (barrido horizontal del título).
2. **Al hacer scroll:** `.js .reveal` (bloques) y `.js .stagger` (sus hijos entran escalonados; en `.row` y `.area` el filete se dibuja de izquierda a derecha y las listas de funciones entran en cascada).
3. **Cita de Sobre mí:** `paginas/cita.js` la divide en palabras, que aparecen una sola vez.
4. **Entre páginas:** View Transitions nativas (`@view-transition`), con fundido, cabecera quieta, subrayado de sección que se desliza y **título compartido**: un acceso con `data-vt-title="destino.html"` dentro de `.area` o `.feature` viaja hasta el `<h1>`. Intervienen el script del `<head>` (`pagereveal`, clases `vt-*`) y `comun/transiciones.js` (`pageswap`). Sin soporte, se navega sin transición.
5. **Hover y foco:** flechas, nombre y «↗» (`.row__arrow`) en filas con enlace, trazo bajo el campo enfocado, entrada del aviso del formulario.

Los `:hover` van en el bloque `@media (hover: hover) and (pointer: fine)` del archivo del componente: añade ahí los nuevos. `prefers-reduced-motion` anula duraciones y retrasos, desactiva la transición entre páginas y deja todo visible.

### Responsive (ver también §9)

Dos puntos de corte: `max-width: 960px` (tablet) y `max-width: 640px` (móvil). No hay estilos mobile-first separados: se parte del diseño de escritorio y se reduce.

---

## 7. JavaScript — `js/`

Módulos ES nativos (`type="module"`), sin librerías. Estilo ES5 con `import`/`export` (más `async/await` en el formulario). **No hay variables globales:** lo que se comparte se exporta e importa.

- **Todas las páginas** (y `404.html`) cargan `main.js`, que importa `js/comun/`: `utilidades` (movimiento reducido, avisos para lector de pantalla), `revelado`, `tema`, `correo`, `reloj` (año y hora), `transiciones`, `paleta`, `consola`. Cada `<head>` los declara con `modulepreload`. El orden de los `import` importa: `tema` crea su botón antes que `paleta`.
- **Cada página**, además, solo lo suyo (`js/paginas/`):

| Módulo | Páginas |
|---|---|
| `formulario` | Contacto |
| `piezas-video` | Edición |
| `despiece` | Mi equipo |
| `linea-tiempo` | Programación, Sobre mí, BatoiLOGIC |
| `demo-silencios` | Programación |
| `cita` | Sobre mí |
| `resumen-ahora` | Portada: trae el `data-resumen` de `ahora.html` |

Funciones:

1. **Señal de carga:** `document.documentElement.setAttribute('data-ready','1')` en `main.js`, una vez cargados los módulos comunes.
2. **Año del pie:** rellena todos los `[data-year]` con el año actual.
3. **Revelado al hacer scroll** (`revelado.js`, que también escalona los `.stagger`): `IntersectionObserver` (umbral 0,12, margen inferior −8 %) sobre `.reveal`, que añade `.is-in` una sola vez. Si hay `prefers-reduced-motion` o no existe `IntersectionObserver`, marca todo como visible.
4. **Vídeo bajo demanda:** para cada `a.video-facade[href]` cuyo enlace sea un vídeo de TikTok (`tiktok.com/@usuario/video/ID`) o de YouTube (`watch?v=ID`, `youtu.be/ID`, `shorts/ID`), añade `role="button"`; al hacer clic (o pulsar **Espacio**; **Enter** ya activa el enlace) sustituye la «fachada» por un `<iframe>` (`tiktok.com/player/v1/<ID>` o `youtube-nocookie.com/embed/<ID>`), con `title` (de `data-title`), `allow`, `allowFullscreen`, `referrerPolicy` y le da foco. Dentro de `.piece` añade además `.piece__link` («Ver en …») y `.piece__note` («Al reproducir se carga …, que puede usar cookies.»). **No se pide nada a la plataforma hasta que el visitante lo pide** (sin scripts externos); sin JS, la fachada es un enlace al vídeo.
5. **Formulario de contacto** (`#contact-form`, aviso en `#form-aviso`, botón `#form-submit-btn`):
   - Honeypots `name="website"` y `name="web"` (si alguno viene relleno, simula éxito sin enviar).
   - Bloqueo por ráfaga: 3 envíos en 2 min → bloqueo de 15 min. Cooldown de 90 s entre envíos. Botón deshabilitado 60 s tras un envío correcto. Solo cuentan los envíos correctos. Estado en `localStorage` (`jfv_form_last`, `jfv_form_times`, `jfv_form_block`).
   - Validación en cliente con los límites de la API: nombre 1–100, email ≤ 200, mensaje ≥ 10, como mucho 3 enlaces (`http://`, `https://`, `www.`). El asunto es obligatorio (≤ 150). Errores junto a cada campo (`#<campo>-error`) y contador `#mensaje-contador`.
   - La API no tiene campo de asunto: se envía al principio del mensaje (`Asunto: …` + línea en blanco). Los 3000 caracteres y los 3 enlaces se cuentan sobre ese texto completo.
   - API propia `https://joan-server.tail3972b3.ts.net/contacto` (**no cambiar**; sin claves). `GET /token` al cargar la página (tope 5 s) y `POST /mensaje` en JSON `{nombre, email, mensaje, token, web}` (tope 8 s). El token sirve para un mensaje, exige 3 s de antigüedad y caduca a las 24 h.
   - Respuestas: 200/201 éxito; 400 `validacion` muestra `detalle` junto a `campo`; 429 y 413 muestran `detalle`; cualquier otra cosa (red, tiempo, CORS, 403, 5xx, sin token) muestra «Ahora mismo no puedo recibir mensajes por aquí…» con el correo y el botón de copiar, sin borrar lo escrito. No hay servicio de respaldo.
   - La API solo acepta el `Origin` publicado: desde local (`file://` o `localhost`) siempre sale el aviso anterior.
   - Bajo el botón: «Guardo tu mensaje 12 meses solo para responderte.»
   - Los avisos usan **clases** (`is-error`/`is-warn`/`is-ok`), no colores en línea.
   - El `<form>` no tiene atributo `action`: sin JS no se puede enviar (hay un `<noscript>` con el correo directo).
   - **No envíes mensajes reales para probar** (cada uno avisa al móvil de Joan; límite de 3 cada 10 min por IP): simula `fetch`.

6. **Tema claro/oscuro:** inserta `.theme-toggle` en `.site-header__inner`. Sin elección guardada sigue a `prefers-color-scheme`; la elección se guarda en `localStorage` (`jfv_theme`) solo si difiere del sistema. Actualiza `theme-color` y funde con View Transitions (salvo movimiento reducido o sin soporte).
7. **Copiar correo:** envuelve cada `.site-footer__mail` / `.contact-mail` en `.mail-copy` y añade `.copy-btn` (estados `idle`/`ok`/`error` y aviso para lectores de pantalla).
8. **Hora local:** «Banyeres de Mariola, HH:MM» (`Europe/Madrid`) en `.site-footer__bottom`.

9. **Filas escalonadas** (`revelado.js`) y **cita por palabras** (`cita.js`).
10. **Título compartido entre páginas** (`transiciones.js`).
11. **Línea de tiempo** (`linea-tiempo.js`): en las páginas con dos o más `<section id="sec-…" data-clip="Nombre">` (`dev`, `about`, `batoilogic`) inserta `nav.timeline` bajo la cabecera. Cada clip mide en proporción a su sección y enlaza a ella; muestra la sección actual y un cabezal. Con el foco dentro, J y L van a la anterior o siguiente. En móvil (≤640) es una raya fija de 3 px, solo informativa (`inert`). No muestra tiempos ni duraciones.
12. **Paleta de comandos** (`paleta.js`): `<dialog>` que se abre con Ctrl+K / ⌘K o con `.palette-toggle` en la cabecera. Ir a páginas y secciones, copiar correo, descargar el CV, cambiar tema, abrir GitHub o LinkedIn (solo esas dos redes). Una página nueva se añade a mano a la lista `commands`. Sus rutas se resuelven desde la raíz del sitio (según la ruta de `paleta.js`), para que funcionen en `404.html`.

El formulario, además, enfoca el campo que falla (`aria-invalid` + `aria-describedby`) y muestra «Enviado ✓» antes de la espera.

13. **Demo «cortar silencios»** (`demo-silencios.js`): se añade a la fila con `data-demo="silencios"` de `dev.html`. Es una **ilustración** marcada como tal; solo representa lo que hace el script (detectar silencios con FFmpeg y unir el resto). No añadas cifras de ahorro.
14. **Consola y Konami** (`consola.js`): saludo con el correo de contacto y el GitHub y, con ↑↑↓↓←→←→BA, una «vista de montaje» (rejilla de 12 columnas y márgenes de seguridad). Se cierra con Esc; se ignora al escribir o con la paleta abierta.
15. **Despiece de la cámara** (`despiece.js`, `equipo.html`): `figure.despiece` en la cabecera de la página. Sin tarjeta: bordes difuminados con `mask-image`; hay **una versión del vídeo por tema** (`despiece-*` y `despiece-oscuro-*`); en claro, `multiply` sobre el marfil; en oscuro, `brightness(0.91)` iguala el fondo del vídeo (decodifica algo más claro) con `#1A1714`; medir píxeles si cambia el vídeo o el color (tokens `--despiece-*`, repetidos en los dos bloques del tema oscuro). `.despiece__card` es una ventana que recorta las 20 filas superiores del vídeo; en una columna (≤960) la cámara montada sube un 21,2 % (`--sube`, `--p`), que se retira antes del 40 % del avance. El HTML lleva una imagen por tema (`<picture>` con `loading="lazy"`: la oculta no se descarga); con JS se añade encima un `<video>` sin reproducción, cuya posición sigue al scroll acercándose por pasos, y la sección recibe `.is-scrubbing`: su `.wrap` queda `sticky` durante `--recorrido` (600 px; 900 px en ≤960) y después la página sigue normal. El `.wrap` necesita `background: var(--ivory)`: sin él, `sticky` aísla la mezcla y aparece un rectángulo blanco. Con menos de 560 px de alto no se fija. Se descarga solo el vídeo del tema activo, al cargar la página con el navegador libre; solo hay un `<video>` en la página: al cambiar de tema se destruye (con su descarga) y, 200 ms después del último cambio, se crea el del tema activo en el mismo punto (por avance, no por segundos: tienen 121 y 122 fotogramas). Con `prefers-reduced-motion` no se descarga ni se fija nada y se ve la imagen final del tema activo; sin JS queda la imagen inicial; si el vídeo falla, se quita y deja de fijarse. **WebM primero y MP4 de respaldo**: los WebM muestran una franja de color (rosa el claro, verde el oscuro) en las filas 0–10 al decodificarse por GPU, oculta por el recorte de la ventana; si se cambia el recorte, volver a comprobarlo. La lente oscura sube hasta la fila 50 a mitad del recorrido (la clara, hasta la 202). Si se regenera el vídeo: 720×1180, sin audio, un fotograma clave cada 6, y actualizar sus dos WebP y medir de nuevo hasta dónde llegan las piezas.

Los controles de 6 a 8, la línea de tiempo, la paleta y la demo se crean con JS (no están en el HTML): sin JS no aparecen botones muertos.

### Script inline del `<head>` y degradación

Cada página incluye un `<script>` en el `<head>` que añade la clase `js` a `<html>`, aplica el tema guardado (`data-theme`, antes de pintar para evitar destellos) y, tras 3 s, añade `reveal-fallback` si `data-ready` no se ha puesto (por si el JS falla): esa clase fuerza `.reveal` y `.stagger` a visibles. El script del `<head>` también recibe la transición entre páginas (`pagereveal`). Resultado: **el contenido principal siempre se ve**, con o sin JS.

### Estadísticas (GoatCounter)

Sin cookies, código `joanferre`; panel en `https://joanferre.goatcounter.com`. Las 8 páginas activas y `404.html` cargan `https://gc.zgo.at/count.js` (`async`) justo después de los módulos. `youtube.html` no, para no contar dos veces. El script de GoatCounter no cuenta las visitas desde `localhost` ni `file://`. Una página nueva debe incluirlo. Es el único script de terceros que se carga al abrir una página. La línea final del pie dice «Estadísticas sin cookies.» (las 8 páginas y `404.html`): si cambian las estadísticas, revisa que siga siendo cierto.

### Lo que NO hay

Ni cursor personalizado, ni scroll secuestrado, ni sonido, ni menú hamburguesa, ni librerías de animación.

---

## 8. Diseño — identidad y criterios

**Concepto:** «Marfil». Papel cálido y tinta de carbón, con una sola marca de color (arcilla). Cercano por la paleta y la tipografía; formal por la alineación, los filetes y la contención.

Decisiones deducibles del código y acordadas con Joan:

- La personalidad sale de la **escala tipográfica** (hero y nombres de área muy grandes, tracking cerrado), la **composición asimétrica** y el reparto de espacio, no de efectos.
- **Programación primero, Edición sin empequeñecerse:** en portada y en puentes, las dos áreas usan el mismo componente `.area` y el mismo tamaño; la prioridad se expresa por el orden.
- Las áreas se distinguen por **cómo se presenta el contenido**, no por colores: Programación = proyectos y soluciones en filas con filetes y metadatos; Edición = visionado, con el vídeo sobre una superficie `--bone` en su proporción real.
- Superficie `--bone` reservada: `.feature` y escenario de vídeo. No convertir todo en bloques beige iguales.
- El **punto arcilla**, las esquinas redondeadas y las animaciones son detalles secundarios: no deben aparecer en todos los elementos por sistema. El punto solo está en el H1 de la portada.
- Sin sombras, sin degradados, sin iconos decorativos, sin tarjetas idénticas en rejilla.
- Hay **un solo acento**; no añadir colores por profesión ni por plataforma.
- Accesibilidad como requisito: foco visible (`:focus-visible` con contorno arcilla de 3 px), enlaces con subrayado, nada importante solo en hover, `prefers-reduced-motion`.

---

## 9. Responsive

- **Escritorio (> 960 px):** rejillas de 12 columnas, cabecera sticky en una línea, `.area` con tres columnas.
- **Tablet (≤ 960 px):** las rejillas de 12 columnas pasan a **una sola columna** (importante: con la suma de huecos de 11 gaps, a anchos pequeños desbordaban); `.area` pasa a 2 columnas (nombre + flecha, descripción debajo); `.row` pasa a nombre + enlace con descripción y tecnología debajo; `.stack` y `.facts` a 2 columnas; escenario vertical de vídeo más estrecho (`20rem`).
- **Móvil (≤ 640 px):** la cabecera deja de ser sticky y se apila en dos líneas (wordmark arriba, los 4 enlaces debajo con `flex-wrap`, sin menú hamburguesa ni JS); `.stack`/`.facts` a 1 columna; formulario a 1 columna; escenario vertical a `min(100%, 22rem)`; `.feature` con radio menor.
- Probado (medido por código) sin desbordamiento horizontal a 320, 390, 768 y 1440 px en todas las páginas activas. Revisión visual hecha con Edge headless; **no** se ha probado en Safari, Firefox ni en dispositivos reales.

---

## 10. Assets

| Recurso | Estado |
|---|---|
| `fonts/*.woff2` (4) + `OFL-*.txt` | En uso (Bricolage e Inter; licencias incluidas) |
| `images/favicon/*` | `favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png` enlazados en el `<head>`; los `android-chrome-*` no se referencian |
| `images/perfil/profile.webp` | Foto de Joan (800×800, sin EXIF/GPS). Visible solo en Sobre mí, sin recorte; también es el `image` del JSON-LD. Al sustituirla, convertir a WebP (máx. ~150 KB) y comprobar que no lleve metadatos; el PNG queda fuera de git |
| Vídeos de piezas | Ninguno en el repositorio. Se incrustan desde fuera (hoy TikTok; previsto pasar a YouTube) |
| `images/video/munich.webp`, `motor.webp`, `vuelo.webp` | Pósters verticales (810×1440) de las tres piezas, hechos por Joan |
| `images/equipo/despiece-web.mp4` / `.webm`, `despiece-inicio.webp`, `despiece-final.webp` y sus equivalentes `despiece-oscuro-*` (fondo `#1C1815`) | Despiece de la cámara generado con IA por Joan (Kling), 720×1180, sin audio y recortado para quitar la marca de agua. El original `despiece.mp4` queda fuera de git |
| `_herramientas/banner_linkedin_joan_v5.html` | Página independiente (no enlazada) para exportar un banner PNG de 1584×396 |

El sitio no usa imágenes de stock. En las páginas activas solo hay favicons, la foto de Joan, los pósters de las piezas y el despiece de la cámara.

---

## 11. Navegación

- Menú principal en el `<header>` (todas las páginas): `Programación` → `dev.html`; `Edición` → `video.html`; `Sobre mí` → `about.html`; `Contacto` → `contact.html` (botón outline). El wordmark enlaza a `index.html`.
- Puentes entre facetas: al final de `dev.html` («También edito vídeo») y de `video.html` («También programo»), con el mismo componente `.area`. `about.html` y `batoilogic.html` cierran con filas hacia las áreas.
- Portada: dos filas `.area` (acceso a las áreas), el destacado enlaza a `batoilogic.html`, la línea de contexto a `about.html`.
- Contacto accesible desde todas las páginas: enlace en la cabecera + bloque de contacto en el pie.
- Sin menú móvil ni scroll suave por JS. La transición entre páginas se describe en §6. Único enlace de ancla interno: `#contenido` (enlace de salto).
- `ahora.html` y `equipo.html` **no están en el menú principal** (decisión de Joan). Se enlazan desde el pie, la paleta (también sus apartados, con `data-clip` en cada fila; no tienen línea de tiempo) y en contexto: portada (línea «Ahora»; la anterior se titula «Experiencia»), Programación (Stack → `equipo.html#programacion`; «En marcha» → `ahora.html#proyectos`), Edición (→ `equipo.html#grabacion`), Sobre mí (junto al CV), Contacto (bajo la disponibilidad) y `404.html`.
- `youtube.html` redirige a `index.html` (no está en ningún menú).

---

## 12. Convenciones de código

- **Nombres de clase:** minúsculas con guiones; patrón BEM ligero `bloque__elemento` y `bloque--variante` (`.row__desc`, `.row--3`, `.site-footer__mail`, `.piece--v`).
- **Estilos en línea:** evitarlos. Quedan unos pocos de ajuste de margen (`contact.html`, `batoilogic.html`, `video.html`); la excepción legítima es `style="--ratio: …"` en `.piece__stage`. Si un patrón se repite, crea una clase en el CSS que corresponda (§6).
- **Colores, tamaños, espaciados y radios:** siempre mediante tokens (`var(--…)`), nunca valores sueltos.
- **Rutas:** relativas; en `preview-dev/` las rutas llevan `../`.
- **HTML semántico y accesible:** un `<h1>`, secciones con `aria-labelledby`, `aria-current` en la navegación, `alt` en imágenes (decorativas: `alt=""`).
- **JavaScript:** módulos ES nativos con estilo ES5; sin dependencias ni globales compartidas; todo debe degradar sin JS.
- **Comentarios:** en español; los bloques de CSS se separan con cabeceras `/* ── Nombre ── */`.
- **Textos:** español, sin lenguaje inflado ni cifras de impacto; en pasado para experiencias finalizadas. Mantén los nombres reales («BatoiLOGIC», «Ondulados del Papel»).

---

## 13. Reglas para futuras modificaciones

### Actualizar «Ahora» (2 minutos)
Solo se toca `ahora.html` (hay un comentario arriba que lo recuerda):
1. Cambia la fecha: `<time datetime="2026-12">diciembre 2026</time>` (texto y `datetime`) y, en esa misma etiqueta `<p>`, la frase de `data-resumen`: es la que muestra la portada.
2. Edita los bloques Trabajo, Proyectos, Editando y Aprendiendo. Un bloque es un `<li class="row row--3">`; para varias entradas usa `<ul class="row__list row__wide">`.
3. Quita lo que ya no sea cierto. Solo lo que Joan confirme (§2).

Cambia la fecha solo si el contenido se ha revisado. No hace falta tocar sitemap, pie ni paleta.

### Disponibilidad para encargos de vídeo
La etiqueta «Disponible para encargos de edición de vídeo» está en `video.html` y `contact.html` (`<p class="availability">`), no en la portada (decisión de Joan). **Se quita cambiando una sola línea** en `:root` de `css/tokens.css`: `--disponibilidad: block;` → `none`. Para volver a mostrarla, `block`. Con `none` no se ve, pero el texto sigue en el código fuente.

### Añadir un proyecto de programación (`dev.html`)
Añade un `<li class="row">` dentro del `<ul class="rows">` del grupo adecuado, con: `<h4 class="row__name">`, `<p class="row__desc">`, `<span class="row__tech">` y `<a class="row__link link" … aria-label="X en GitHub">GitHub ↗</a>`. Antes de escribir la descripción, **revisa el repositorio real** (README, manifiestos, código) y no copies afirmaciones promocionales. No añadas contadores de proyectos. Solo crea una ficha propia (como `batoilogic.html`) si hay contenido real suficiente.

### Añadir una pieza de vídeo (`video.html`)
1. Copia el `<article class="piece">` existente dentro de `.pieces` y rellena: enlace del vídeo, título (también en `data-title` y en el texto `.sr-only`), póster, contexto, «Mi papel» y, **solo si están confirmadas**, «Herramientas».
2. Formato: `piece--h` (horizontal, por defecto 16:9) o `piece--v` (vertical, 9:16). Otra proporción: `style="--ratio: 4 / 5"` en `.piece__stage`. El vídeo **no se recorta** (el escenario adopta su proporción; el póster usa `object-fit: contain`).
3. La fachada es un `<a class="video-facade" href="URL del vídeo" data-title="…">`: la plataforma sale del `href` (§7). No cargues el reproductor al abrir la página. El enlace «Ver en…» y el aviso de cookies los crea el JS: no los escribas en el HTML.
4. El póster lo elige o lo hace Joan (nunca stock ni miniaturas antiguas sin su aprobación). Va en `images/video/` como WebP optimizado; el PNG original queda fuera de git.
5. No publiques tarjetas vacías ni «próximamente». El destacado de la portada se deja para cuando haya más piezas (decisión de Joan; hay un comentario que marca el sitio).
6. **Antes de publicar vídeos reales hay que revisar** qué muestra el reproductor de un tercero (por ejemplo el nombre del canal que lo aloja): no se puede prometer que oculte la identidad del canal. Y comprobar que la música no provoque bloqueos en la versión incrustada.
7. El vídeo largo de prueba **no** es una pieza terminada: no incorporarlo hasta que Joan lo confirme.

En las piezas verticales el botón de reproducir va un 18 % por debajo del centro. Revisa cada portada nueva para que no tape textos; se ajusta con `style="--play-y: …"` en `.piece__stage` (lo usa «De Alicante a Múnich»).

### Pasar una pieza de TikTok a YouTube
Tres cambios en su `<article>` de `video.html` (quita también `--play-y` si lo tiene); el reproductor, el enlace «Ver en…» y el aviso de cookies se actualizan solos:
1. **Enlace:** `href` de `.video-facade` → `https://www.youtube.com/watch?v=ID` (`v=` debe ser el primer parámetro).
2. **Orientación:** `piece--v` → `piece--h`.
3. **Póster:** `src` de la imagen → un WebP horizontal 16:9 (ajusta también `width` y `height`).

Después, retira esa pieza de la excepción de TikTok de §2 y actualiza §5, §10 y §15. La descripción SEO no menciona TikTok.

### Añadir una página o sección
- Copia el esqueleto de una página existente (cabecera, `skip-link`, `main#contenido`, pie), actualiza `<title>`, `description`, `aria-current` y la navegación **en todas las páginas**.
- Mantén las hojas de estilo en el orden de §6, los `modulepreload` y `js/main.js`; añade solo los módulos de `js/paginas/` que use y su entrada en `commands` (`js/comun/paleta.js`).
- Reutiliza componentes: `.page-head` (entrada), `.section`/`.section--tight`, `.section-head`, `.rows`, `.split`, `.feature`, `.areas`. Una sección nueva = `<section class="section" aria-labelledby="…"><div class="wrap">…</div></section>`.
- Añade `class="reveal"` solo a bloques de contenido (no a todo); el hero usa `.rise`.
- Respeta las rutas relativas y, si la URL es nueva, no asumas URLs sin extensión.

### Modificar estilos
- Cambia primero el **token** (no el valor en el componente). Si hace falta un nuevo componente, añádelo al archivo de `css/componentes/` o `css/paginas/` que corresponda (§6), con `var(--…)` y su comportamiento en los dos `@media`.
- No introduzcas más colores de acento, sombras, degradados ni efectos.
- Tras cualquier cambio de color, **recalcula los contrastes** de las combinaciones usadas.

### Crear animaciones o interacciones
- Máximo pocas y con función clara. Usa `--dur`/`--ease`, anima solo `opacity`/`transform`, y añade siempre el comportamiento con `prefers-reduced-motion` (el bloque global ya reduce a ~0 las transiciones; revisa que no dependas de ellas).
- Prohibido: cursor personalizado, scroll secuestrado, sonido o vídeo automáticos, retrasos artificiales al navegar, información importante solo disponible en hover.
- Si es una función nueva en JS, crea un módulo en `js/comun/` (impórtalo en `main.js` y añade su `modulepreload`) o en `js/paginas/` (con su `<script type="module">`) y garantiza que sin JS el contenido siga visible.

### Cuidar el formulario
No cambies la URL de la API, el destinatario, los IDs de campos (`nombre`, `email`, `asunto`, `mensaje`, `website`, `web`), ni los IDs `contact-form`, `form-aviso`, `form-submit-btn`, `form-correo`, `mensaje-contador` y `<campo>-error` sin actualizar `js/paginas/formulario.js` a la vez.

---

## 14. Archivos de apoyo

- **`preview-dev/edicion-componente.html`:** muestra de desarrollo del componente de vídeo (recuadros 16:9 y 9:16 marcados como «muestra», banner superior, `noindex`). Está en `.gitignore`, **no forma parte de la versión publicable**. Enlaza las hojas de `../css/` y `../js/main.js` + `../js/paginas/piezas-video.js`.
- **`.review/`:** capturas de revisión (ignorada por git).
- **Diseño anterior:** el 27-11-2026, con el OK de Joan, se borraron su CSS (`style`, `components`, `pages`, `animations`), su JS (`main`, `nav`) y las 5 miniaturas de `images/thumbnails/`. Solo quedan en el historial de git.
- `youtube.html` debe seguir siendo solo una redirección; no restaurar su contenido anterior.

---

## 15. Estado del contenido

**Publicado (confirmado por Joan):**
- «Ahora» (diciembre 2026). En «Ahora» no se dice qué servicios, APIs ni software corren en el servidor casero. Joan pidió no publicar planes de la empresa (como la implantación de Odoo) ni el curso concreto que quiere estudiar.
- «Mi equipo». Del servidor casero solo se publica «un portátil reutilizado con Linux, Docker, PostgreSQL y Tailscale»: **nunca** IPs, puertos, nombres de máquina, distribución ni antigüedad. «Próximamente: una cámara de vídeo dedicada (2027)» es una excepción pedida por Joan a la regla de no anunciar cosas futuras.
- Despiece de la cámara en «Mi equipo», generado con IA. Va sin pie (decisión de Joan), que también dejó el logo del revés de la batería.
- Disponibilidad para encargos de edición de vídeo (Edición y Contacto).
- Experiencia actual: Ondulados del Papel, gestión de pedidos y automatización de procesos, jornada completa, presencial, Banyeres de Mariola, octubre de 2026 – actualidad, con Python e IA (coincide con el CV).
- Prácticas anteriores en ARQU (Desarrollo y Automatización con Odoo), marzo de 2026 – junio de 2026, modalidad híbrida, con cinco funciones redactadas en pasado.
- Formación: Técnico Superior en DAM (CIPFP Batoi, septiembre de 2023 – junio de 2026) con proyecto final BatoiLOGIC; Bachillerato Científico (IES Manuel Broseta, septiembre de 2021 – mayo de 2023); inglés B1 de Cambridge (tal como estaba en la versión anterior).
- Proyecto principal: BatoiLOGIC. Otros 10 proyectos listados en `dev.html` (Cortador de Silencios, Pausa, Organizador de Fotos y su versión App, Descargar Música de YouTube, Chat PSP, Cubatis, Planetas en VR, CluckRun, Indiana Jones Juego). Pausa y Cubatis se redactaron tras revisar sus repositorios públicos, sin atribuir contribución individual. Macro Tracker se retiró a petición de Joan.
- Cortador de Silencios se describe sin afirmar uso diario ni ahorro de horas, hasta que Joan confirme su uso actual.
- Foto de perfil en Sobre mí.
- Edición, tres piezas del viaje por Alemania (TikTok, vídeos horizontales mostrados en el reproductor vertical), con contexto, «Mi papel» y herramientas dados por Joan: «Último día en Múnich» (CapCut, móvil), «Motor y arquitectura» y «De Alicante a Múnich» (CapCut, móvil y cámara de acción ICEFOX i8).

**Pendiente (no publicar hasta que Joan lo aporte):**
- Otros edits que Joan quiera añadir (con enlace y datos) y subida a YouTube.
- Segundo destacado en la portada: cuando haya más piezas.
- Selección final y datos de contribución de algunos proyectos (en especial los de equipo); posibles demos y capturas.
- Versión en inglés (otra fase).

LinkedIn público: `https://www.linkedin.com/in/joan-ferre-vano` (confirmado por Joan). Zona pulsable mínima de 24 px en enlaces sueltos (regla `padding-block` en `componentes/botones.css`).

Cuando Joan envíe materiales: incorpora solo lo suficientemente definido, pregunta únicamente por ambigüedades que afecten al resultado, y no bloquees un contenido confirmado porque falte otro independiente.
