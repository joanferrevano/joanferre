# Joan Ferre — Portfolio

Sitio estático (HTML + CSS + JS sin dependencias ni build). Sistema visual «Marfil».

## Páginas

| Archivo | Papel |
|---|---|
| `index.html` | Portada: presentación, acceso a las dos áreas, proyecto destacado, contexto profesional |
| `dev.html` | Área de Programación |
| `video.html` | Área de Edición de vídeo |
| `batoilogic.html` | Ficha del proyecto BatoiLOGIC |
| `about.html` | Sobre mí |
| `contact.html` | Contacto (el formulario envía a una API propia; solo funciona desde la web publicada) |
| `ahora.html` | Qué estoy haciendo este mes (cómo actualizarla: ver `CLAUDE.md`) |
| `equipo.html` | Equipo y herramientas |
| `youtube.html` | Solo redirige a la portada (meta refresh + JS) para no romper enlaces antiguos. Su contenido anterior está en el historial de git |
| `404.html` | Página de error. Usa URL completas porque GitHub Pages la sirve desde cualquier ruta |

Todas las rutas son **relativas** (sin `/` inicial) para funcionar tanto en `usuario.github.io` como en `usuario.github.io/repo/`; la excepción es `404.html`.

Además: `sitemap.xml`, `images/og.png` (imagen al compartir) y `cv/joan-ferre-cv.pdf`. El cambio a dominio propio está explicado en `CLAUDE.md`.

## Sistema visual

- `css/marfil.css`: tokens (color, tipografía, espaciado, anchos, radios, movimiento) al inicio del archivo y componentes después.
- `js/marfil.js`: año del pie, revelado suave, vídeo bajo demanda y formulario de contacto.
- `fonts/`: Bricolage Grotesque e Inter (autoalojadas, licencia SIL OFL; los textos de licencia están en la misma carpeta).

## Revisar en local

Abre `index.html` directamente en el navegador (no hace falta servidor). `preview-dev/` (ignorada por git) contiene una muestra del componente de vídeo con marcadores.

## Añadir una pieza de vídeo

En `video.html`, copia el `<article class="piece">` existente. Con enlace y datos reales:
1. Pon el enlace del vídeo (YouTube o TikTok) en el `href` de `.video-facade`.
2. Rellena título, póster (WebP en `images/piezas/`), contexto, «Mi papel» y, solo si están confirmadas, «Herramientas».
3. Formato: `piece--h` (horizontal, 16:9) o `piece--v` (vertical, 9:16); para otra proporción, `style="--ratio: 4 / 5"` en `.piece__stage`. El vídeo no se recorta.
4. El reproductor solo se carga al pulsar; sin JS la portada es un enlace al vídeo.
