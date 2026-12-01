/* Lo común a todas las páginas. Cada página añade además, con su propio
   <script type="module">, solo los módulos de js/paginas/ que usa.
   El orden importa: tema crea su botón antes de que paleta ponga el suyo. */
import './comun/utilidades.js';
import './comun/revelado.js';
import './comun/tema.js';
import './comun/correo.js';
import './comun/reloj.js';
import './comun/transiciones.js';
import './comun/paleta.js';
import './comun/consola.js';

/* Señal para el aviso de seguridad de la cabecera (si el JS falla,
   el CSS muestra igualmente todo el contenido pasados 3 s). */
document.documentElement.setAttribute('data-ready', '1');
