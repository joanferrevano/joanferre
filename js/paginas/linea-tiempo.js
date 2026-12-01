/* Línea de tiempo de la página: un «clip» por cada <section data-clip>,
   con ancho proporcional a su altura. */

var sections = Array.prototype.slice.call(document.querySelectorAll('section[data-clip]'));
var header = document.querySelector('.site-header');

if (header && sections.length > 1) {
  var timeline = document.createElement('nav');
  timeline.className = 'timeline';
  timeline.setAttribute('aria-label', 'Secciones de la página');
  timeline.innerHTML =
    '<div class="wrap timeline__inner">' +
      '<span class="timeline__label" aria-hidden="true"></span>' +
      '<div class="timeline__track"><span class="timeline__head" aria-hidden="true"></span></div>' +
      '<span class="timeline__keys" aria-hidden="true">J anterior, L siguiente</span>' +
    '</div>';
  var label = timeline.querySelector('.timeline__label');
  var track = timeline.querySelector('.timeline__track');
  var playhead = timeline.querySelector('.timeline__head');

  var clips = sections.map(function (section) {
    var link = document.createElement('a');
    var name = section.getAttribute('data-clip');
    link.className = 'timeline__clip';
    link.href = '#' + section.id;
    link.title = name;
    link.setAttribute('aria-label', name);
    link.setAttribute('aria-keyshortcuts', 'J L');
    link.innerHTML = '<span class="timeline__bar"><span class="timeline__fill"></span></span>';
    track.insertBefore(link, playhead);
    return { section: section, link: link, fill: link.querySelector('.timeline__fill'), name: name };
  });
  header.parentNode.insertBefore(timeline, header.nextSibling);
  document.documentElement.classList.add('has-timeline');

  var current = 0;
  var frameRequested = false;
  var clamp = function (n) { return Math.max(0, Math.min(1, n)); };

  var update = function () {
    frameRequested = false;
    var doc = document.documentElement;
    var view = window.innerHeight;
    var max = doc.scrollHeight - view;
    var offset = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0;
    /* La línea de lectura está bajo la cabecera; en la última pantalla
       baja hasta el borde para que las secciones finales se completen. */
    var tail = clamp(1 - (max - window.pageYOffset) / view);
    var line = offset + 2 + tail * (view - offset);
    var trackBox = track.getBoundingClientRect();
    var headX = 0;
    current = -1;

    clips.forEach(function (clip, i) {
      var box = clip.section.getBoundingClientRect();
      var done = clamp((line - box.top) / box.height);
      clip.fill.style.transform = 'scaleX(' + done + ')';
      if (box.top <= line) {
        current = i;
        var linkBox = clip.link.getBoundingClientRect();
        headX = linkBox.left - trackBox.left + linkBox.width * done;
      }
    });
    clips.forEach(function (clip, i) {
      if (i === current) clip.link.setAttribute('aria-current', 'location');
      else clip.link.removeAttribute('aria-current');
    });
    label.textContent = clips[Math.max(0, current)].name;
    playhead.style.transform = 'translateX(' + headX + 'px)';
  };
  var requestUpdate = function () {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(update);
  };
  var measure = function () {
    clips.forEach(function (clip) { clip.link.style.flexGrow = clip.section.offsetHeight; });
    requestUpdate();
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  measure();

  /* En móvil es solo informativa: sin enlaces pulsables ni enfocables */
  var small = window.matchMedia('(max-width: 640px)');
  var setInert = function () {
    timeline.inert = small.matches;
    if (small.matches) timeline.setAttribute('aria-hidden', 'true');
    else timeline.removeAttribute('aria-hidden');
  };
  setInert();
  if (small.addEventListener) small.addEventListener('change', setInert);

  /* J / L, como en un editor: solo con el foco dentro de la línea de tiempo */
  timeline.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key.toLowerCase();
    if (key !== 'j' && key !== 'l') return;
    e.preventDefault();
    var focused = clips.map(function (c) { return c.link; }).indexOf(document.activeElement);
    var next = (focused < 0 ? current : focused) + (key === 'l' ? 1 : -1);
    var clip = clips[Math.max(0, Math.min(clips.length - 1, next))];
    clip.link.click();
    clip.link.focus({ preventScroll: true });   /* tras el salto, que mueve el foco */
  });
}
