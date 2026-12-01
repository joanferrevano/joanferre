/* Valores y elementos que comparten varios módulos. */

export var reducedMotion = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export var canObserve = !reducedMotion && 'IntersectionObserver' in window;

/* Avisos para lectores de pantalla */
export var announcer = document.createElement('p');
announcer.className = 'sr-only';
announcer.setAttribute('role', 'status');
document.body.appendChild(announcer);
