/* andresc_productions · Portafolio Videojuegos, VR, 3D y Web
   Pantalla de inicio, HUD, mini-mapa, niveles, control A B C D y visores. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     DATOS · UNA sola lista con TODAS las piezas del portafolio.
     De aquí salen la vista «Por marcas» (casos y niveles) y la
     vista «Por categorías» (inventario). Una pieza nueva aquí
     aparece en las dos vistas.
     ========================================================= */
  var PLAT = { cel: ['i-cel', 'Celular'], pc: ['i-pc', 'Computador'], vr: ['i-vr', 'Gafas VR'] };
  var CATEGORIAS = [
    { id: 'todo', slug: 'todo', nombre: 'Todo', ico: 'i-todo' },
    { id: 'videojuegos', slug: 'videojuegos', nombre: 'Videojuegos', ico: 'i-pad' },
    { id: 'vr', slug: 'realidad-virtual', nombre: 'Realidad virtual', ico: 'i-vr' },
    { id: 'mundos', slug: 'mundos-3d', nombre: 'Mundos 3D', ico: 'i-cubo' },
    { id: 'webs', slug: 'webs-y-tiendas', nombre: 'Webs y tiendas', ico: 'i-pc' },
    { id: 'modelado', slug: 'modelado-3d', nombre: 'Modelado 3D de producto', ico: 'i-frasco' }
  ];
  var LEIMAR_WEB = 'media/clientes/leimar_web/index.html';
  var PIEZAS = [
    /* ---- Trabajos con marcas ---- */
    { id: 'pitstop-inicio', caso: 'pitstop', cat: 'webs', tipo: 'marca', etiqueta: 'PitStop Greek',
      titulo: 'Web de PitStop Greek · Inicio', rotulo: 'Inicio', forma: 'ancha',
      img: 'img/web/pitstop_inicio.jpg', w: 1440, h: 900, alt: 'Página de inicio de la web de PitStop Greek',
      desc: 'Página de inicio de la web con tienda que hice para PitStop Greek, la marca de yogur griego con temática de Fórmula 1.' },
    { id: 'pitstop-tienda', caso: 'pitstop', cat: 'webs', tipo: 'marca', etiqueta: 'PitStop Greek',
      titulo: 'Web de PitStop Greek · Tienda', rotulo: 'Tienda', forma: 'ancha',
      img: 'img/web/pitstop_tienda.jpg', w: 1440, h: 900, alt: 'Tienda con los 6 sabores en la web de PitStop Greek',
      desc: 'La tienda con los 6 sabores GP. El pedido llega por WhatsApp y se paga con QR.' },
    { id: 'pitstop-celular', caso: 'pitstop', cat: 'webs', tipo: 'marca', etiqueta: 'PitStop Greek',
      titulo: 'Web de PitStop Greek · Celular', rotulo: 'Celular', forma: 'cel',
      img: 'img/web/pitstop_celular.jpg', w: 390, h: 844, alt: 'Web de PitStop Greek vista en celular',
      desc: 'Así se ve la web de PitStop Greek en el celular.' },
    { id: 'leimar-web', caso: 'leimar', cat: 'webs', tipo: 'marca', etiqueta: 'Leimar',
      titulo: 'Web demo de Leimar Tienda Naturista', rotulo: 'Computador', forma: 'ancha',
      img: 'media/clientes/leimar_web_escritorio.webp', w: 1440, h: 900, alt: 'Web de Leimar Tienda Naturista en computador',
      jugar: LEIMAR_WEB, jugarSub: 'Web demo de catálogo',
      desc: 'Propuesta de web de catálogo con buscador, filtros y pedidos por WhatsApp. Se puede probar aquí mismo.' },
    { id: 'leimar-celular', caso: 'leimar', cat: 'webs', tipo: 'marca', etiqueta: 'Leimar',
      titulo: 'Web demo de Leimar · Celular', rotulo: 'Celular', forma: 'cel',
      img: 'media/clientes/leimar_web_celular.webp', w: 390, h: 844, alt: 'Web de Leimar Tienda Naturista en celular',
      desc: 'La web demo de Leimar vista en el celular.' },
    { id: 'pg-frente', caso: 'paguapayo', cat: 'modelado', tipo: 'marca', etiqueta: "Pa' Guapa yo",
      titulo: "Frasco 3D de Pa' Guapa yo · Frente", vista: 'Frente', forma: 'alta',
      img: 'media/clientes/paguapayo_3d_frente.webp', w: 1080, h: 1620, alt: "Render 3D del frasco de Shampoo Natural de Pa' Guapa yo, vista de frente",
      desc: 'Modelo 3D del frasco de Shampoo Natural, hecho en Blender con la etiqueta de la marca. Vista de frente.' },
    { id: 'pg-tres-cuartos', caso: 'paguapayo', cat: 'modelado', tipo: 'marca', etiqueta: "Pa' Guapa yo",
      titulo: "Frasco 3D de Pa' Guapa yo · Tres cuartos", vista: 'Tres cuartos', forma: 'alta',
      img: 'media/clientes/paguapayo_3d_tres_cuartos.webp', w: 1080, h: 1620, alt: "Render 3D del frasco de Shampoo Natural de Pa' Guapa yo, vista tres cuartos",
      desc: 'El mismo frasco visto en tres cuartos, para mostrar su forma y volumen.' },
    { id: 'pg-reverso', caso: 'paguapayo', cat: 'modelado', tipo: 'marca', etiqueta: "Pa' Guapa yo",
      titulo: "Frasco 3D de Pa' Guapa yo · Reverso", vista: 'Reverso', forma: 'alta',
      img: 'media/clientes/paguapayo_3d_reverso.webp', w: 1080, h: 1620, alt: "Render 3D del frasco de Shampoo Natural de Pa' Guapa yo, vista del reverso",
      desc: 'Reverso del frasco con la etiqueta de atrás.' },

    /* ---- Proyectos propios (niveles) ---- */
    { id: 'arteisla', nivel: true, cat: 'videojuegos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 01', titulo: 'ArteIsla', sub: 'Juego educativo · Arte', dato: '110 niveles',
      img: 'img/juegos/arteisla.webp', w: 1200, h: 750, alt: 'Mapa de islas de ArteIsla',
      url: 'juegos/arteisla/index.html', plat: ['cel', 'pc'], internet: false,
      desc: 'Aprende arte e historia del arte isla por isla: 110 niveles con teoría, retos de dibujo y juegos como ahorcado, memoria y detective.',
      tags: ['110 niveles', 'Retos de dibujo', '3 dificultades'],
      controles: 'Haz clic o toca para elegir una isla y responder. Puedes escoger entre 3 dificultades y tu progreso queda guardado en este navegador.' },
    { id: 'saber11', nivel: true, cat: 'videojuegos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 02', titulo: 'Archipiélago Saber 11', sub: 'Juego educativo · ICFES', dato: '1.000 niveles',
      img: 'img/juegos/saber.webp', w: 1200, h: 750, alt: 'Pantalla de inicio de Archipiélago Saber 11',
      url: 'juegos/saber11/index.html', plat: ['cel', 'pc'], internet: false,
      desc: 'Practica para el examen Saber 11 unos minutos al día: 5 islas, una por prueba, 1.000 niveles y simulacros con puntaje de 0 a 500.',
      tags: ['5 islas', '1.000 niveles', 'Simulacros'],
      controles: 'Crea tu perfil, elige la isla de la prueba que quieres practicar y responde con clic o toque. Tu progreso, racha y gemas quedan guardados en este dispositivo.' },
    { id: 'isla-heidy', nivel: true, cat: 'videojuegos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 03', titulo: 'Isla de Heidy de repaso', sub: 'Juego educativo · Inglés A1 a B1', dato: '56 temas',
      img: 'img/juegos/heidy.webp', w: 1200, h: 750, alt: 'Mapa de islas de Isla de Heidy de repaso',
      url: 'juegos/isla-heidy/index.html', plat: ['cel', 'pc'], internet: false,
      desc: 'Repasa inglés por islas del Marco Común Europeo: temas con 10 niveles, guías con narración, exámenes y racha diaria.',
      tags: ['56 temas', 'Guías narradas', 'Exámenes'],
      controles: 'Elige una isla y un tema, escucha la guía narrada (activa el sonido) y responde con clic o toque. El progreso se guarda en este navegador.' },
    { id: 'exploracion-vr', nivel: true, cat: 'vr', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 04', titulo: 'Exploración VR', sub: 'Museo 3D · VR', dato: '4 salas',
      img: 'img/juegos/vr.webp', w: 1200, h: 750, alt: 'Escenario del museo Exploración VR',
      url: 'juegos/exploracion-vr/index.html', plat: ['cel', 'pc', 'vr'], internet: true,
      desc: 'Recorre mi museo en 3D: una sala central con escenario y tres salas (Audiovisual, Arte plástico y Diseño) con mi trabajo. En el celular funciona con giroscopio y gafas VR.',
      tags: ['Gafas VR', 'Celular en horizontal', 'Mouse y teclado'],
      controles: 'Computador: mouse y teclado para moverte por las salas. Celular: ponlo en horizontal y muévelo para mirar con el giroscopio, o úsalo con gafas VR. Es un archivo pesado, así que puede tardar un poco en cargar.' },
    { id: 'estudio-3d', nivel: true, cat: 'mundos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 05', titulo: 'Estudio andresc_productions 3D', sub: 'Recorrido 3D', dato: '150 m²',
      tituloHtml: 'Estudio <span class="marca-palabra">andresc<i class="guion" aria-hidden="true"></i>productions</span> 3D',
      img: 'img/juegos/estudio.webp', w: 1200, h: 750, alt: 'Oficina del estudio en 3D con escritorios y computadores',
      url: 'juegos/estudio-3d/index.html', plat: ['cel', 'pc'], internet: true,
      desc: 'Recorrido en 3D del local de 150 m² que proyecto para andresc_productions, con cada zona de trabajo y su equipo.',
      tags: ['150 m²', 'Primera persona', 'Equipos por zona'],
      controles: 'Recorres el local en primera persona. Computador: mouse y teclado. Celular: ponlo en horizontal.' },
    { id: 'isla-batalla', nivel: true, cat: 'mundos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 06', titulo: 'Isla campo de batalla', sub: 'Mundo abierto 3D', dato: '3 km · 6 zonas',
      img: 'img/juegos/isla.webp', w: 1200, h: 750, alt: 'Vista aérea de la isla con bosques y montañas',
      url: 'juegos/isla-batalla/index.html', plat: ['cel', 'pc'], internet: true,
      desc: 'Escenario para un juego de mundo abierto: una isla de unos 3 km con montañas, playas, mar, bosques, pasto con viento y seis zonas de combate. Carga por sectores, como en Minecraft.',
      tags: ['3 km', '6 zonas', 'Hasta 4K'],
      controles: 'Recorres la isla en primera persona. Computador: mouse y teclado. Celular: ponlo en horizontal. El mundo va cargando por sectores mientras avanzas.' },
    { id: 'jordan-3d', nivel: true, cat: 'mundos', tipo: 'propio', etiqueta: 'Proyecto propio',
      num: 'Nivel 07', titulo: 'Jordán Sexta Etapa 3D', sub: 'Barrio de Ibagué en 3D', dato: 'Datos reales',
      img: 'img/juegos/jordan.webp', w: 1200, h: 750, alt: 'Calle del barrio Jordán Sexta Etapa en 3D',
      url: 'juegos/jordan-3d/index.html', plat: ['cel', 'pc'], internet: true,
      desc: 'El barrio Jordán Sexta Etapa de Ibagué recreado en 3D con datos reales de OpenStreetMap: calles con su nombre, minimapa, brújula y colisiones.',
      tags: ['Datos reales', 'Minimapa', 'Primera persona'],
      controles: 'Camina por las calles en primera persona y usa el minimapa y la brújula para ubicarte. Computador: mouse y teclado. Celular: ponlo en horizontal.' }
  ];
  var PIEZA = {}, NIVELES = {}, CAT = {};
  PIEZAS.forEach(function (p) { PIEZA[p.id] = p; if (p.nivel) NIVELES[p.id] = p; });
  CATEGORIAS.forEach(function (c) { CAT[c.id] = c; });

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function enCat(c) { return PIEZAS.filter(function (p) { return c === 'todo' || p.cat === c; }); }
  function accionDe(p) { return p.nivel ? 'Ver nivel' : (p.jugar ? 'Probar la web' : 'Ver imagen'); }
  var ICO_PLAT = function (p) { return p.plat.map(function (k) { return '<svg aria-hidden="true"><use href="#' + PLAT[k][0] + '"/></svg>'; }).join(''); };
  var TXT_PLAT = function (p) { return p.plat.map(function (k) { return PLAT[k][1]; }).join(', ').replace(/, ([^,]*)$/, ' y $1'); };

  /* ---------- Vista «Por marcas»: piezas de cada caso ---------- */
  $$('[data-caso]').forEach(function (cont) {
    cont.innerHTML = PIEZAS.filter(function (p) { return p.caso === cont.getAttribute('data-caso'); }).map(function (p) {
      return '<button type="button" class="pieza pieza-' + p.forma + '" data-ver="' + p.img + '" data-alt="' + esc(p.alt) + '">' +
        '<img src="' + p.img + '" alt="' + esc(p.alt) + '" data-nombre="' + esc(p.titulo) + '" width="' + p.w + '" height="' + p.h + '" loading="lazy">' +
        '<span class="pieza-rotulo">' + esc(p.rotulo) + '</span></button>';
    }).join('');
  });
  /* Visor 3D de Pa' Guapa yo (vistas del modelo) */
  (function () {
    var v = $('#visor3d'), botones = $('#visor3dVistas');
    if (!v) return;
    var vistas = PIEZAS.filter(function (p) { return p.caso === 'paguapayo'; });
    v.insertAdjacentHTML('afterbegin', vistas.map(function (p, i) {
      return '<img src="' + p.img + '" alt="' + esc(p.alt) + '" data-nombre="' + esc(p.titulo) + '" width="' + p.w + '" height="' + p.h + '"' +
        (i === 0 ? ' class="activa"' : ' loading="lazy"') + ' draggable="false">';
    }).join(''));
    v.setAttribute('aria-valuemax', vistas.length - 1);
    v.setAttribute('aria-valuetext', vistas[0].vista);
    v.setAttribute('data-nombres', vistas.map(function (p) { return p.vista; }).join('|'));
    if (botones) botones.innerHTML = vistas.map(function (p, i) {
      return '<button type="button" data-vista="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(p.vista) + '</button>';
    }).join('');
  })();
  /* Niveles (proyectos propios) */
  (function () {
    var grid = $('#nivelesGrid');
    if (!grid) return;
    grid.innerHTML = PIEZAS.filter(function (p) { return p.nivel; }).map(function (p) {
      return '<li class="nivel-item" data-cat="' + p.cat + '">' +
        '<button type="button" class="nivel" id="nivel-' + p.id + '" data-nivel="' + p.id + '">' +
        '<span class="nivel-portada"><img src="' + p.img + '" alt="' + esc(p.alt) + '" data-nombre="' + esc(p.titulo) + '" width="' + p.w + '" height="' + p.h + '" loading="lazy">' +
        (p.internet ? '<span class="nivel-internet"><svg aria-hidden="true"><use href="#i-net"/></svg>Internet</span>' : '') + '</span>' +
        '<span class="nivel-cuerpo"><span class="nivel-num">' + p.num + '</span>' +
        '<span class="nivel-nombre">' + (p.tituloHtml || esc(p.titulo)) + '</span>' +
        '<span class="nivel-tipo">' + esc(p.sub) + '</span>' +
        '<span class="nivel-pie"><span class="nivel-plat" aria-label="' + TXT_PLAT(p) + '">' + ICO_PLAT(p) + '</span><span class="nivel-dato">' + esc(p.dato) + '</span></span>' +
        '</span></button></li>';
    }).join('');
    /* Filtros de niveles: las mismas categorías del inventario */
    var filtros = $('#filtrosNiveles');
    if (!filtros) return;
    var niveles = PIEZAS.filter(function (p) { return p.nivel; });
    filtros.innerHTML = CATEGORIAS.map(function (c) {
      var n = niveles.filter(function (p) { return c.id === 'todo' || p.cat === c.id; }).length;
      if (!n) return '';
      return '<button type="button" data-filtro="' + c.id + '" aria-pressed="' + (c.id === 'todo') + '">' + (c.id === 'todo' ? 'Todos' : c.nombre) + ' <span>' + n + '</span></button>';
    }).join('');
  })();

  /* ---------- Vista «Por categorías»: pestañas e inventario ---------- */
  (function () {
    var tabs = $('#invTabs'), grid = $('#invGrid');
    if (!tabs || !grid) return;
    tabs.innerHTML = CATEGORIAS.map(function (c) {
      var n = enCat(c.id).length;
      if (!n) return '';
      return '<button type="button" class="inv-tab" role="tab" id="tab-' + c.slug + '" data-cat="' + c.id + '" aria-controls="invPanel" aria-selected="false" tabindex="-1">' +
        '<svg aria-hidden="true"><use href="#' + c.ico + '"/></svg><span class="inv-tab-nombre">' + c.nombre + '</span><span class="inv-tab-num">' + n + '</span></button>';
    }).join('');
    grid.innerHTML = PIEZAS.map(function (p) {
      var c = CAT[p.cat];
      return '<li class="inv-item" data-cat="' + p.cat + '">' +
        '<button type="button" class="objeto objeto-' + p.tipo + '" data-id="' + p.id + '"' + (p.nivel ? ' data-nivel="' + p.id + '"' : '') +
        ' aria-label="' + esc(p.titulo + '. ' + c.nombre + '. ' + p.etiqueta + '. ' + accionDe(p)) + '">' +
        '<span class="objeto-img objeto-' + (p.forma || 'ancha') + '"><img src="' + p.img + '" alt="" data-nombre="' + esc(p.titulo) + '" width="' + p.w + '" height="' + p.h + '" loading="lazy"></span>' +
        '<span class="objeto-chip">' + esc(p.etiqueta) + '</span>' +
        '<span class="objeto-slot" aria-hidden="true"></span>' +
        '<span class="objeto-cuerpo"><span class="objeto-nombre">' + (p.tituloHtml || esc(p.titulo)) + '</span>' +
        '<span class="objeto-cat"><svg aria-hidden="true"><use href="#' + c.ico + '"/></svg>' + c.nombre + '</span></span>' +
        '</button></li>';
    }).join('');
  })();

  /* ---------- Pila de capas (pantalla de inicio, panel, jugador, visor) ---------- */
  var pila = [];
  var hijosBody = $$('body > *').filter(function (el) { return el.tagName !== 'SCRIPT'; });
  function actualizarInert() {
    var arriba = pila[pila.length - 1];
    hijosBody.forEach(function (el) {
      var activo = !arriba || el === arriba.el || (arriba.extra && arriba.extra.indexOf(el) > -1);
      if ('inert' in el) el.inert = !activo;
    });
    document.body.classList.toggle('bloqueado', pila.length > 0);
  }
  function abrirCapa(el, cerrar, extra) {
    pila.push({ el: el, cerrar: cerrar, extra: extra || [] });
    actualizarInert();
  }
  function quitarCapa(el) {
    pila = pila.filter(function (c) { return c.el !== el; });
    actualizarInert();
  }
  function cerrarArriba() {
    var arriba = pila[pila.length - 1];
    if (arriba) { arriba.cerrar(); return true; }
    return false;
  }

  /* =========================================================
     PANTALLA DE INICIO · PRESS START
     ========================================================= */
  var arranque = $('#arranque');
  var visto = false;
  try { visto = sessionStorage.getItem('ap_arranque') === '1'; } catch (e) { /* sin almacenamiento */ }
  if (arranque && !visto && !location.hash) {
    var lleno = $('#cargaLleno'), pct = $('#cargaPct'), txt = $('#cargaTexto'), boton = $('#pressStart');
    var listo = false, saliendo = false;
    arranque.hidden = false;
    abrirCapa(arranque, function () { salir(); });

    var mensajes = [[0, 'Cargando niveles'], [40, 'Cargando mundos 3D'], [75, 'Preparando el control'], [100, 'Listo']];
    var poner = function (p) {
      lleno.style.setProperty('--p', p + '%');
      pct.textContent = Math.round(p) + '%';
      for (var i = mensajes.length - 1; i >= 0; i--) { if (p >= mensajes[i][0]) { txt.textContent = mensajes[i][1]; break; } }
    };
    var terminar = function () {
      if (listo) return;
      listo = true; poner(100);
      arranque.classList.add('listo');
      boton.focus({ preventScroll: true });
    };
    if (reducido) { terminar(); }
    else {
      var inicio = null, dur = 1700;
      var paso = function (t) {
        if (listo) return;
        if (!inicio) inicio = t;
        var k = Math.min(1, (t - inicio) / dur);
        var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        poner(Math.floor(e * 100));
        if (k < 1) requestAnimationFrame(paso); else terminar();
      };
      setTimeout(function () { requestAnimationFrame(paso); }, 450);
    }
    var salir = function () {
      if (saliendo) return;
      if (!listo) terminar();
      saliendo = true;
      try { sessionStorage.setItem('ap_arranque', '1'); } catch (e) { /* nada */ }
      arranque.classList.add('saliendo');
      var fin = function () {
        arranque.hidden = true;
        quitarCapa(arranque);
        var h1 = $('#portadaTitulo');
        if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      };
      if (reducido) fin(); else setTimeout(fin, 720);
    };
    arranque.addEventListener('click', salir);
    arranque.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key.toLowerCase() === 'a') { e.preventDefault(); salir(); }
    });
  }

  /* =========================================================
     HUD · ZONAS · MINI-MAPA
     ========================================================= */
  var todasZonas = $$('.zona'), zonas = todasZonas.slice();
  var hudNum = $('#hudNum'), hudNombre = $('#hudNombre'), barra = $('#hudBarra');
  var enlacesMapa = $$('.minimapa a');
  var zonaActual = 0;
  /* Solo cuentan las zonas visibles del modo actual (marcas o categorías) */
  function recalcularZonas() {
    zonas = todasZonas.filter(function (z) { return !z.hidden; });
    enlacesMapa = $$('.minimapa a').filter(function (a) { return !a.parentNode.hidden; });
    zonas.forEach(function (z, i) {
      var tag = $('.zona-tag', z);
      if (tag) tag.textContent = tag.textContent.replace(/^Zona \d+/, 'Zona ' + (i + 1));
    });
    $$('.minimapa a').forEach(function (a) { a.classList.remove('visitada', 'activa'); });
  }
  function marcarZona(i) {
    zonaActual = i;
    var z = zonas[i];
    if (hudNum) hudNum.textContent = 'Zona ' + (i + 1) + '/' + zonas.length;
    if (hudNombre) hudNombre.textContent = z.getAttribute('data-nombre');
    /* En el inventario, C y D cambian de pestaña */
    var enInv = z.id === 'categorias';
    var pc = $('.pad-c'), pd = $('.pad-d');
    if (pc) pc.title = enInv ? 'C · Pestaña anterior' : 'C · Anterior';
    if (pd) pd.title = enInv ? 'D · Pestaña siguiente' : 'D · Siguiente';
    enlacesMapa.forEach(function (a, j) {
      a.classList.toggle('activa', j === i);
      if (j < i) a.classList.add('visitada');
      if (j === i) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        var i = zonas.indexOf(en.target);
        if (en.isIntersecting && i > -1) marcarZona(i);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    todasZonas.forEach(function (z) { io.observe(z); });
  }
  var pendiente = false;
  function avance() {
    pendiente = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    if (barra) barra.style.setProperty('--avance', max > 0 ? Math.min(1, scrollY / max) : 0);
  }
  addEventListener('scroll', function () { if (!pendiente) { pendiente = true; requestAnimationFrame(avance); } }, { passive: true });
  avance();
  function irZona(i) {
    i = Math.max(0, Math.min(zonas.length - 1, i));
    zonas[i].scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
    marcarZona(i);
  }

  /* Menú «Cambiar de mundo»: se cierra al hacer clic fuera */
  var mundos = $('.hud-mundos');
  document.addEventListener('click', function (e) { if (mundos && mundos.open && !mundos.contains(e.target)) mundos.open = false; });

  /* =========================================================
     SELECCIÓN DE TARJETAS + NAVEGACIÓN CON FLECHAS
     ========================================================= */
  var SELECCIONABLE = '.nivel, .pieza, .objeto, .contacto-card';
  var seleccion = null;
  function seleccionar(el, enfocar) {
    if (seleccion && seleccion !== el) seleccion.classList.remove('sel');
    seleccion = el;
    if (el) {
      el.classList.add('sel');
      if (el.classList.contains('objeto')) infoObjeto(el);
      if (enfocar) {
        el.focus({ preventScroll: true });
        el.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'nearest' });
      }
    }
  }
  function visibles(grupo) {
    return $$(SELECCIONABLE, grupo).filter(function (el) { return el.offsetParent !== null; });
  }
  document.addEventListener('focusin', function (e) {
    var t = e.target.closest && e.target.closest(SELECCIONABLE);
    if (t) seleccionar(t, false);
  });
  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest && e.target.closest(SELECCIONABLE);
    if (t && t !== seleccion) seleccionar(t, false);
  });

  function vecino(el, dir) {
    var grupo = el.closest('[data-grid]');
    if (!grupo) return null;
    var lista = visibles(grupo), i = lista.indexOf(el);
    if (dir === 'izq') return lista[i - 1] || null;
    if (dir === 'der') return lista[i + 1] || null;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var mejor = null, dist = Infinity;
    lista.forEach(function (o) {
      if (o === el) return;
      var q = o.getBoundingClientRect(), ox = q.left + q.width / 2, oy = q.top + q.height / 2;
      if (dir === 'abajo' && oy <= cy + 4) return;
      if (dir === 'arriba' && oy >= cy - 4) return;
      var d = Math.abs(oy - cy) * 2 + Math.abs(ox - cx);
      if (d < dist) { dist = d; mejor = o; }
    });
    return mejor;
  }

  var TECLAS = { ArrowLeft: 'izq', ArrowRight: 'der', ArrowUp: 'arriba', ArrowDown: 'abajo' };
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') {
      if (mundos && mundos.open) { mundos.open = false; mundos.querySelector('summary').focus(); return; }
      if (cerrarArriba()) e.preventDefault();
      return;
    }
    var activo = document.activeElement;
    if (TECLAS[e.key] && activo && activo.matches && activo.matches(SELECCIONABLE) && !pila.length) {
      var sig = vecino(activo, TECLAS[e.key]);
      if (sig) { e.preventDefault(); seleccionar(sig, true); }
      return;
    }
    /* Panel abierto: flechas cambian de nivel */
    if (pila.length && pila[pila.length - 1].el === panel && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault(); moverNivel(e.key === 'ArrowLeft' ? -1 : 1); return;
    }
    /* Letras A B C D como el control */
    var tag = activo && activo.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var k = e.key.length === 1 ? e.key.toUpperCase() : '';
    if (k === 'A' || k === 'B' || k === 'C' || k === 'D') {
      if (arranque && !arranque.hidden) return;
      e.preventDefault(); pulsar(k);
    }
  });

  /* =========================================================
     CONTROL A B C D (VR BOX)
     ========================================================= */
  function enPantalla(el) {
    if (!el || el.offsetParent === null) return false;
    var r = el.getBoundingClientRect();
    return r.bottom > 60 && r.top < innerHeight;
  }
  function primeraDeZona() {
    var z = zonas[zonaActual];
    var lista = visibles(z);
    return lista[0] || null;
  }
  function moverSeleccion(delta) {
    if (seleccion && enPantalla(seleccion)) {
      var grupo = seleccion.closest('[data-grid]');
      var lista = visibles(grupo), i = lista.indexOf(seleccion) + delta;
      if (i >= 0 && i < lista.length) { seleccionar(lista[i], true); return; }
      /* Saltar al siguiente grupo dentro de la misma zona */
      var todos = visibles(zonas[zonaActual]);
      var j = todos.indexOf(seleccion) + delta;
      if (j >= 0 && j < todos.length) { seleccionar(todos[j], true); return; }
    }
    seleccionar(null);
    irZona(zonaActual + delta);
  }
  function pulsar(tecla) {
    var boton = $('.pad[data-pad="' + tecla + '"]');
    if (boton) { boton.classList.add('pulsado'); setTimeout(function () { boton.classList.remove('pulsado'); }, 140); }
    var arriba = pila[pila.length - 1];
    if (arriba && arriba.el === arranque) { arriba.cerrar(); return; }
    if (tecla === 'B') { if (!cerrarArriba()) irZona(zonaActual - 1); return; }
    if (arriba && arriba.el === panel) {
      if (tecla === 'A') $('#panelJugar').click();
      if (tecla === 'C') moverNivel(-1);
      if (tecla === 'D') moverNivel(1);
      return;
    }
    if (arriba) return;
    if ((tecla === 'C' || tecla === 'D') && zonas[zonaActual] && zonas[zonaActual].id === 'categorias') {
      moverTab(tecla === 'C' ? -1 : 1, true); return;
    }
    if (tecla === 'A') {
      if (seleccion && enPantalla(seleccion)) { seleccion.click(); return; }
      var p = primeraDeZona();
      if (p) { seleccionar(p, true); return; }
      var destino = modo === 'categorias' ? $('#categorias') : $('#niveles');
      irZona(zonas.indexOf(destino));
      var n = visibles(modo === 'categorias' ? $('#invGrid') : $('#nivelesGrid'))[0];
      if (n) setTimeout(function () { seleccionar(n, true); }, reducido ? 0 : 450);
      return;
    }
    if (tecla === 'C') moverSeleccion(-1);
    if (tecla === 'D') moverSeleccion(1);
  }
  $$('.pad').forEach(function (b) {
    b.addEventListener('click', function () { pulsar(b.getAttribute('data-pad')); });
  });
  var control = $('#control'), toggle = $('#controlToggle');
  if (toggle) toggle.addEventListener('click', function () {
    var abierto = control.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    toggle.querySelector('.sr').textContent = abierto ? 'Ocultar control' : 'Mostrar control';
  });

  /* =========================================================
     FILTROS DE NIVELES
     ========================================================= */
  $$('#filtrosNiveles button').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filtro');
      $$('#filtrosNiveles button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      $$('#nivelesGrid .nivel-item').forEach(function (li) { li.hidden = !(f === 'todo' || li.getAttribute('data-cat') === f); });
    });
  });

  /* =========================================================
     INCLINACIÓN 3D DE TARJETAS
     ========================================================= */
  if (!reducido && window.matchMedia('(hover: hover)').matches) {
    $$('.nivel').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.classList.add('inclinando');
        card.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (x * 11).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('inclinando');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* =========================================================
     PANEL DE NIVEL
     ========================================================= */
  var panel = $('#panel'), panelFondo = $('#panelFondo');
  var nivelActual = null, origenPanel = null, gridPanel = null;
  /* Orden de niveles según desde dónde se abrió el panel (niveles o inventario) */
  function ordenNiveles() {
    return visibles(gridPanel || $('#nivelesGrid')).filter(function (b) { return b.hasAttribute('data-nivel'); })
      .map(function (b) { return b.getAttribute('data-nivel'); });
  }
  function llenarPanel(id) {
    var d = NIVELES[id]; if (!d) return;
    nivelActual = id;
    $('#panelNum').textContent = d.num;
    var img = $('#panelImg'); img.src = d.img; img.alt = d.alt;
    if (d.tituloHtml) $('#panelTitulo').innerHTML = d.tituloHtml; else $('#panelTitulo').textContent = d.titulo;
    $('#panelTipo').textContent = d.sub;
    $('#panelPlat').innerHTML = d.plat.map(function (p) {
      return '<span><svg aria-hidden="true"><use href="#' + PLAT[p][0] + '"/></svg>' + PLAT[p][1] + '</span>';
    }).join('');
    $('#panelInternet').hidden = !d.internet;
    $('#panelDesc').textContent = d.desc;
    $('#panelTags').innerHTML = d.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    $('#panelControles').textContent = d.controles;
    $('#panelPestana').href = d.url;
    var orden = ordenNiveles(), i = orden.indexOf(id);
    $('#panelAnt').disabled = i <= 0;
    $('#panelSig').disabled = i < 0 || i >= orden.length - 1;
    $('.panel-scroll', panel).scrollTop = 0;
  }
  function abrirPanel(id, origen) {
    origenPanel = origen || null;
    gridPanel = (origen && origen.closest('[data-grid]')) || $('#nivelesGrid');
    llenarPanel(id);
    panel.hidden = false; panelFondo.hidden = false;
    abrirCapa(panel, cerrarPanel, [panelFondo]);
    $('#panelJugar').focus({ preventScroll: true });
  }
  function cerrarPanel() {
    panel.hidden = true; panelFondo.hidden = true;
    quitarCapa(panel);
    var destino = (gridPanel && $('[data-nivel="' + nivelActual + '"]', gridPanel)) || origenPanel;
    if (destino) { seleccionar(destino, false); destino.focus({ preventScroll: true }); }
  }
  function moverNivel(delta) {
    var orden = ordenNiveles(), i = orden.indexOf(nivelActual) + delta;
    if (i >= 0 && i < orden.length) { llenarPanel(orden[i]); $('#panelJugar').focus({ preventScroll: true }); }
  }
  $$('#nivelesGrid .nivel').forEach(function (b) {
    b.addEventListener('click', function () { abrirPanel(b.getAttribute('data-nivel'), b); });
  });
  panelFondo.addEventListener('click', cerrarPanel);
  $('[data-cerrar]', panel).addEventListener('click', cerrarPanel);
  $('#panelAnt').addEventListener('click', function () { moverNivel(-1); });
  $('#panelSig').addEventListener('click', function () { moverNivel(1); });
  $('#panelJugar').addEventListener('click', function () {
    var d = NIVELES[nivelActual];
    abrirJugador(d.url, d.titulo, d.sub, d.internet, $('#panelJugar'));
  });

  /* =========================================================
     JUGAR AQUÍ (iframe a pantalla completa)
     ========================================================= */
  var jugador = $('#jugador'), marco = $('#jugadorMarco'), cargando = $('#jugadorCargando'), cargandoTxt = $('#jugadorCargandoTexto');
  var origenJugador = null, avisoLento = null;
  function abrirJugador(url, titulo, sub, internet, origen) {
    origenJugador = origen || null;
    $('#jugadorTitulo').textContent = titulo;
    $('#jugadorSub').textContent = sub || '';
    $('#jugadorPestana').href = url;
    cargando.hidden = false;
    cargandoTxt.textContent = internet ? 'Cargando nivel… Este mundo 3D necesita internet.' : 'Cargando…';
    clearTimeout(avisoLento);
    avisoLento = setTimeout(function () {
      cargandoTxt.textContent = 'Sigue cargando. Si no abre, usa «Pestaña nueva».';
    }, 9000);
    jugador.hidden = false;
    abrirCapa(jugador, cerrarJugador);
    marco.src = url;
    $('[data-cerrar]', jugador).focus({ preventScroll: true });
  }
  function cerrarJugador() {
    clearTimeout(avisoLento);
    if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); }
    marco.src = 'about:blank';
    jugador.hidden = true;
    quitarCapa(jugador);
    if (origenJugador) origenJugador.focus({ preventScroll: true });
  }
  marco.addEventListener('load', function () {
    if (marco.getAttribute('src') !== 'about:blank') { clearTimeout(avisoLento); cargando.hidden = true; }
  });
  $('[data-cerrar]', jugador).addEventListener('click', cerrarJugador);
  var btnCompleta = $('#jugadorCompleta');
  btnCompleta.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (jugador.requestFullscreen) jugador.requestFullscreen().catch(function () {});
  });
  document.addEventListener('fullscreenchange', function () {
    btnCompleta.textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  });
  if (!document.fullscreenEnabled) btnCompleta.hidden = true;
  $$('[data-jugar]').forEach(function (b) {
    b.addEventListener('click', function () {
      abrirJugador(b.getAttribute('data-jugar'), b.getAttribute('data-titulo'), b.getAttribute('data-sub'), false, b);
    });
  });

  /* =========================================================
     VISOR DE IMÁGENES (capturas y hoja de vida)
     ========================================================= */
  var visor = $('#visor'), visorImg = $('#visorImg'), visorPdf = $('#visorPdf'), origenVisor = null;
  function abrirVisor(src, alt, pdf, origen) {
    origenVisor = origen || null;
    visorImg.src = src; visorImg.alt = alt || '';
    visor.setAttribute('aria-label', alt || 'Imagen ampliada');
    if (pdf) { visorPdf.href = pdf; visorPdf.hidden = false; } else { visorPdf.hidden = true; }
    visor.hidden = false;
    abrirCapa(visor, cerrarVisor);
    $('[data-cerrar]', visor).focus({ preventScroll: true });
  }
  function cerrarVisor() {
    visor.hidden = true;
    quitarCapa(visor);
    if (origenVisor) origenVisor.focus({ preventScroll: true });
  }
  $('[data-cerrar]', visor).addEventListener('click', cerrarVisor);
  visor.addEventListener('click', function (e) { if (e.target === visor || e.target.classList.contains('visor-zona')) cerrarVisor(); });
  $$('[data-ver]').forEach(function (b) {
    b.addEventListener('click', function () { abrirVisor(b.getAttribute('data-ver'), b.getAttribute('data-alt'), b.getAttribute('data-pdf'), b); });
  });

  /* Mantener el foco dentro de la capa de arriba */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !pila.length) return;
    var capa = pila[pila.length - 1].el;
    var focos = $$('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])', capa).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!focos.length) return;
    var primero = focos[0], ultimo = focos[focos.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  });

  /* =========================================================
     VISOR 3D · Pa' Guapa yo
     ========================================================= */
  var v3 = $('#visor3d');
  if (v3) {
    var vistas = $$('img', v3), nombres = (v3.getAttribute('data-nombres') || '').split('|'), idx = 0;
    var botonesVista = $$('.visor3d-vistas button');
    var pista = $('.visor3d-pista', v3);
    var mostrar = function (n) {
      idx = (n + vistas.length) % vistas.length;
      vistas.forEach(function (im, i) { im.classList.toggle('activa', i === idx); });
      botonesVista.forEach(function (b, i) { b.setAttribute('aria-pressed', i === idx ? 'true' : 'false'); });
      v3.setAttribute('aria-valuenow', idx);
      v3.setAttribute('aria-valuetext', nombres[idx]);
    };
    /* Precargar las otras vistas cuando el visor esté cerca */
    var precargar = function () { vistas.forEach(function (im) { im.loading = 'eager'; }); };
    if ('IntersectionObserver' in window) {
      var io3 = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { precargar(); io3.disconnect(); } }, { rootMargin: '400px' });
      io3.observe(v3);
    } else precargar();

    var arrastrando = false, x0 = 0, base = 0, PASO = 70;
    v3.addEventListener('pointerdown', function (e) {
      arrastrando = true; x0 = e.clientX; base = idx;
      v3.setPointerCapture && v3.setPointerCapture(e.pointerId);
    });
    v3.addEventListener('pointermove', function (e) {
      if (!arrastrando) return;
      var pasos = Math.round((x0 - e.clientX) / PASO);
      if ((base + pasos + vistas.length * 10) % vistas.length !== idx) { mostrar(base + pasos); if (pista) pista.hidden = true; }
    });
    var soltar = function () { arrastrando = false; };
    v3.addEventListener('pointerup', soltar);
    v3.addEventListener('pointercancel', soltar);
    v3.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); mostrar(idx + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); mostrar(idx - 1); }
      else if (e.key === 'Home') { e.preventDefault(); mostrar(0); }
      else if (e.key === 'End') { e.preventDefault(); mostrar(vistas.length - 1); }
    });
    botonesVista.forEach(function (b) {
      b.addEventListener('click', function () { mostrar(+b.getAttribute('data-vista')); });
    });
  }

  /* =========================================================
     BARRAS DE XP
     ========================================================= */
  var xp = $('#xp');
  if (xp) {
    if (reducido || !('IntersectionObserver' in window)) xp.classList.add('visto');
    else {
      var ioXp = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { xp.classList.add('visto'); ioXp.disconnect(); }
      }, { threshold: .25 });
      ioXp.observe(xp);
    }
  }

  /* =========================================================
     MODOS · «Por marcas» / «Por categorías»
     ========================================================= */
  var modo = 'marcas';
  var secCategorias = $('#categorias');
  function ponerModo(m) {
    if (m !== 'marcas' && m !== 'categorias') m = 'marcas';
    modo = m;
    document.body.setAttribute('data-modo', m);
    $$('[data-modo-solo]').forEach(function (el) { el.hidden = el.getAttribute('data-modo-solo') !== m; });
    $$('.modo-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-modo') === m ? 'true' : 'false'); });
    var hc = $('.hud-cat');
    if (hc) { if (m === 'categorias') hc.setAttribute('aria-current', 'true'); else hc.removeAttribute('aria-current'); }
    recalcularZonas();
    if (zonaActual >= zonas.length) zonaActual = 0;
    marcarZona(zonaActual);
  }
  /* ¿Qué modo pide un enlace o un hash? */
  function modoDeHash(h) {
    if (!h || h.charAt(0) !== '#' || h.length < 2) return null;
    if (h === '#categorias' || h.indexOf('#cat-') === 0) return 'categorias';
    var el = null;
    try { el = document.getElementById(decodeURIComponent(h.slice(1))); } catch (e) { el = null; }
    var solo = el && el.closest('[data-modo-solo]');
    return solo ? solo.getAttribute('data-modo-solo') : null;
  }
  function catDeHash(h) {
    if (!h || h.indexOf('#cat-') !== 0) return null;
    var slug = h.slice(5);
    var c = CATEGORIAS.filter(function (x) { return x.slug === slug || x.id === slug; })[0];
    return c ? c.id : null;
  }
  function ponerHash(h) {
    try { history.replaceState(null, '', h); } catch (e) { /* archivo local sin historial */ }
  }
  function irCategorias(suave) {
    if (!secCategorias) return;
    secCategorias.scrollIntoView({ behavior: suave && !reducido ? 'smooth' : 'auto', block: 'start' });
  }

  $$('.modo-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-modo');
      ponerModo(m);
      if (m === 'categorias') { ponerHash('#cat-' + CAT[catActual].slug); irCategorias(true); }
      else { ponerHash('#marcas'); $('#marcas').scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' }); }
    });
  });

  /* Enlaces internos: si apuntan a una sección del otro modo, se cambia de modo antes de saltar */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    var m = modoDeHash(h);
    if (m && m !== modo) ponerModo(m);
    /* Si el nivel está escondido por un filtro, se vuelve a «Todos» */
    var dest = h.length > 1 && document.getElementById(h.slice(1));
    var item = dest && dest.closest && dest.closest('.nivel-item');
    if (item && item.hidden) { var todos = $('#filtrosNiveles button[data-filtro="todo"]'); if (todos) todos.click(); }
    if (m === 'categorias') {
      e.preventDefault();
      var c = catDeHash(h);
      if (c) elegirTab(c, false);
      ponerHash('#cat-' + CAT[catActual].slug);
      irCategorias(true);
    }
  }, true);
  addEventListener('hashchange', function () {
    var m = modoDeHash(location.hash);
    if (!m) return;
    var cambio = m !== modo;
    if (cambio) ponerModo(m);
    if (m === 'categorias') {
      var c = catDeHash(location.hash);
      if (c) elegirTab(c, false);
      irCategorias(false);
    } else if (cambio) {
      var el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ block: 'start' });
    }
  });

  /* =========================================================
     INVENTARIO POR CATEGORÍAS (pestañas tipo menú de juego)
     ========================================================= */
  var invTabs = $('#invTabs'), invGrid = $('#invGrid'), invPanel = $('#invPanel');
  var invCat = $('#invCat'), invCuenta = $('#invCuenta');
  var invInfoTitulo = $('#invInfoTitulo'), invInfoTexto = $('#invInfoTexto'), invInfoTecla = $('.inv-info-tecla');
  var catActual = 'todo';
  function tabsLista() { return invTabs ? $$('.inv-tab', invTabs) : []; }

  function elegirTab(id, enfocar) {
    if (!invTabs || !CAT[id]) return;
    catActual = id;
    var tab = null;
    tabsLista().forEach(function (t) {
      var si = t.getAttribute('data-cat') === id;
      t.setAttribute('aria-selected', si ? 'true' : 'false');
      t.tabIndex = si ? 0 : -1;
      if (si) tab = t;
    });
    if (tab) {
      invPanel.setAttribute('aria-labelledby', tab.id);
      /* Que la pestaña activa se vea en la barra (celular: se desplaza en horizontal) */
      var izq = tab.offsetLeft - invTabs.offsetLeft, der = izq + tab.offsetWidth;
      if (izq < invTabs.scrollLeft) invTabs.scrollLeft = izq - 12;
      else if (der > invTabs.scrollLeft + invTabs.clientWidth) invTabs.scrollLeft = der - invTabs.clientWidth + 12;
      if (enfocar) tab.focus({ preventScroll: true });
    }
    var n = 0;
    $$('.inv-item', invGrid).forEach(function (li) {
      var ver = id === 'todo' || li.getAttribute('data-cat') === id;
      li.hidden = !ver;
      li.classList.remove('entra');
      if (ver) {
        n++;
        $('.objeto-slot', li).textContent = (n < 10 ? '0' : '') + n;
        li.style.setProperty('--i', n - 1);
      }
    });
    if (!reducido) {
      void invGrid.offsetWidth; /* reinicia la animación de entrada */
      $$('.inv-item:not([hidden])', invGrid).forEach(function (li) { li.classList.add('entra'); });
    }
    if (invCat) invCat.textContent = CAT[id].nombre;
    if (invCuenta) invCuenta.textContent = n + (n === 1 ? ' objeto' : ' objetos');
    if (seleccion && seleccion.classList.contains('objeto')) seleccionar(null);
    infoObjeto(null);
  }
  function moverTab(delta, desdePad) {
    var lista = tabsLista();
    var i = lista.map(function (t) { return t.getAttribute('data-cat'); }).indexOf(catActual);
    var sig = lista[(i + delta + lista.length) % lista.length];
    if (!sig) return;
    var enfocar = !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#invTabs'));
    elegirTab(sig.getAttribute('data-cat'), enfocar);
    ponerHash('#cat-' + CAT[catActual].slug);
  }
  function infoObjeto(el) {
    if (!invInfoTitulo) return;
    var p = el && PIEZA[el.getAttribute('data-id')];
    if (!p) {
      invInfoTitulo.textContent = 'Elige un objeto';
      invInfoTexto.textContent = 'Pasa el cursor, usa las flechas o toca una tarjeta para ver de qué se trata.';
      if (invInfoTecla) invInfoTecla.classList.remove('lista');
      return;
    }
    invInfoTitulo.textContent = p.titulo + ' · ' + accionDe(p);
    invInfoTexto.textContent = p.desc;
    if (invInfoTecla) invInfoTecla.classList.add('lista');
  }
  if (invTabs) {
    invTabs.addEventListener('click', function (e) {
      var t = e.target.closest('.inv-tab');
      if (!t) return;
      elegirTab(t.getAttribute('data-cat'), true);
      ponerHash('#cat-' + CAT[catActual].slug);
    });
    invTabs.addEventListener('keydown', function (e) {
      var lista = tabsLista(), i = lista.indexOf(document.activeElement);
      if (i < 0) return;
      var j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % lista.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + lista.length) % lista.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = lista.length - 1;
      else if (e.key === 'ArrowDown') { e.preventDefault(); var pri = visibles(invGrid)[0]; if (pri) seleccionar(pri, true); return; }
      if (j === null) return;
      e.preventDefault();
      elegirTab(lista[j].getAttribute('data-cat'), true);
      ponerHash('#cat-' + CAT[catActual].slug);
    });
    /* Sombra en los bordes cuando hay más pestañas por ver (celular) */
    var bordesTabs = function () {
      var max = invTabs.scrollWidth - invTabs.clientWidth;
      invTabs.classList.toggle('mas-izq', invTabs.scrollLeft > 4);
      invTabs.classList.toggle('mas-der', max > 4 && invTabs.scrollLeft < max - 4);
    };
    invTabs.addEventListener('scroll', bordesTabs, { passive: true });
    addEventListener('resize', bordesTabs);
    if (window.ResizeObserver) new ResizeObserver(bordesTabs).observe(invTabs);
    $$('.inv-salto').forEach(function (b) {
      b.addEventListener('click', function () {
        var pad = $('.pad[data-pad="' + (b.getAttribute('data-salto') === '-1' ? 'C' : 'D') + '"]');
        if (pad) { pad.classList.add('pulsado'); setTimeout(function () { pad.classList.remove('pulsado'); }, 140); }
        moverTab(+b.getAttribute('data-salto'), false);
      });
    });
    invGrid.addEventListener('click', function (e) {
      var b = e.target.closest('.objeto');
      if (!b) return;
      var p = PIEZA[b.getAttribute('data-id')];
      if (!p) return;
      if (p.nivel) abrirPanel(p.id, b);
      else if (p.jugar) abrirJugador(p.jugar, p.etiqueta === 'Leimar' ? 'Leimar Tienda Naturista' : p.titulo, p.jugarSub || '', false, b);
      else abrirVisor(p.img, p.alt, null, b);
    });
    invGrid.addEventListener('mouseleave', function () {
      if (seleccion && seleccion.classList.contains('objeto') && document.activeElement !== seleccion) { seleccionar(null); infoObjeto(null); }
    });
  }

  /* Estado inicial según el enlace (#cat-videojuegos, #marcas…) */
  (function () {
    var h = location.hash;
    var m = modoDeHash(h) || 'marcas';
    var c = catDeHash(h);
    elegirTab(c || 'todo', false);
    ponerModo(m);
    if (m === 'categorias') {
      irCategorias(false);
      addEventListener('load', function () { if (modo === 'categorias' && scrollY < 50) irCategorias(false); });
    }
  })();

  /* =========================================================
     RESPALDO DE IMÁGENES · si una imagen no carga (por ejemplo,
     una copia sin la carpeta img/), se ve un recuadro con el
     estilo del portafolio y el nombre de la pieza.
     ========================================================= */
  var ISO_D = (function () { var p = $('#iso path'); return p ? p.getAttribute('d') : ''; })();
  function svgRespaldo(nombre, w, h) {
    w = w || 1200; h = h || 750;
    var m = Math.min(w, h), fs = Math.round(m * (w < h ? .075 : .068)), iso = Math.round(m * .2);
    var porLinea = Math.max(10, Math.floor((w * .8) / (fs * .56)));
    var palabras = String(nombre || 'Pieza del portafolio').split(/\s+/), lineas = [], l = '';
    palabras.forEach(function (p) {
      if ((l + ' ' + p).trim().length > porLinea && l) { lineas.push(l); l = p; } else l = (l + ' ' + p).trim();
    });
    if (l) lineas.push(l);
    lineas = lineas.slice(0, 4);
    var alto = iso + fs * 1.3 * lineas.length + fs * 1.6, y0 = (h - alto) / 2;
    var x = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var txt = lineas.map(function (t, i) {
      return '<text x="' + w / 2 + '" y="' + (y0 + iso + fs * 1.5 + i * fs * 1.3) + '" font-size="' + fs + '" font-weight="700" fill="#F4ECDD" text-anchor="middle">' + x(t) + '</text>';
    }).join('');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<defs><pattern id="r" width="' + Math.round(m / 9) + '" height="' + Math.round(m / 9) + '" patternUnits="userSpaceOnUse"><path d="M0 0H' + Math.round(m / 9) + 'V' + Math.round(m / 9) + '" fill="none" stroke="#F4ECDD" stroke-opacity=".06" stroke-width="2"/></pattern></defs>' +
      '<rect width="100%" height="100%" fill="#2A1F15"/><rect width="100%" height="100%" fill="url(#r)"/>' +
      '<path d="M' + w * .62 + ' 0H' + w + 'V' + h + 'H' + w * .8 + 'Z" fill="#C1613C" fill-opacity=".14"/>' +
      '<rect x="0" y="' + (h - m * .03) + '" width="' + w * .3 + '" height="' + m * .03 + '" fill="#C1613C"/>' +
      '<g transform="translate(' + (w - iso) / 2 + ' ' + y0 + ') scale(' + iso / 100 + ')"><path d="' + ISO_D + '" fill="#E3A486" fill-rule="evenodd"/></g>' +
      '<g font-family="Inter, Segoe UI, Roboto, Arial, sans-serif">' + txt +
      '<text x="' + w / 2 + '" y="' + (y0 + alto - fs * .1) + '" font-size="' + Math.round(fs * .62) + '" fill="#C8B89F" text-anchor="middle" letter-spacing="2">IMAGEN NO DISPONIBLE</text></g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function respaldo(img) {
    var src = img && img.getAttribute('src');
    if (!src || src.indexOf('data:') === 0) return;
    img.setAttribute('data-respaldo', src);
    var nombre = img.getAttribute('data-nombre') || img.getAttribute('alt') || 'Pieza del portafolio';
    img.classList.add('img-respaldo');
    img.removeAttribute('srcset');
    var w = +img.getAttribute('width'), h = +img.getAttribute('height');
    if (!w || !h) { w = 1200; h = 750; }
    img.src = svgRespaldo(nombre, w, h);
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') respaldo(t);
  }, true);
  document.addEventListener('load', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.classList.contains('img-respaldo') && (t.getAttribute('src') || '').indexOf('data:') !== 0) t.classList.remove('img-respaldo');
  }, true);
  $$('img').forEach(function (img) {
    if (img.complete && img.getAttribute('src') && img.naturalWidth === 0 && img.decode) {
      img.decode().catch(function () { respaldo(img); });
    }
  });
})();
