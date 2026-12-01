/* Revelado al hacer scroll y filas escalonadas (solo mejora; sin JS todo se ve). */

import { reducedMotion, canObserve } from './utilidades.js';

var reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }
}

/* Filas escalonadas */
var items = document.querySelectorAll('.stagger > *');

if (!canObserve) {
  items.forEach(function (el) { el.classList.add('is-in'); });
} else {
  /* el turno cuenta solo los elementos que entran a la vez */
  var rowObserver = new IntersectionObserver(function (entries) {
    var turn = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.style.setProperty('--i', turn++);
      entry.target.classList.add('is-in');
      rowObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { rowObserver.observe(el); });
}
