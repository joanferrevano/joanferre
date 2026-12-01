/* Ilustración de lo que hace el script: no procesa ningún vídeo. */

var demoRow = document.querySelector('[data-demo="silencios"]');
if (demoRow) {
  /* tramos en % del ancho: [duración, es silencio] */
  var parts = [[20, false], [10, true], [16, false], [12, true], [24, false], [8, true], [10, false]];
  var demo = document.createElement('div');
  demo.className = 'silence';
  demo.innerHTML =
    '<div class="silence__track" aria-hidden="true"></div>' +
    '<div class="silence__controls">' +
      '<button class="btn btn--outline" type="button">Cortar silencios</button>' +
      '<p class="silence__note">Ilustración, no procesa ningún vídeo. El script detecta los silencios ' +
        'con FFmpeg y une los fragmentos restantes.</p>' +
    '</div>' +
    '<p class="sr-only" role="status"></p>';

  var demoTrack = demo.querySelector('.silence__track');
  var start = 0;
  var removed = 0;
  var cuts = 0;
  var seed = 7;
  parts.forEach(function (part) {
    var width = part[0];
    var block = document.createElement('span');
    block.style.left = start + '%';
    block.style.width = width + '%';
    if (part[1]) {
      block.className = 'silence__gap';
      removed += width;
      cuts++;
    } else {
      block.className = 'silence__clip';
      /* translateX en % es relativo al propio clip; 2px separan los cortes */
      var joined = removed ? 'calc(' + (-removed / width * 100) + '% + ' + (cuts * 2) + 'px)' : '0px';
      block.style.setProperty('--shift', joined);
      var bars = '';
      for (var x = 2; x < width * 4 - 2; x += 4) {
        seed = (seed * 37 + 11) % 101;   /* alturas fijas, iguales en cada visita */
        var h = 8 + seed % 30;
        bars += '<rect x="' + x + '" y="' + (20 - h / 2) + '" width="2" height="' + h + '"/>';
      }
      block.innerHTML = '<svg viewBox="0 0 ' + width * 4 + ' 40" preserveAspectRatio="none" fill="currentColor">' + bars + '</svg>';
    }
    demoTrack.appendChild(block);
    start += width;
  });

  var demoBtn = demo.querySelector('button');
  var demoStatus = demo.querySelector('[role="status"]');
  demoBtn.addEventListener('click', function () {
    var cut = demo.classList.toggle('is-cut');
    demoBtn.textContent = cut ? 'Ver el original' : 'Cortar silencios';
    demoStatus.textContent = cut
      ? 'Ilustración: silencios cortados y fragmentos unidos.'
      : 'Ilustración: audio original, con silencios.';
  });
  demoRow.appendChild(demo);
}
