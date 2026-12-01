/* Portada: la línea «Ahora» toma su frase de ahora.html (atributo
   data-resumen), para escribirla en un solo sitio. Si falla, se queda
   la frase que ya está en el HTML. */
var target = document.querySelector('[data-resumen-destino]');

if (target && window.fetch && window.DOMParser) {
  fetch('ahora.html')
    .then(function (res) { return res.ok ? res.text() : ''; })
    .then(function (html) {
      var source = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-resumen]');
      var text = source && source.getAttribute('data-resumen').trim();
      if (text) target.textContent = text;
    })
    .catch(function () {});
}
