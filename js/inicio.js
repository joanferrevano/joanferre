/* Se carga en el <head>, sin defer: debe ejecutarse antes de pintar.
   Marca que hay JS, aplica el tema guardado, recibe la transición entre
   páginas y, si el resto del JS falla, muestra el contenido a los 3 s. */
document.documentElement.classList.add('js');
try { var t = localStorage.getItem('jfv_theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (e) {}
window.addEventListener('pagereveal', function (e) {
  if (!e.viewTransition) return;
  var d = document.documentElement;
  d.classList.add('vt-arrive');
  try {
    if (!sessionStorage.getItem('jfv_vt')) return;
    sessionStorage.removeItem('jfv_vt');
  } catch (err) { return; }
  d.classList.add('vt-title', 'vt-shared');
  var done = function () { d.classList.remove('vt-title'); };
  e.viewTransition.finished.then(done, done);
});
setTimeout(function () {
  if (!document.documentElement.getAttribute('data-ready')) document.documentElement.classList.add('reveal-fallback');
}, 3000);
