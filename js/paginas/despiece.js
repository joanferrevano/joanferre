/* El vídeo no se reproduce: el scroll normal mueve su posición, y mientras
   tanto la cabecera queda fija (position: sticky). Se descarga al cargar la
   página, cuando el navegador está libre. Con movimiento reducido no se
   descarga ni se fija nada (el HTML muestra el último fotograma). */

import { reducedMotion } from '../comun/utilidades.js';

var despiece = document.querySelector('[data-despiece]');
if (despiece && !reducedMotion && window.requestAnimationFrame) {
  var despieceHead = despiece.closest('section');
  var despieceWrap = despieceHead.querySelector('.wrap');
  var despieceDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var despieceItem = null;    /* el único vídeo en la página, el del tema activo */
  var despieceFailed = {};    /* temas cuyo vídeo no se puede reproducir */
  var despieceTimer = 0;      /* carga pendiente tras un cambio de tema */
  var despieceTheme = null;
  var despieceStarted = false;
  var despieceQueued = false;
  var despieceShown = 0;     /* avance que se está mostrando, de 0 a 1 */
  despieceHead.classList.add('is-scrubbing');

  var despieceCurrentTheme = function () {
    var chosen = document.documentElement.getAttribute('data-theme');
    var dark = chosen ? chosen === 'dark' : !!(despieceDark && despieceDark.matches);
    return dark ? 'oscuro' : 'claro';
  };

  var despieceFile = function (theme) {
    return despiece.getAttribute('data-despiece') + (theme === 'oscuro' ? '-oscuro' : '');
  };

  /* las dos versiones no tienen los mismos fotogramas: se va por avance */
  var despieceTime = function (video) {
    return Math.max(0.001, despieceShown * (video.duration - 1 / 24));
  };

  var despieceProgress = function () {
    var style = window.getComputedStyle(despieceWrap);
    var end;
    if (style.position === 'sticky') {
      /* termina justo cuando la cabecera deja de estar fija */
      end = despieceHead.getBoundingClientRect().top + window.pageYOffset -
        parseFloat(style.top) + despieceHead.offsetHeight - despieceWrap.offsetHeight;
    } else {
      /* ventana muy baja: termina antes de que la cámara salga por arriba */
      var box = despiece.getBoundingClientRect();
      end = box.top + window.pageYOffset + box.height * 0.1 - 73;
    }
    if (end <= 0) return window.pageYOffset > 0 ? 1 : 0;
    return Math.min(1, Math.max(0, window.pageYOffset / end));
  };

  var despieceSeek = function () {
    despieceQueued = false;
    var item = despieceItem;
    /* si aún está buscando, el evento «seeked» vuelve a llamar */
    if (!item || !item.ready || item.video.seeking) return;
    var video = item.video;
    var target = despieceProgress();
    var diff = target - despieceShown;
    /* se acerca por pasos: sin saltos al llegar el vídeo ni con la rueda */
    despieceShown = Math.abs(diff) < 0.008 ? target : despieceShown + diff * 0.25;
    despiece.style.setProperty('--p', despieceShown.toFixed(4));
    var time = despieceTime(video);
    if (Math.abs(video.currentTime - time) > 1 / 48) video.currentTime = time;
    else if (despieceShown !== target) despieceQueue();
  };

  var despieceQueue = function () {
    if (despieceQueued) return;
    despieceQueued = true;
    window.requestAnimationFrame(despieceSeek);
  };

  /* iOS no carga fotogramas hasta que se reproduce: se arranca y se para */
  var despieceWake = function (item) {
    var video = item.video;
    var started = video.play();
    if (started) started.then(function () {
      if (item !== despieceItem) return;
      video.pause();
      if (video.duration) video.currentTime = despieceTime(video);
    }, function () {});
  };

  /* quita el vídeo y anula lo que tuviera pendiente (descarga incluida) */
  var despieceDrop = function () {
    window.clearTimeout(despieceTimer);
    var item = despieceItem;
    if (!item) return;
    despieceItem = null;   /* sus eventos pendientes ya no cuentan */
    item.video.pause();
    despiece.removeChild(item.video);
    while (item.video.firstChild) item.video.removeChild(item.video.firstChild);
    item.video.load();
  };

  /* si no se puede reproducir, queda la imagen y no se fija nada */
  var despieceUnstick = function () {
    despiece.style.removeProperty('--p');
    despieceHead.classList.remove('is-scrubbing');
  };

  var despieceFail = function (item) {
    if (item !== despieceItem) return;
    despieceFailed[item.theme] = true;
    despieceDrop();
    despieceUnstick();
  };

  var despieceLoad = function (theme) {
    var video = document.createElement('video');
    var item = despieceItem = { video: video, theme: theme, ready: false, retried: false };
    var fail = function () { despieceFail(item); };
    video.className = 'despiece__' + theme;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-hidden', 'true');   /* la imagen de debajo ya lo describe */
    video.tabIndex = -1;
    video.preload = 'auto';
    /* WebM primero (pesa menos). La franja de color de sus filas de arriba,
       vista al decodificar por GPU, queda fuera del recorte del CSS. */
    [['webm', 'video/webm; codecs="vp9"'], ['mp4', 'video/mp4']].forEach(function (format) {
      var source = document.createElement('source');
      source.src = despieceFile(theme) + '-web.' + format[0];
      source.type = format[1];
      video.appendChild(source);
    });
    video.lastChild.addEventListener('error', fail);
    video.addEventListener('error', fail);
    video.addEventListener('loadeddata', function () {
      if (item === despieceItem) video.currentTime = despieceTime(video);
    });
    video.addEventListener('seeked', function () {
      if (item !== despieceItem) return;
      item.ready = true;
      video.classList.add('is-ready');
      despieceQueue();
    });
    despiece.appendChild(video);
    despieceWake(item);
  };

  /* Muestra la versión del tema activo en el mismo punto del despiece. Cada
     cambio anula el anterior: solo se carga el vídeo del último. */
  var despieceShowTheme = function () {
    var theme = despieceCurrentTheme();
    if (theme === despieceTheme) return;
    var first = despieceTheme === null;
    despieceTheme = theme;
    if (!despieceStarted) return;
    despieceDrop();
    if (despieceFailed[theme]) { despieceUnstick(); return; }
    despieceHead.classList.add('is-scrubbing');
    if (first) { despieceLoad(theme); return; }
    /* mientras llega el vídeo, la imagen más parecida */
    despiece.querySelector('.despiece__' + theme + ' img').src =
      despieceFile(theme) + (despieceShown > 0.5 ? '-final.webp' : '-inicio.webp');
    despieceTimer = window.setTimeout(function () { despieceLoad(theme); }, 200);
  };
  if (window.MutationObserver) {
    new MutationObserver(despieceShowTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  if (despieceDark && despieceDark.addEventListener) despieceDark.addEventListener('change', despieceShowTheme);

  var despieceStart = function () {
    despieceStarted = true;
    despieceTheme = null;
    despieceShowTheme();
  };
  var despieceIdle = function () {
    if (window.requestIdleCallback) window.requestIdleCallback(despieceStart, { timeout: 2000 });
    else window.setTimeout(despieceStart, 200);
  };
  if (document.readyState === 'complete') despieceIdle();
  else window.addEventListener('load', despieceIdle);

  window.addEventListener('scroll', function () {
    /* un segundo intento si el navegador no quiso cargar sin gesto */
    var item = despieceItem;
    if (item && !item.ready && !item.retried && item.video.paused) {
      item.retried = true;
      despieceWake(item);
    }
    despieceQueue();
  }, { passive: true });
  window.addEventListener('resize', despieceQueue);
}
