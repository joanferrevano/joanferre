/* Saludo en la consola y vista de montaje con el código Konami. */

import { announcer } from './utilidades.js';

if (window.console && console.log) {
  console.log('Hola, soy Joan. Si estás mirando la consola, seguramente hablamos el mismo idioma.\n' +
    '¿Buscas a alguien que programe y edite vídeo? Escríbeme: joanferrecontact@gmail.com\n' +
    'GitHub: https://github.com/joanferrevano\n' +
    '(Y hay algo escondido en el código Konami.)');
}

var KONAMI = 'arrowup arrowup arrowdown arrowdown arrowleft arrowright arrowleft arrowright b a';
var typed = [];
var montage = null;

function toggleMontage() {
  if (montage) {
    document.body.removeChild(montage);
    montage = null;
    announcer.textContent = 'Vista de montaje cerrada';
    return;
  }
  montage = document.createElement('div');
  montage.className = 'montage';
  montage.setAttribute('aria-hidden', 'true');
  montage.innerHTML =
    '<div class="wrap"><div class="montage__grid">' + new Array(13).join('<span></span>') + '</div></div>' +
    '<div class="montage__safe"><span>Acción 90 %</span></div>' +
    '<div class="montage__safe montage__safe--title"><span>Título 80 %</span></div>' +
    '<p class="montage__help">Vista de montaje. Esc para cerrar.</p>';
  document.body.appendChild(montage);
  announcer.textContent = 'Vista de montaje: rejilla y márgenes de seguridad. Escape para cerrar.';
}

document.addEventListener('keydown', function (e) {
  var target = e.target;
  /* no actuar al escribir ni con la paleta abierta */
  if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey ||
      (target.closest && target.closest('input, textarea, select, [contenteditable]'))) {
    typed = [];
    return;
  }
  if (e.key === 'Escape') {
    typed = [];
    if (montage) toggleMontage();
    return;
  }
  if (e.key === 'Shift' || e.repeat) return;
  typed.push(String(e.key).toLowerCase());
  typed = typed.slice(-10);
  if (typed.join(' ') === KONAMI) {
    typed = [];
    toggleMontage();
  }
});
