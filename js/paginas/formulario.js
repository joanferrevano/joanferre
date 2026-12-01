/* Formulario de contacto: API propia y antispam. */

import { createCopyButton } from '../comun/correo.js';

var form  = document.getElementById('contact-form');
var aviso = document.getElementById('form-aviso');

if (form && aviso) {
  /* Configuración antispam (valores originales) */
  var COOLDOWN_MS       = 90  * 1000;
  var BLOCK_COUNT       = 3;
  var BLOCK_WINDOW_MS   = 2   * 60 * 1000;
  var BLOCK_DURATION_MS = 15  * 60 * 1000;
  var BTN_COOLDOWN_S    = 60;

  /* API propia y sus límites */
  var API              = 'https://joan-server.tail3972b3.ts.net/contacto';
  var TOKEN_TIMEOUT_MS = 5000;
  var SEND_TIMEOUT_MS  = 8000;
  var TOKEN_MIN_MS     = 3250;                  /* la API exige 3 s; con margen */
  var TOKEN_MAX_MS     = 23 * 60 * 60 * 1000;   /* caduca a las 24 h */
  var MENSAJE_MAX      = 3000;
  var CORREO           = 'joanferrecontact@gmail.com';

  var LS_LAST  = 'jfv_form_last';
  var LS_TIMES = 'jfv_form_times';
  var LS_BLOCK = 'jfv_form_block';

  function lsGet(k)    { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); }     catch (e) {} }
  function getTimes() {
    try { return JSON.parse(lsGet(LS_TIMES) || '[]'); } catch (e) { return []; }
  }
  function isBlocked() { return Date.now() < parseInt(lsGet(LS_BLOCK) || '0', 10); }
  function blockRemainSecs() {
    return Math.ceil((parseInt(lsGet(LS_BLOCK) || '0', 10) - Date.now()) / 1000);
  }
  function cooldownRemainSecs() {
    var last = parseInt(lsGet(LS_LAST) || '0', 10);
    return Math.max(0, Math.ceil((COOLDOWN_MS - (Date.now() - last)) / 1000));
  }
  function recordSubmit() {
    var now   = Date.now();
    var times = getTimes().filter(function (t) { return now - t < BLOCK_WINDOW_MS; });
    times.push(now);
    lsSet(LS_LAST,  now);
    lsSet(LS_TIMES, JSON.stringify(times));
    if (times.length >= BLOCK_COUNT) lsSet(LS_BLOCK, now + BLOCK_DURATION_MS);
  }

  function startBtnCooldown(btn, secs) {
    btn.disabled = true;
    btn.textContent = 'Espera ' + secs + 's…';
    var t = setInterval(function () {
      secs--;
      if (secs <= 0) {
        clearInterval(t);
        btn.disabled = false;
        btn.textContent = 'Enviar mensaje';
      } else {
        btn.textContent = 'Espera ' + secs + 's…';
      }
    }, 1000);
  }

  var FIELDS = ['nombre', 'email', 'asunto', 'mensaje'];
  var btn = document.getElementById('form-submit-btn');
  var counter = document.getElementById('mensaje-contador');
  var correoBox = document.getElementById('form-correo');
  var sending = false;

  function getField(id) { return form.querySelector('#' + id); }
  function readValues() {
    var values = {};
    FIELDS.forEach(function (id) { values[id] = getField(id).value.trim(); });
    return values;
  }
  /* La API no tiene campo de asunto: viaja al principio del mensaje */
  function composeMessage(values) {
    return (values.asunto ? 'Asunto: ' + values.asunto + '\n\n' : '') + values.mensaje;
  }

  function updateCounter() {
    var total = composeMessage(readValues()).length;
    counter.textContent = total + ' / ' + MENSAJE_MAX + ' caracteres, asunto incluido';
    counter.classList.toggle('is-over', total > MENSAJE_MAX);
  }

  function setFieldError(id, msg) {
    var field = getField(id);
    var described = id === 'mensaje' ? [counter.id] : [];
    document.getElementById(id + '-error').textContent = msg;
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      described.unshift(id + '-error');
    } else {
      field.removeAttribute('aria-invalid');
    }
    if (described.length) field.setAttribute('aria-describedby', described.join(' '));
    else field.removeAttribute('aria-describedby');
  }
  function clearErrors() {
    FIELDS.forEach(function (id) { setFieldError(id, ''); });
  }

  FIELDS.forEach(function (id) {
    getField(id).addEventListener('input', function () {
      setFieldError(id, '');
      updateCounter();
    });
  });
  updateCounter();

  /* Mismos límites que la API. Devuelve { campo: mensaje } con lo que falla */
  function validate(values) {
    var errors = {};
    var full = composeMessage(values);

    if (!values.nombre) errors.nombre = 'Escribe tu nombre.';
    else if (values.nombre.length > 100) errors.nombre = 'El nombre admite como mucho 100 caracteres.';

    if (!values.email) errors.email = 'Escribe tu email.';
    else if (values.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = 'El email no tiene un formato válido.';

    if (!values.asunto) errors.asunto = 'Escribe un asunto.';

    if (!values.mensaje) errors.mensaje = 'Escribe tu mensaje.';
    else if (values.mensaje.length < 10) errors.mensaje = 'El mensaje es demasiado corto (mín. 10 caracteres).';
    else if (full.length > MENSAJE_MAX)
      errors.mensaje = 'El asunto y el mensaje juntos no pueden pasar de ' + MENSAJE_MAX + ' caracteres.';
    else if ((full.match(/https?:\/\/|www\./gi) || []).length > 3)
      errors.mensaje = 'Incluye como mucho 3 enlaces entre el asunto y el mensaje.';

    return errors;
  }

  /* Los avisos usan clases (is-error / is-warn / is-ok) en vez de colores
     en línea, para mantener el contraste sobre el fondo marfil. */
  function setAviso(msg, kind) {
    correoBox.hidden = true;
    aviso.className = 'form__aviso';
    void aviso.offsetWidth;   /* reinicia la entrada si se repite el aviso */
    aviso.textContent = msg;
    aviso.className = 'form__aviso' + (kind ? ' is-' + kind : '');
  }

  /* La API no puede recibir el mensaje: se ofrece el correo, sin borrar nada */
  function showUnavailable() {
    setAviso('Ahora mismo no puedo recibir mensajes por aquí. Escríbeme a ', 'error');
    var link = document.createElement('a');
    link.className = 'link';
    link.href = 'mailto:' + CORREO;
    link.textContent = CORREO;
    aviso.appendChild(link);
    if (!correoBox.firstChild) correoBox.appendChild(createCopyButton(CORREO));
    correoBox.hidden = false;
  }

  function showSuccess() {
    setAviso('¡Mensaje enviado! Te responderé pronto.', 'ok');
    form.reset();
    clearErrors();
    updateCounter();
  }

  /* fetch con tope de tiempo. Falla si no hay respuesta (red, CORS, tiempo) */
  async function requestJson(url, options, ms) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, ms);
    options.signal = controller.signal;
    try {
      var res = await fetch(url, options);
      var data = await res.json().catch(function () { return null; });
      return { status: res.status, data: data || {} };
    } finally {
      clearTimeout(timer);
    }
  }

  /* Cada token sirve para un solo mensaje. La promesa da null si no se consigue */
  var tokenRequest;
  function requestToken() {
    tokenRequest = requestJson(API + '/token', { cache: 'no-store' }, TOKEN_TIMEOUT_MS)
      .then(function (r) {
        return r.status === 200 && r.data.token ? { value: r.data.token, since: Date.now() } : null;
      })
      .catch(function () { return null; });
    return tokenRequest;
  }
  requestToken();

  /* Devuelve true solo si la API ha aceptado el mensaje */
  async function send(values, trap) {
    var token = await tokenRequest;
    if (token && Date.now() - token.since > TOKEN_MAX_MS) token = await requestToken();
    if (!token) {
      showUnavailable();
      requestToken();   /* para que un segundo intento pueda funcionar */
      return false;
    }

    var wait = TOKEN_MIN_MS - (Date.now() - token.since);
    if (wait > 0) await new Promise(function (resolve) { setTimeout(resolve, wait); });

    var r;
    try {
      r = await requestJson(API + '/mensaje', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: values.nombre,
          email: values.email,
          mensaje: composeMessage(values),
          token: token.value,
          web: trap
        })
      }, SEND_TIMEOUT_MS);
    } catch (e) {
      showUnavailable();
      return false;
    }

    if (r.status === 200 || r.status === 201) {
      recordSubmit();
      showSuccess();
      requestToken();
      return true;
    }

    if (r.status === 400 && r.data.error === 'validacion') {
      var msg = r.data.detalle || 'Revisa los datos del formulario.';
      if (['nombre', 'email', 'mensaje'].indexOf(r.data.campo) !== -1) {
        setFieldError(r.data.campo, msg);
        getField(r.data.campo).focus();
      } else {
        setAviso(msg, 'error');
      }
    } else if (r.status === 429) {
      setAviso(r.data.detalle || 'Has enviado demasiados mensajes seguidos. Espera unos minutos.', 'error');
    } else if (r.status === 413) {
      setAviso(r.data.detalle || 'El mensaje es demasiado grande.', 'error');
    } else {
      showUnavailable();
      if (r.data.error === 'token') requestToken();
    }
    return false;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (sending) return;

    /* 1 · Honeypots: si viene relleno es un bot; no se envía a ningún sitio */
    var trap = getField('web').value;
    if (trap !== '' || getField('website').value !== '') {
      showSuccess();
      return;
    }

    /* 2 · Bloqueo por ráfaga */
    if (isBlocked()) {
      var mins = Math.ceil(blockRemainSecs() / 60);
      setAviso('Demasiados envíos. Espera ' + mins + ' min.', 'error');
      return;
    }

    /* 3 · Cooldown entre envíos */
    var wait = cooldownRemainSecs();
    if (wait > 0) {
      setAviso('Espera ' + wait + 's antes del próximo envío.', 'warn');
      return;
    }

    /* 4 · Validación */
    clearErrors();
    setAviso('', '');
    var values = readValues();
    var errors = validate(values);
    var invalid = FIELDS.filter(function (id) { return errors[id]; });
    if (invalid.length) {
      invalid.forEach(function (id) { setFieldError(id, errors[id]); });
      getField(invalid[0]).focus();
      return;
    }

    /* 5 · Envío a la API */
    sending = true;
    btn.disabled = true;
    btn.textContent = 'Enviando…';
    var sent = false;
    try {
      sent = await send(values, trap);
    } finally {
      sending = false;
      if (sent) {
        btn.textContent = 'Enviado ✓';
        setTimeout(function () { startBtnCooldown(btn, BTN_COOLDOWN_S); }, 1600);
      } else {
        btn.disabled = false;
        btn.textContent = 'Enviar mensaje';
      }
    }
  });

  /* el HTML lo trae desactivado: solo se puede enviar con este módulo */
  btn.disabled = false;
}
