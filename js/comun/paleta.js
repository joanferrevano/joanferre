/* Paleta de comandos (Ctrl+K / ⌘K). Una página nueva se añade a `commands`. */

import { toggleTheme, themeBtn } from './tema.js';
import { copyText } from './correo.js';

var headerInner = document.querySelector('.site-header__inner');
var sections = Array.prototype.slice.call(document.querySelectorAll('section[data-clip]'));

var palette = document.createElement('dialog');

if (headerInner && typeof palette.showModal === 'function') {
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  var shortcut = isMac ? '⌘K' : 'Ctrl+K';

  palette.className = 'palette';
  palette.setAttribute('aria-label', 'Paleta de comandos');
  palette.innerHTML =
    '<div class="palette__top">' +
      '<input class="palette__input" type="text" role="combobox" aria-expanded="true" ' +
        'aria-controls="palette-list" aria-autocomplete="list" aria-label="Buscar una acción" ' +
        'placeholder="Buscar una acción" autocomplete="off" spellcheck="false" />' +
      '<button class="palette__close" type="button">Cerrar</button>' +
    '</div>' +
    '<ul class="palette__list" id="palette-list" role="listbox" aria-label="Acciones"></ul>' +
    '<p class="palette__status" role="status"></p>';
  document.body.appendChild(palette);

  var input = palette.querySelector('.palette__input');
  var list = palette.querySelector('.palette__list');
  var status = palette.querySelector('.palette__status');
  var shown = [];
  var selected = 0;
  var closeTimer;

  /* raíz del sitio según la ruta de este módulo: 404.html puede mostrarse desde cualquier URL */
  var siteRoot = new URL('../../', import.meta.url).href;
  var go = function (url) { return function () { palette.close(); window.location.href = siteRoot + url; }; };
  var download = function (url) {
    return function () {
      var link = document.createElement('a');
      link.href = siteRoot + url;
      link.download = '';
      palette.close();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
  };
  var external = function (url) { return function () { palette.close(); window.open(url, '_blank', 'noopener'); }; };

  var commands = [
    { text: 'Portada', group: 'Ir a', run: go('index.html') },
    { text: 'Programación', group: 'Ir a', run: go('dev.html') },
    { text: 'Edición de vídeo', group: 'Ir a', run: go('video.html') },
    { text: 'BatoiLOGIC', group: 'Ir a', run: go('batoilogic.html') },
    { text: 'Sobre mí', group: 'Ir a', run: go('about.html') },
    { text: 'Contacto', group: 'Ir a', run: go('contact.html') },
    { text: 'Ahora', group: 'Ir a', run: go('ahora.html') },
    { text: 'Mi equipo', group: 'Ir a', run: go('equipo.html') }
  ];
  sections.forEach(function (section) {
    commands.push({ text: section.getAttribute('data-clip'), group: 'En esta página', run: function () {
      palette.close();
      if (window.location.hash === '#' + section.id) section.scrollIntoView();
      else window.location.hash = section.id;
    } });
  });
  var mailLink = document.querySelector('a[href^="mailto:"]');
  var address = mailLink ? mailLink.getAttribute('href').replace(/^mailto:/, '') : 'joanferrecontact@gmail.com';
  commands.push(
    { text: 'Copiar correo', group: 'Acción', run: function () {
      var say = function (message) {
        status.textContent = message;
        clearTimeout(closeTimer);
      };
      copyText(address).then(
        function () { say('Correo copiado'); closeTimer = setTimeout(function () { palette.close(); }, 900); },
        function () { say('No se pudo copiar. El correo es ' + address); }
      );
    } },
    { text: 'Descargar CV', group: 'Acción', run: download('cv/joan-ferre-cv.pdf') },
    { text: 'Cambiar tema claro u oscuro', group: 'Acción', run: function () { palette.close(); toggleTheme(); } },
    { text: 'Abrir GitHub', group: 'Pestaña nueva', run: external('https://github.com/joanferrevano') },
    { text: 'Abrir LinkedIn', group: 'Pestaña nueva', run: external('https://www.linkedin.com/in/joan-ferre-vano') }
  );

  /* sin tildes ni mayúsculas: «edicion» encuentra «Edición» */
  var plain = function (text) {
    text = text.toLowerCase();
    return text.normalize ? text.normalize('NFD').replace(/[̀-ͯ]/g, '') : text;
  };

  var select = function (index) {
    selected = shown.length ? (index + shown.length) % shown.length : 0;
    Array.prototype.forEach.call(list.children, function (item, i) {
      item.setAttribute('aria-selected', i === selected ? 'true' : 'false');
    });
    var active = list.children[selected];
    if (active) {
      input.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  };

  var render = function () {
    var query = plain(input.value.trim());
    shown = commands.filter(function (c) { return plain(c.group + ' ' + c.text).indexOf(query) !== -1; });
    list.textContent = '';
    shown.forEach(function (command, i) {
      var item = document.createElement('li');
      item.className = 'palette__option';
      item.id = 'palette-option-' + i;
      item.setAttribute('role', 'option');
      var text = document.createElement('span');
      text.textContent = command.text;
      var group = document.createElement('span');
      group.className = 'palette__group';
      group.textContent = command.group;
      item.appendChild(text);
      item.appendChild(group);
      item.addEventListener('mousemove', function () { if (selected !== i) select(i); });
      item.addEventListener('click', function () { select(i); command.run(); });
      list.appendChild(item);
    });
    status.textContent = shown.length ? '' : 'No hay acciones con ese nombre.';
    select(0);
  };

  var openPalette = function () {
    if (palette.open) return;
    input.value = '';
    render();
    palette.showModal();
    list.scrollTop = 0;
    input.focus();
  };

  input.addEventListener('input', render);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      select(selected + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      if (shown[selected] && !e.repeat) shown[selected].run();
    }
  });
  palette.querySelector('.palette__close').addEventListener('click', function () { palette.close(); });
  /* pulsar fuera (en el fondo) cierra */
  palette.addEventListener('click', function (e) { if (e.target === palette) palette.close(); });
  palette.addEventListener('close', function () { clearTimeout(closeTimer); });

  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'k') return;
    e.preventDefault();
    if (palette.open) palette.close();
    else openPalette();
  });

  var paletteBtn = document.createElement('button');
  paletteBtn.type = 'button';
  paletteBtn.className = 'palette-toggle';
  paletteBtn.setAttribute('aria-label', 'Paleta de comandos');
  paletteBtn.setAttribute('aria-haspopup', 'dialog');
  paletteBtn.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
  paletteBtn.title = 'Paleta de comandos (' + shortcut + ')';
  paletteBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
    '<circle cx="7.75" cy="7.75" r="5.5"/><path d="M12 12l4 4"/></svg>';
  paletteBtn.addEventListener('click', openPalette);
  headerInner.insertBefore(paletteBtn, themeBtn);
}
