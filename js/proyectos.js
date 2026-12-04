/* PROYECTOS: filtros por línea de negocio.
   Cada tarjeta dice en data-lineas en qué líneas participó A2 (separadas por espacios):
   proyecto-ejecutivo, ingenierias, iluminacion, fuentes.
   Se puede llegar con un filtro ya puesto: proyectos/?linea=iluminacion
   Sin JavaScript se ven todos los proyectos y los botones no aparecen. */
(function () {
  var filtros = document.querySelector('.filtros');
  var tarjetas = Array.prototype.slice.call(document.querySelectorAll('.proyecto'));
  if (!filtros || !tarjetas.length) return;
  var botones = Array.prototype.slice.call(filtros.querySelectorAll('.filtro'));
  var cuenta = document.getElementById('filtros-cuenta');
  var vacio = document.getElementById('sin-proyectos');
  filtros.hidden = false;

  function existe(linea) {
    return botones.some(function (b) { return b.getAttribute('data-linea') === linea; });
  }

  function filtrar(linea, cambiarDireccion) {
    var visibles = 0;
    tarjetas.forEach(function (t) {
      var lineas = (t.getAttribute('data-lineas') || '').split(' ');
      var ver = linea === 'todos' || lineas.indexOf(linea) !== -1;
      t.hidden = !ver;
      if (ver) visibles++;
    });
    botones.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-linea') === linea ? 'true' : 'false');
    });
    if (cuenta) cuenta.textContent = visibles === 1 ? '1 proyecto' : visibles + ' proyectos';
    if (vacio) vacio.hidden = visibles > 0;
    if (cambiarDireccion && window.history && history.replaceState) {
      history.replaceState(null, '', linea === 'todos' ? location.pathname : '?linea=' + linea);
    }
  }

  botones.forEach(function (b) {
    b.addEventListener('click', function () { filtrar(b.getAttribute('data-linea'), true); });
  });

  var inicial = new URLSearchParams(location.search).get('linea');
  filtrar(inicial && existe(inicial) ? inicial : 'todos', false);
})();
