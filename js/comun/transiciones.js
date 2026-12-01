/* Título compartido en la transición entre páginas. */

/* Al pulsar un acceso con [data-vt-title="destino"], ese nombre viaja
   hasta el <h1> de la página nueva (la recibe el script del <head>). */
var clicked = null;
var traveling = null;
function releaseTitle() {
  if (traveling) traveling.style.viewTransitionName = '';
  traveling = null;
}
document.addEventListener('click', function (e) {
  clicked = e.target.closest ? e.target.closest('a[href]') : null;
});
window.addEventListener('pageswap', function (e) {
  if (!e.viewTransition || !clicked || !e.activation || !e.activation.entry) return;
  if (e.activation.entry.url !== clicked.href) return;
  var box = clicked.closest('.area, .feature');
  var title = box && box.querySelector('[data-vt-title]');
  if (!title || title.getAttribute('data-vt-title') !== clicked.getAttribute('href')) return;
  traveling = title;
  title.style.viewTransitionName = 'page-title';
  try { sessionStorage.setItem('jfv_vt', '1'); } catch (err) {}
});
window.addEventListener('pageshow', releaseTitle);
