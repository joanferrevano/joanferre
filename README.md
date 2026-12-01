# Joan Ferre — Portfolio

Portfolio personal de programación y edición de vídeo:
<https://joanferrevano.github.io/joanferre/>

Sitio estático en HTML, CSS y JavaScript, sin framework, dependencias ni compilación.
Publicado con GitHub Pages.

## Estructura

| Carpeta | Contenido |
|---|---|
| `css/` | Estilos; los tokens del sistema visual están en `tokens.css` |
| `js/` | Módulos ES nativos |
| `images/` | Imágenes y vídeos del sitio |
| `fonts/` | Bricolage Grotesque e Inter, con licencia SIL OFL (textos en la misma carpeta) |
| `_herramientas/` | Utilidades de desarrollo; no forman parte de la web |

## Verlo en local

Los módulos ES necesitan servirse por HTTP. En Windows:

```powershell
powershell -ExecutionPolicy Bypass -File _herramientas\servir.ps1
```

y abre <http://localhost:8765/>.
