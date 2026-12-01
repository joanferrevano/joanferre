/* Copiar correo. El botón se crea aquí: sin JS no hay botones muertos. */

import { announcer } from './utilidades.js';

/* Método antiguo, para navegadores sin API de portapapeles o sin permiso */
function copyFallback(text) {
  return new Promise(function (resolve, reject) {
    var previous = document.activeElement;
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'sr-only';
    /* con un <dialog> modal abierto, lo de fuera no se puede seleccionar */
    var host = document.querySelector('dialog[open]') || document.body;
    host.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    host.removeChild(area);
    if (previous && previous.focus) previous.focus({ preventScroll: true });
    if (ok) resolve(); else reject(new Error('copy'));
  });
}
export function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(function () { return copyFallback(text); });
  }
  return copyFallback(text);
}

document.querySelectorAll('.site-footer__mail, .contact-mail').forEach(function (link) {
  var email = (link.getAttribute('href') || '').replace(/^mailto:/, '');
  if (!email) return;

  var box = document.createElement('div');
  box.className = 'mail-copy';
  link.parentNode.insertBefore(box, link);
  box.appendChild(link);
  box.appendChild(createCopyButton(email));
});

/* También lo usa el formulario cuando la API no responde */
export function createCopyButton(email) {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.setAttribute('data-state', 'idle');
  btn.innerHTML =
    '<span class="copy-btn__state copy-btn__state--idle">Copiar correo</span>' +
    '<span class="copy-btn__state copy-btn__state--ok">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<path d="M2.5 8.5l3.5 3.5 7.5-8"/></svg>Copiado</span>' +
    '<span class="copy-btn__state copy-btn__state--error">No se pudo copiar</span>';

  var timer;
  function show(state, message) {
    btn.setAttribute('data-state', state);
    announcer.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(function () {
      btn.setAttribute('data-state', 'idle');
      announcer.textContent = '';
    }, 2400);
  }

  btn.addEventListener('click', function () {
    copyText(email).then(
      function () { show('ok', 'Correo copiado'); },
      function () { show('error', 'No se pudo copiar el correo. Selecciónalo a mano.'); }
    );
  });
  return btn;
}
