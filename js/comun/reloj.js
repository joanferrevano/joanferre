/* Año del pie y hora local. */

document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

var footBottom = document.querySelector('.site-footer__bottom');
var clockFormat = null;
try {
  clockFormat = new Intl.DateTimeFormat('es-ES', {
    timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
} catch (e) {}   /* sin soporte de zonas horarias no se muestra nada */

if (footBottom && clockFormat) {
  var clock = document.createElement('span');
  footBottom.insertBefore(clock, footBottom.children[1] || null);
  var clockTimer;
  var tick = function () {
    clock.textContent = 'Banyeres de Mariola, ' + clockFormat.format(new Date());
    clearTimeout(clockTimer);
    clockTimer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);   /* al cambiar de minuto */
  };
  tick();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
}
