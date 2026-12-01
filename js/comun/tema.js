/* Tema claro / oscuro. Sin elección guardada se sigue al sistema. El script
   del <head> aplica la elección antes de pintar, para evitar destellos.
   El botón se crea aquí: sin JS no hay botones muertos. */

var THEME_KEY = 'jfv_theme';
var root = document.documentElement;
var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
export var themeBtn = null;
var themeTarget = null;       /* tema pedido y aún sin aplicar */
var themeTransition = null;   /* fundido en marcha */
var themeFrame = 0;

function storedTheme() {
  try {
    var t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch (e) { return null; }
}
function systemTheme() { return darkQuery && darkQuery.matches ? 'dark' : 'light'; }
function currentTheme() { return root.getAttribute('data-theme') || systemTheme(); }

/* Refleja el tema vigente en el botón y en la barra del navegador */
function syncTheme() {
  var dark = currentTheme() === 'dark';
  if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  var meta = document.querySelector('meta[name="theme-color"]');
  var bg = getComputedStyle(root).getPropertyValue('--ivory').trim();
  if (meta && bg) meta.setAttribute('content', bg);
}

function applyStoredTheme() {
  var t = storedTheme();
  themeTarget = null;
  if (t) root.setAttribute('data-theme', t);
  else root.removeAttribute('data-theme');
  syncTheme();
}

export function toggleTheme() {
  /* con clics seguidos se alterna sobre lo pedido, aunque no se vea aún */
  var next = (themeTarget || currentTheme()) === 'dark' ? 'light' : 'dark';
  themeTarget = next;

  function settle() {
    window.cancelAnimationFrame(themeFrame);
    themeFrame = window.requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
  }

  function apply() {
    if (next !== themeTarget) return;   /* ya hay un clic posterior */
    themeTarget = null;
    root.classList.add('theme-switching');
    /* Si coincide con el sistema no se guarda nada: se vuelve a seguirlo */
    if (next === systemTheme()) {
      root.removeAttribute('data-theme');
      try { localStorage.removeItem(THEME_KEY); } catch (e) {}
    } else {
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    }
    syncTheme();   /* fuerza el recálculo de estilos antes de quitar la clase */
    settle();
  }

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || calm) { apply(); return; }
  if (themeTransition && themeTransition.skipTransition) themeTransition.skipTransition();
  var transition = themeTransition = document.startViewTransition(apply);
  var done = function () {
    if (themeTransition !== transition) return;
    themeTransition = null;
    settle();
  };
  /* al saltarse un fundido, «ready» se rechaza: no es un error */
  if (transition.ready) transition.ready.catch(function () {});
  if (transition.finished) transition.finished.then(done, done);
}
var headerInner = document.querySelector('.site-header__inner');
if (headerInner) {
  themeBtn = document.createElement('button');
  themeBtn.type = 'button';
  themeBtn.className = 'theme-toggle';
  themeBtn.setAttribute('aria-label', 'Modo oscuro');
  themeBtn.title = 'Modo oscuro';
  themeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">' +
    '<circle cx="9" cy="9" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M9 1.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor"/></svg>';
  themeBtn.addEventListener('click', toggleTheme);
  /* durante el fundido los clics llegan a <html> y no al botón: se recogen
     aquí por su posición, para que no se pierda ninguno */
  var overThemeBtn = function (e) {
    var box = themeBtn.getBoundingClientRect();
    return e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
  };
  document.addEventListener('click', function (e) {
    if (e.target === root && overThemeBtn(e)) toggleTheme();
  });
  /* el doble o triple clic en el botón no selecciona nada, tampoco cuando
     llega a <html> */
  document.addEventListener('mousedown', function (e) {
    if ((e.target === root || e.detail > 1) && overThemeBtn(e)) e.preventDefault();
  });
  headerInner.appendChild(themeBtn);
}

syncTheme();
if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', syncTheme);
/* Otra pestaña, o volver con «atrás» a una página guardada en caché */
window.addEventListener('storage', function (e) { if (e.key === THEME_KEY) applyStoredTheme(); });
window.addEventListener('pageshow', function (e) { if (e.persisted) applyStoredTheme(); });
