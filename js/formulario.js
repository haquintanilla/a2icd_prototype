/* FORMULARIO DE CONTACTO (sección Contacto del inicio): revisa los datos, los envía
   sin recargar la página y muestra el resultado. Sin JavaScript el formulario se envía
   igual y enviar.php muestra una página con el resultado.
   Si cambias una regla de los campos, cámbiala también en enviar.php. */
(function () {
  var form = document.getElementById('formulario-contacto');
  if (!form) return;

  /* Los botones "Cuéntanos de tu proyecto" de cada página llegan con la línea ya elegida:
     ./?interes=iluminacion#contacto */
  var interesURL = window.URLSearchParams ? new URLSearchParams(location.search).get('interes') : null;
  if (interesURL) {
    var lista = form.elements.interes;
    for (var i = 0; i < lista.options.length; i++) {
      if (lista.options[i].value && lista.options[i].value === interesURL) { lista.value = interesURL; break; }
    }
  }

  if (!window.fetch || !window.FormData) return;
  var gracias = document.getElementById('contacto-gracias');
  var estado = form.querySelector('.formulario-estado');
  var boton = form.querySelector('button[type="submit"]');
  var textoBoton = boton.textContent;
  var respaldo = 'escríbenos a info@a2icd.com o llámanos al +52 81 8348 7625';
  var inicio = Date.now();
  form.noValidate = true; /* los avisos los muestra la página, en español */

  /* Las mismas reglas que revisa enviar.php en el servidor */
  var reglas = {
    nombre: function (v) { return v ? '' : 'Escribe tu nombre.'; },
    correo: function (v) {
      if (!v) return 'Escribe tu correo.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? ''
        : 'Revisa tu correo; parece incompleto (ejemplo: nombre@empresa.com).';
    },
    telefono: function (v) {
      if (!v) return 'Escribe tu teléfono.';
      var digitos = v.replace(/\D/g, '').length;
      return /^\+?[0-9 ()\-.]+$/.test(v) && digitos >= 10 && digitos <= 15 ? ''
        : 'Revisa tu teléfono: debe tener 10 dígitos (o la lada del país y el número).';
    },
    interes: function (v) { return v ? '' : 'Elige qué te interesa.'; },
    mensaje: function (v) { return v ? '' : 'Escribe tu mensaje.'; }
  };

  function marcar(nombre, texto) {
    var campo = form.elements[nombre];
    var aviso = document.getElementById('e-' + nombre);
    if (!campo || !aviso) return false;
    aviso.textContent = texto || '';
    if (texto) campo.setAttribute('aria-invalid', 'true');
    else campo.removeAttribute('aria-invalid');
    return true;
  }

  /* Revisa todo; regresa el primer campo con problema (o null) */
  function revisar() {
    var primero = null;
    Object.keys(reglas).forEach(function (n) {
      var texto = reglas[n](form.elements[n].value.trim());
      marcar(n, texto);
      if (texto && !primero) primero = form.elements[n];
    });
    return primero;
  }

  /* Un campo marcado se vuelve a revisar mientras se corrige (no al salir de él:
     el aviso desaparecería al oprimir Enviar, el botón se movería y el clic se perdería) */
  Object.keys(reglas).forEach(function (n) {
    function revisarCampo() {
      if (this.getAttribute('aria-invalid') === 'true') marcar(n, reglas[n](this.value.trim()));
    }
    form.elements[n].addEventListener('input', revisarCampo);
    form.elements[n].addEventListener('change', revisarCampo);
  });

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    estado.textContent = '';
    var primero = revisar();
    if (primero) { primero.focus(); return; }

    form.elements.tiempo.value = ((Date.now() - inicio) / 1000).toFixed(1);
    var nombre = form.elements.nombre.value.trim().split(/\s+/)[0];
    boton.disabled = true;
    boton.textContent = 'Enviando…';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (res) {
        if (res.ok) {
          gracias.querySelector('.gracias-titulo').textContent = '¡Gracias, ' + nombre + '!';
          form.reset();
          form.hidden = true;
          gracias.hidden = false;
          gracias.focus();
          return;
        }
        var errores = res.errores || {};
        var hayCampo = false;
        Object.keys(errores).forEach(function (n) {
          if (marcar(n, errores[n]) && !hayCampo) { form.elements[n].focus(); hayCampo = true; }
        });
        if (!hayCampo) {
          estado.textContent = res.mensaje || ('No pudimos enviar tu mensaje. Intenta de nuevo o ' + respaldo + '.');
        }
      })
      .catch(function () {
        estado.textContent = 'No hubo conexión con el servidor. Intenta de nuevo o ' + respaldo + '.';
      })
      .then(function () {
        boton.disabled = false;
        boton.textContent = textoBoton;
      });
  });

  document.getElementById('otro-mensaje').addEventListener('click', function () {
    gracias.hidden = true;
    form.hidden = false;
    inicio = Date.now();
    form.elements.nombre.focus();
  });
})();
