/* andresc_productions · visor de los juegos (Trabajo 04) */
(function () {
  'use strict';
  var visor = document.getElementById('juegoVisor');
  if (!visor) return;
  var marco = document.getElementById('juegoMarco');
  var titulo = document.getElementById('juegoVisorTitulo');
  var tipo = document.getElementById('juegoVisorTipo');
  var pestana = document.getElementById('juegoVisorPestana');
  var cargando = document.getElementById('juegoVisorCargando');
  var zona = visor.querySelector('.jv-zona');
  var ultimoFoco = null;

  function abrir(btn) {
    var src = btn.getAttribute('data-juego');
    if (!src) return;
    ultimoFoco = btn;
    titulo.firstChild.nodeValue = btn.getAttribute('data-titulo') || 'Juego';
    tipo.textContent = btn.getAttribute('data-tipo') || '';
    pestana.href = src;
    cargando.classList.remove('listo');
    visor.hidden = false;
    document.body.classList.add('jv-abierto');
    marco.src = src;
    visor.querySelector('.jv-cerrar').focus();
    try { history.pushState({ juego: src }, '', '#juego-' + (btn.getAttribute('data-id') || '')); } catch (e) {}
  }

  function cerrar(desdeHistorial) {
    if (visor.hidden) return;
    if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
    marco.src = 'about:blank';
    visor.hidden = true;
    document.body.classList.remove('jv-abierto');
    if (!desdeHistorial) { try { history.back(); } catch (e) {} }
    if (ultimoFoco) ultimoFoco.focus();
  }

  marco.addEventListener('load', function () { if (marco.src !== 'about:blank') cargando.classList.add('listo'); });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-juego]');
    if (b) { e.preventDefault(); abrir(b); return; }
    if (e.target.closest('[data-juego-cerrar]')) { e.preventDefault(); cerrar(false); return; }
    if (e.target.closest('[data-juego-completa]')) {
      e.preventDefault();
      var el = zona;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (document.fullscreenElement) { document.exitFullscreen(); }
      else if (fn) { try { fn.call(el); } catch (x) {} }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !visor.hidden && !document.fullscreenElement) cerrar(false);
  });
  window.addEventListener('popstate', function () { if (!visor.hidden) cerrar(true); });

  // abrir directo con un enlace tipo #juego-arteisla
  var m = location.hash.match(/^#juego-([a-z0-9-]+)$/);
  if (m) {
    var b0 = document.querySelector('[data-juego][data-id="' + m[1] + '"]');
    if (b0) { try { history.replaceState(null, '', location.pathname + '#work-juegos'); } catch (e) {} setTimeout(function () { abrir(b0); }, 300); }
  }
})();
