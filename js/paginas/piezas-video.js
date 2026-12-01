/* Marcado esperado (ver video.html):
   <a class="video-facade" href="URL del vídeo en TikTok o YouTube"
      data-title="Título">…</a>
   La plataforma y el ID salen del href. Sin JS el enlace abre el vídeo.
   Con JS se inserta el reproductor en el mismo escenario al pulsar, y bajo
   la pieza se añaden el enlace «Ver en…» y el aviso de cookies. */

document.querySelectorAll('a.video-facade[href]').forEach(function (facade) {
  var url = facade.href;
  var tiktok = /^https:\/\/(?:www\.)?tiktok\.com\/@[^\/]+\/video\/(\d+)/.exec(url);
  var youtube = /^https:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/.exec(url);
  if (!tiktok && !youtube) return;

  var platform = tiktok ? 'TikTok' : 'YouTube';
  var src = tiktok
    ? 'https://www.tiktok.com/player/v1/' + tiktok[1] + '?autoplay=1&rel=0'
    : 'https://www.youtube-nocookie.com/embed/' + youtube[1] + '?autoplay=1&rel=0&playsinline=1';
  var title = facade.getAttribute('data-title') || 'Vídeo';

  var piece = facade.closest ? facade.closest('.piece') : null;
  if (piece) {
    var link = document.createElement('a');
    link.className = 'link piece__link';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Ver en ' + platform;
    link.setAttribute('aria-label', 'Ver «' + title + '» en ' + platform);
    piece.querySelector('.piece__body').appendChild(link);

    var note = document.createElement('p');
    note.className = 'piece__note';
    note.textContent = 'Al reproducir se carga ' + platform + ', que puede usar cookies.';
    piece.appendChild(note);
  }

  facade.setAttribute('role', 'button');

  function load(e) {
    if (e) e.preventDefault();
    var frame = document.createElement('iframe');
    /* sin permiso para redirigir esta página; va antes de asignar src */
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox');
    frame.src = src;
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    facade.parentNode.replaceChild(frame, facade);
    frame.focus();
  }

  facade.addEventListener('click', load);
  facade.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Spacebar') load(e);   /* Enter ya activa el enlace */
  });
});
