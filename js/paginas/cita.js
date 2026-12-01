/* Cita de Sobre mí: aparece palabra a palabra, una sola vez. */

import { canObserve } from '../comun/utilidades.js';

var quote = document.querySelector('.quote');

if (canObserve && quote) {
  var words = quote.textContent.trim().split(/\s+/);
  quote.textContent = '';
  words.forEach(function (word, i) {
    var span = document.createElement('span');
    span.className = 'quote__word';
    span.style.setProperty('--i', i);
    span.textContent = word;
    if (i) quote.appendChild(document.createTextNode(' '));
    quote.appendChild(span);
  });
  var quoteObserver = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    quote.classList.add('is-in');
    quoteObserver.disconnect();
  }, { threshold: 0.4 });
  quoteObserver.observe(quote);
}
