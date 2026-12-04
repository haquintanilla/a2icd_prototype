/* MENÚ DE SERVICIOS (todas las páginas)
   - Con mouse: se abre al pasar el cursor por "Servicios"; un clic lleva a la página de Servicios.
   - En celular: el primer toque abre el menú; el segundo lleva a la página de Servicios.
   - Con teclado: Enter abre el menú, Tab recorre sus opciones y Esc lo cierra.
   - Se cierra al tocar o hacer clic fuera de él.
   Sin JavaScript, "Servicios" lleva directo a la página de Servicios. */
(function () {
  document.documentElement.classList.remove('sin-js');

  var item = document.querySelector('.con-submenu');
  if (!item) return;
  var enlace = item.querySelector('.menu-servicios');
  var abierto = false;
  var espera = null;

  function abrir() {
    clearTimeout(espera);
    if (abierto) return;
    abierto = true;
    item.classList.add('abierto');
    enlace.setAttribute('aria-expanded', 'true');
  }
  function cerrar() {
    clearTimeout(espera);
    if (!abierto) return;
    abierto = false;
    item.classList.remove('abierto');
    enlace.setAttribute('aria-expanded', 'false');
  }

  /* Solo el mouse abre al pasar por encima (en celular, el toque también genera
     estos eventos y el menú se abriría y navegaría en el mismo toque) */
  item.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse') abrir();
  });
  item.addEventListener('pointerleave', function (e) {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(espera);
    espera = setTimeout(cerrar, 200); /* un respiro por si el cursor sale sin querer */
  });

  enlace.addEventListener('click', function (e) {
    if (!abierto) { e.preventDefault(); abrir(); }
  });
  document.addEventListener('click', function (e) {
    if (abierto && !item.contains(e.target)) cerrar();
  });
  item.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !item.contains(e.relatedTarget)) cerrar();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && abierto) { cerrar(); enlace.focus(); }
  });
})();
