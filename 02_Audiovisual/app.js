/* Portafolio AUDIOVISUAL · Andrés Caicedo · andresc_productions
   Sin librerías. Todo funciona abriendo index.html con doble clic. */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FPS = 24;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function dos(n) { return (n < 10 ? '0' : '') + n; }
  function timecode(frames) {
    frames = Math.max(0, Math.floor(frames));
    var f = frames % FPS, s = Math.floor(frames / FPS);
    return dos(Math.floor(s / 3600)) + ':' + dos(Math.floor(s / 60) % 60) + ':' + dos(s % 60) + ':' + dos(f);
  }

  /* =========================================================
     0. LISTA ÚNICA DE PIEZAS
        Todo sale de aquí: la vista «Por marcas» (casos y «Más proyectos»)
        y la vista «Por categorías». Una pieza nueva = una línea nueva.
        zona: dónde va en la vista por marcas · cat: categoría · marca: etiqueta
        dur: duración en segundos (medida con ffprobe; vacía si no la sé)
     ========================================================= */
  var FA = 'img/proyectos.md/Audio%20Visual/Fotografia/';
  var PS = 'img/pitstop_greek/motion/';
  var MG = 'img/proyectos.md/Audio%20Visual/Motion%20Graphics/';
  var VI = 'img/proyectos.md/Audio%20Visual/Videos/';

  var MARCAS = {
    leimar:    { nombre: 'Leimar', color: '#7FB26F' },
    paguapayo: { nombre: "Pa' Guapa yo", color: '#DE8FA6' },
    pitstop:   { nombre: 'PitStop Greek', color: '#E8AE45' },
    ibague:    { nombre: 'Ibagué Oculta', nota: 'proyecto propio', color: '#6FA4D2' },
    andresc:   { nombre: 'andresc_productions', color: '#C1613C' },
    formacion: { nombre: 'Formación', nota: 'SENA', color: '#A99CD6' }
  };

  var CATEGORIAS = [
    { id: 'videos', nombre: 'Videos' },
    { id: 'reels', nombre: 'Reels para redes' },
    { id: 'motion', nombre: 'Motion graphics' },
    { id: 'fotografia', nombre: 'Fotografía' },
    { id: 'animacion', nombre: 'Animación' },
    { id: 'guion', nombre: 'Guion y storyboard' }
  ];

  function vid(zona, grupo, marca, cat, src, poster, titulo, desc, formato, dur) {
    return { zona: zona, grupo: grupo, marca: marca, cat: cat, tipo: 'video', src: src, poster: poster, titulo: titulo, desc: desc, formato: formato, dur: dur || 0 };
  }
  function foto(zona, grupo, marca, src, titulo, formato, extra) {
    var p = { zona: zona, grupo: grupo, marca: marca, cat: 'fotografia', tipo: 'foto', src: src, poster: src, titulo: titulo, formato: formato || 'p' };
    for (var k in extra) p[k] = extra[k];
    return p;
  }

  var PIEZAS = [
    // ---- Leimar Tienda Naturista
    vid('leimar', 'leimar', 'leimar', 'motion', 'media/clientes/leimar_motion_frascos.mp4', 'media/clientes/leimar_motion_frascos.jpg', 'Lo que trae cada frasco', 'Motion graphic horizontal que presenta los frascos de la tienda y lo que dicen sus etiquetas.', 'h', 55.5),
    vid('leimar', 'leimar', 'leimar', 'reels', 'media/clientes/leimar_reel_frascos.mp4', 'media/clientes/leimar_reel_frascos.jpg', 'Reel de frascos', 'Reel vertical de productos con el logo de Leimar al inicio y al final, música y efectos.', 'v', 35.5),
    vid('leimar', 'leimar', 'leimar', 'reels', 'media/clientes/leimar_reel_greenworld.mp4', 'media/clientes/leimar_reel_greenworld.jpg', 'Reel: nuevos productos', 'Reel vertical que presenta los productos nuevos de la tienda.', 'v', 46.87),
    // ---- Pa' Guapa yo
    vid('paguapayo', 'paguapayo', 'paguapayo', 'motion', 'media/clientes/paguapayo_motion.mp4', 'media/clientes/paguapayo_motion.jpg', 'Shampoo Natural', "Motion publicitario vertical del Shampoo Natural de Pa' Guapa yo.", 'v', 15.05),
    foto('paguapayo', 'paguapayo-fotos', 'paguapayo', 'media/clientes/paguapayo_foto_1_vertical.webp', "Shampoo Natural de Pa' Guapa yo, foto 1"),
    foto('paguapayo', 'paguapayo-fotos', 'paguapayo', 'media/clientes/paguapayo_foto_2_vertical.webp', "Shampoo Natural de Pa' Guapa yo, foto 2"),
    foto('paguapayo', 'paguapayo-fotos', 'paguapayo', 'media/clientes/paguapayo_foto_3_vertical.webp', "Shampoo Natural de Pa' Guapa yo, foto 3"),
    foto('paguapayo', 'paguapayo-fotos', 'paguapayo', 'media/clientes/paguapayo_foto_4_vertical.webp', "Shampoo Natural de Pa' Guapa yo, foto 4"),
    // ---- PitStop Greek
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_f1_haz_tu_parada.mp4', PS + 'posters/pitstop_motion_f1_haz_tu_parada.jpg', 'Haz tu parada', 'Motion de Fórmula 1 para redes.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_armado.mp4', PS + 'posters/pitstop_motion_armado.jpg', 'Así armamos tu vaso', 'Motion que explica paso a paso cómo se arma cada vaso.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_web_con_voz.mp4', PS + 'posters/pitstop_motion_web_con_voz.jpg', 'La web y el pedido', 'Motion con voz que muestra cómo pedir desde la web.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_productos.mp4', PS + 'posters/pitstop_motion_productos.jpg', 'Productos y sabores', 'Motion de los vasos y sus sabores GP.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_auto_f1.mp4', PS + 'posters/pitstop_motion_auto_f1.jpg', 'A fondo', 'Motion con un auto de Fórmula 1 que hace su parada en pits.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_motion_ingredientes.mp4', PS + 'posters/pitstop_motion_ingredientes.jpg', 'Una parada completa', 'Motion de los ingredientes del vaso.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_logo_parada_en_pits.mp4', PS + 'posters/pitstop_logo_parada_en_pits.jpg', 'Logo: parada en pits', 'Animación del logo de PitStop Greek.', 'v'),
    vid('pitstop', 'pitstop', 'pitstop', 'motion', PS + 'pitstop_logo_arranque.mp4', PS + 'posters/pitstop_logo_arranque.jpg', 'Logo: arranque', 'Animación del logo de PitStop Greek.', 'v'),
    // ---- Ibagué Oculta (proyecto propio)
    vid('ibague', 'ibague', 'ibague', 'reels', 'media/clientes/ibague_oculta_expediente01.mp4', 'media/clientes/ibague_oculta_expediente01.jpg', 'Exp. 01: Cerro Machín', 'Hay un volcán a 17 km de Ibagué.', 'v', 56),
    vid('ibague', 'ibague', 'ibague', 'reels', 'media/clientes/ibague_oculta_expediente02.mp4', 'media/clientes/ibague_oculta_expediente02.jpg', 'Exp. 02: El Panóptico', 'Una cárcel donde hoy los únicos encerrados son instrumentos.', 'v', 53.21),
    vid('ibague', 'ibague', 'ibague', 'reels', 'media/clientes/ibague_oculta_expediente03.mp4', 'media/clientes/ibague_oculta_expediente03.jpg', 'Exp. 03: Ibagué, sede del Gobierno', 'Ibagué fue la sede del gobierno del país, y casi nadie lo sabe.', 'v', 61.21),
    foto('ibague', 'ibague-portada', 'ibague', 'media/clientes/ibague_oculta_portada.webp', 'Portada de Ibagué Oculta: Expediente #1', 'v',
      { cat: 'reels', clase: 'toma--portada', pie: ['Portada de la cuenta', 'Imagen vertical 9:16'] }),
    // ---- Más proyectos: fotografía (formación)
    foto('fotografia', 'fotografia', 'formacion', FA + '2.2.jpg', 'Retrato con sombrero'),
    foto('fotografia', 'fotografia', 'formacion', FA + '4.2.jpg', 'Retrato en la calle'),
    foto('fotografia', 'fotografia', 'formacion', FA + '3.6.jpg', 'Retrato con luz lateral'),
    foto('fotografia', 'fotografia', 'formacion', FA + '1.1.jpg', 'En la puerta de la casa'),
    foto('fotografia', 'fotografia', 'formacion', FA + '5.4.jpg', 'Caminando'),
    foto('fotografia', 'fotografia', 'formacion', FA + 'Principal.jpg', 'Pavo real'),
    foto('fotografia', 'fotografia', 'formacion', FA + '1.2.jpg', 'Pájaro en la baranda'),
    foto('fotografia', 'fotografia', 'formacion', FA + '3.2.jpg', 'Gato'),
    foto('fotografia', 'fotografia', 'formacion', FA + '5.3.jpg', 'Flor roja'),
    foto('fotografia', 'fotografia', 'formacion', FA + '2.1.jpg', 'Toro en el campo'),
    foto('fotografia', 'fotografia', 'formacion', FA + '3.3.jpg', 'Gallo'),
    foto('fotografia', 'fotografia', 'formacion', FA + '3.8.jpg', 'Mirando la montaña'),
    foto('fotografia', 'fotografia', 'formacion', FA + '4.1.jpg', 'Esquina con bicicleta'),
    foto('fotografia', 'fotografia', 'formacion', FA + '5.1.jpg', 'Ciclista'),
    foto('fotografia', 'fotografia', 'formacion', FA + '5.2.jpg', 'Hoja de helecho'),
    foto('fotografia', 'fotografia', 'formacion', FA + '1.3.jpg', 'Pareja en el mirador'),
    foto('fotografia', 'fotografia', 'formacion', FA + '1.4.jpg', 'Retrato de moda'),
    foto('fotografia', 'fotografia', 'formacion', FA + 'pajaro2.jpeg', 'Pájaro, otra toma'),
    foto('fotografia', 'fotografia', 'formacion', FA + 'byn.jpeg', 'Retrato en blanco y negro'),
    // ---- Más proyectos: videos
    vid('videos', 'videos', 'formacion', 'videos', VI + 'Video1.mp4', VI + 'posters/Video1.jpg', 'Video 1', 'Video horizontal.', 'h'),
    vid('videos', 'videos', 'formacion', 'videos', VI + 'Video2.mp4', VI + 'posters/Video2.jpg', 'Video 2', 'Video horizontal.', 'h'),
    vid('videos', 'videos', 'formacion', 'videos', VI + 'bosque.mp4', VI + 'posters/bosque.jpg', 'Bosque', 'Video horizontal.', 'h'),
    // ---- Más proyectos: guion y storyboard
    { zona: 'guiones', id: 'guion-lluvia', marca: 'formacion', cat: 'guion', tipo: 'guion', titulo: 'La lluvia que solo cae sobre Ibagué',
      desc: 'Guion y storyboard de una noticia ficticia grabada en chroma: un reportero cubre la lluvia que lleva 72 horas cayendo solo sobre Ibagué. 1:25 de duración, 10 planos y 2 escenarios virtuales.',
      paginas: [1, 2, 3, 4, 5].map(function (n) { return 'media/guion/lluvia_ibague/pagina-' + n + '.jpg'; }), pdf: '' },
    { zona: 'guiones', id: 'guion-ads', marca: 'formacion', cat: 'guion', tipo: 'guion', titulo: 'Una espera sin fin',
      desc: 'Guion literario de un cortometraje dramático de unos 10 minutos, escrito con Santiago Méndez para ADS en el Tecnólogo en Producción Multimedia.',
      paginas: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return 'media/guion/paginas/pagina-' + n + '.jpg'; }), pdf: 'media/guion/guion_ads.pdf' },
    // ---- Más proyectos: animación
    vid('animacion', 'animacion', 'formacion', 'animacion', 'media/animacion/cocacola.mp4', 'media/animacion/posters/cocacola.jpg', 'Coca-Cola', 'Animación del logo de The Coca-Cola Company (ejercicio).', 'h', 4.58),
    vid('animacion', 'animacion', 'formacion', 'animacion', 'media/animacion/lava_y_fuego.mp4', 'media/animacion/posters/lavayfuego.jpg', 'Lava y fuego', 'Animación 2D de lava y fuego.', 'c', 22.22),
    // ---- Motion de mi marca (andresc_productions)
    vid('marca-h', 'marca', 'andresc', 'motion', 'img/marca_proyectos/el_corte.mp4', 'img/marca_proyectos/el_corte.jpg', 'Logo: el corte', 'Animación del logo de andresc_productions, «el corte».', 'h', 4.6),
    vid('marca-h', 'marca', 'andresc', 'motion', 'img/marca_proyectos/entrada.mp4', 'img/marca_proyectos/entrada.jpg', 'Entrada del portafolio', 'Animación de entrada del portafolio.', 'h', 6.31),
    vid('marca-v', 'marca', 'andresc', 'motion', MG + 'andresc_motion_v2.mp4', MG + 'posters/andresc_motion_v2.jpg', 'Motion de marca, versión 2', 'Motion graphic de marca andresc_productions, versión 2 (2026).', 'v'),
    vid('marca-v', 'marca', 'andresc', 'motion', MG + 'andresc_motion_v1.mp4', MG + 'posters/andresc_motion_v1.jpg', 'Motion de marca, versión 1', 'Motion graphic de marca andresc_productions, versión 1 (2026).', 'v'),
    vid('marca-v', 'marca', 'andresc', 'motion', 'img/marca_proyectos/premiere.mp4', 'img/marca_proyectos/premiere.jpg', 'Motion de marca en Premiere', 'Motion graphic de marca editado en Premiere Pro.', 'v', 26.01)
  ];
  PIEZAS.forEach(function (p, n) { p.n = n; });

  /* ---------- Plantillas ---------- */
  var FORMATOS = {
    h: { ar: '16 / 9', nombre: 'Horizontal 16:9', corto: '16:9' },
    v: { ar: '9 / 16', nombre: 'Vertical 9:16', corto: '9:16' },
    c: { ar: '4 / 3', nombre: 'Horizontal 4:3', corto: '4:3' },
    p: { ar: '2 / 3', nombre: 'Vertical 2:3', corto: '2:3' }
  };
  var PLAY = '<span class="toma-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function segundos(d) { return Math.round(d) + ' s'; }

  function htmlToma(p) {
    var f = FORMATOS[p.formato] || FORMATOS.h;
    if (p.tipo === 'foto') {
      return '<figure class="toma toma--' + p.formato + ' toma--foto' + (p.clase ? ' ' + p.clase : '') + '" style="--ar:' + f.ar + '">' +
        '<button type="button" class="toma-boton" data-tipo="foto" data-src="' + esc(p.src) + '" data-titulo="' + esc(p.titulo) + '" data-grupo="' + p.grupo + '" aria-label="Ver la foto «' + esc(p.titulo) + '» en grande">' +
        '<span class="toma-marco"><img class="toma-poster" src="' + esc(p.src) + '" alt="' + esc(p.titulo) + '" loading="lazy" decoding="async"><span class="toma-guias" aria-hidden="true"></span></span>' +
        '</button>' + (p.pie ? '<figcaption><b>' + esc(p.pie[0]) + '</b><small>' + esc(p.pie[1]) + '</small></figcaption>' : '') + '</figure>';
    }
    return '<figure class="toma toma--' + p.formato + '" style="--ar:' + f.ar + '">' +
      '<button type="button" class="toma-boton" data-tipo="video" data-src="' + esc(p.src) + '" data-poster="' + esc(p.poster) + '" data-titulo="' + esc(p.titulo) + '" data-desc="' + esc(p.desc) + '" data-formato="' + p.formato + '" data-grupo="' + p.grupo + '" aria-label="Ver «' + esc(p.titulo) + '» en la sala (' + f.nombre.toLowerCase() + ')">' +
      '<span class="toma-marco">' +
      '<img class="toma-poster" src="' + esc(p.poster) + '" alt="" loading="lazy" decoding="async">' +
      '<video class="toma-video" src="' + esc(p.src) + '" poster="' + esc(p.poster) + '" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' +
      '<span class="toma-guias" aria-hidden="true"></span><span class="toma-rec" aria-hidden="true">REC</span>' +
      (p.dur ? '<span class="toma-tc">' + timecode(p.dur * FPS) + '</span>' : '') + PLAY +
      '</span></button>' +
      '<figcaption><b>' + esc(p.titulo) + '</b><small>' + f.nombre + (p.dur ? ', ' + segundos(p.dur) : '') + '</small></figcaption></figure>';
  }

  function htmlCuadro(p, i) {
    return '<li class="contacto-cuadro"><button type="button" class="toma-boton" data-tipo="foto" data-src="' + esc(p.src) + '" data-titulo="' + esc(p.titulo) + '" data-grupo="' + p.grupo + '" aria-label="Ver la foto «' + esc(p.titulo) + '» en grande">' +
      '<img src="' + esc(p.src) + '" alt="' + esc(p.titulo) + '" loading="lazy" decoding="async"></button><span class="cuadro-num" aria-hidden="true">' + (i + 1) + 'A</span></li>';
  }

  function htmlLibreto(p) {
    var t = esc(p.titulo), total = p.paginas.length;
    return '<article class="libreto" id="' + p.id + '" data-pieza="' + p.n + '">' +
      '<div class="guion-hojas"><button type="button" class="guion-hoja" aria-label="Ver «' + t + '» en grande, página 1">' +
      '<img src="' + esc(p.paginas[0]) + '" alt="«' + t + '», página 1 de ' + total + '" loading="lazy" decoding="async"></button>' +
      '<span class="guion-pila" aria-hidden="true"></span></div>' +
      '<div class="guion-texto"><h4>' + t + '</h4><p>' + esc(p.desc) + '</p>' +
      '<div class="guion-controles" role="group" aria-label="Pasar páginas de «' + t + '»">' +
      '<button type="button" class="guion-btn" data-dir="-1" aria-label="Página anterior">&#8249;</button>' +
      '<span class="guion-num" aria-live="polite">Página <b>1</b> de ' + total + '</span>' +
      '<button type="button" class="guion-btn" data-dir="1" aria-label="Página siguiente">&#8250;</button></div>' +
      '<div class="guion-acciones"><button type="button" class="boton boton--linea guion-grande">Leer en grande</button>' +
      (p.pdf ? '<a class="boton boton--linea" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">Abrir el PDF</a>' : '') +
      '</div></div></article>';
  }

  // Llenar la vista «Por marcas» desde la lista
  $$('[data-piezas]').forEach(function (cont) {
    var zona = cont.getAttribute('data-piezas');
    var lista = PIEZAS.filter(function (p) { return p.zona === zona; });
    cont.innerHTML = lista.map(function (p, i) {
      if (zona === 'fotografia') return htmlCuadro(p, i);
      if (p.tipo === 'guion') return htmlLibreto(p);
      return htmlToma(p);
    }).join('');
  });

  /* ---------------------------------------------------------
     Respaldo elegante si una imagen no carga: un cuadro de la sala
     de edición con «el corte» y el nombre de la pieza.
     --------------------------------------------------------- */
  function nombreDe(img) {
    var b = img.closest('[data-titulo]');
    if (b) return b.getAttribute('data-titulo');
    var c = img.closest('.cat-clip');
    if (c) return c.getAttribute('data-nombre');
    return img.getAttribute('alt') || img.getAttribute('data-nombre') || 'Imagen';
  }
  function respaldo(img) {
    if (img.getAttribute('data-respaldo') || !img.parentNode) return;
    img.setAttribute('data-respaldo', '1');
    img.classList.add('img-falla');
    if (img.hasAttribute('data-sin-respaldo')) return;
    var r = document.createElement('span');
    r.className = 'respaldo';
    r.setAttribute('role', 'img');
    var nombre = nombreDe(img);
    r.setAttribute('aria-label', nombre + ' (imagen no disponible)');
    var w = img.getAttribute('width'), h = img.getAttribute('height');
    if (w && h && !img.closest('.toma-marco, .contacto-cuadro, .guion-hoja, .cat-mini, .sala-pantalla, .tira-cuadro')) {
      r.style.width = w + 'px'; r.style.maxWidth = '100%'; r.style.aspectRatio = w + ' / ' + h;
      if (w < 90) r.classList.add('respaldo--mini');
    }
    r.innerHTML = '<svg class="respaldo-iso" aria-hidden="true"><use href="#iso"/></svg><span class="respaldo-nombre">' + esc(nombre) + '</span><span class="respaldo-nota" aria-hidden="true">Sin señal</span>';
    img.parentNode.insertBefore(r, img.nextSibling);
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') respaldo(t);
  }, true);
  function revisarImagenes(ctx) {
    $$('img', ctx).forEach(function (img) {
      if (img.complete && img.getAttribute('src') && img.naturalWidth === 0) respaldo(img);
    });
  }
  revisarImagenes(document);

  /* ---------------------------------------------------------
     1. Franjas de letterbox, intro y showreel de la portada
     --------------------------------------------------------- */
  var showreel = $('#showreel');
  var portada = $('#portada');
  var salaAbierta = false;
  var portadaVisible = true;

  function reproducirShowreel() {
    if (!showreel || reducir || salaAbierta || !portadaVisible) return;
    var pr = showreel.play();
    if (pr && pr.catch) pr.catch(function () {});
  }

  function abrirFranjas() {
    raiz.classList.add('abierto');
    var claq = $('.portada .claqueta');
    if (claq) setTimeout(function () { claq.classList.add('en-cuadro'); }, reducir ? 0 : 500);
    reproducirShowreel();
  }

  if (reducir) {
    abrirFranjas();
  } else {
    var introTc = $('.intro-tc');
    var t0 = performance.now();
    (function contar(t) {
      var ms = t - t0;
      if (introTc) introTc.textContent = timecode(ms / 1000 * FPS);
      if (ms < 750) requestAnimationFrame(contar);
      else abrirFranjas();
    })(t0);
    setTimeout(function () { if (!raiz.classList.contains('abierto')) abrirFranjas(); }, 1600);
  }

  /* Contador REC del monitor: tiempo real desde que abriste la página */
  var recTc = $('#recTc');
  var inicio = performance.now();
  var ultimoRec = -1;
  function tickRec(t) {
    var frames = Math.floor((t - inicio) / 1000 * FPS);
    if (frames !== ultimoRec && recTc) { recTc.textContent = timecode(frames); ultimoRec = frames; }
    requestAnimationFrame(tickRec);
  }
  requestAnimationFrame(tickRec);

  /* ---------------------------------------------------------
     2. Línea de tiempo (navegación) y cabezal con el scroll
     --------------------------------------------------------- */
  var monitor = $('.monitor');
  var linea = $('#linea');
  var pistas = $('#lineaPistas');
  var pistaV1 = $('#pistaV1'), pistaV2 = $('#pistaV2'), pistaA1 = $('#pistaA1');
  var cabezal = $('#cabezal');
  var lineaTc = $('#lineaTc');
  var DURACION = 323.3 * FPS; // la secuencia dura lo mismo que los videos de marcas juntos
  var secciones = $$('[data-clip]');
  var subsecciones = $$('[data-subclip]');
  var clipsV1 = [], clipsV2 = [];
  var medidas = { doc: 1, vh: 1, ancho: 1 };

  function onda(semilla) {
    // forma de onda decorativa para la pista de audio
    var d = 'M0 10', x, h, s = semilla * 9301 + 49297;
    for (x = 0; x <= 200; x += 2) {
      s = (s * 9301 + 49297) % 233280;
      h = 1.5 + (s / 233280) * 8 * (0.55 + 0.45 * Math.sin(x / 9 + semilla));
      d += ' M' + x + ' ' + (10 - h).toFixed(1) + ' V' + (10 + h).toFixed(1) + ' h1.1 V' + (10 - h).toFixed(1) + 'z';
    }
    return '<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  function crearClips() {
    secciones.forEach(function (sec, i) {
      var a = document.createElement('a');
      a.className = 'clip clip--v1';
      a.href = '#' + sec.id;
      a.innerHTML = '<span>' + sec.getAttribute('data-clip') + '</span>';
      a.setAttribute('aria-label', 'Ir a ' + sec.getAttribute('data-clip'));
      pistaV1.appendChild(a);
      var au = document.createElement('div');
      au.className = 'clip clip--a1';
      au.innerHTML = onda(i + 1);
      pistaA1.appendChild(au);
      clipsV1.push({ el: sec, clip: a, audio: au });
    });
    subsecciones.forEach(function (sec) {
      var a = document.createElement('a');
      a.className = 'clip clip--v2';
      a.href = '#' + sec.id;
      a.innerHTML = '<span>' + sec.getAttribute('data-subclip') + '</span>';
      a.setAttribute('aria-label', 'Ir a ' + sec.getAttribute('data-subclip'));
      pistaV2.appendChild(a);
      clipsV2.push({ el: sec, clip: a });
    });
  }

  function arriba(el) { return el.getBoundingClientRect().top + window.pageYOffset; }

  function medir() {
    medidas.doc = Math.max(document.documentElement.scrollHeight, 1);
    medidas.vh = window.innerHeight;
    medidas.ancho = pistas.clientWidth;
    function colocar(item) {
      var oculto = item.el.offsetParent === null && item.el.tagName !== 'FOOTER' || item.el.offsetHeight === 0;
      [item.clip, item.audio].forEach(function (c) { if (c) c.hidden = oculto; });
      if (oculto) { item.top = -1; item.alto = 0; return; }
      var t = arriba(item.el), h = item.el.offsetHeight;
      var izq = t / medidas.doc * 100, an = h / medidas.doc * 100;
      [item.clip, item.audio].forEach(function (c) {
        if (!c) return;
        c.style.left = izq + '%';
        c.style.width = 'calc(' + an + '% - 2px)';
        c.classList.toggle('corto', an / 100 * medidas.ancho < 58);
      });
      item.top = t; item.alto = h;
    }
    clipsV1.forEach(colocar);
    clipsV2.forEach(colocar);
    actualizar();
  }

  function marcarActivo(lista, centro) {
    lista.forEach(function (it) {
      it.clip.classList.toggle('activo', centro >= it.top && centro < it.top + it.alto);
    });
  }

  var pedido = false;
  function actualizar() {
    pedido = false;
    var y = window.pageYOffset;
    var rango = Math.max(medidas.doc - medidas.vh, 1);
    var p = Math.min(Math.max(y / rango, 0), 1);
    var x = (y + medidas.vh * p) / medidas.doc;
    cabezal.style.transform = 'translateX(' + (x * medidas.ancho).toFixed(1) + 'px)';
    lineaTc.textContent = timecode(x * DURACION);
    var centro = y + medidas.vh * 0.45;
    marcarActivo(clipsV1, centro);
    marcarActivo(clipsV2, centro);

    // franjas: desaparecen al salir de la portada y vuelven al regresar
    var altoPortada = portada ? portada.offsetHeight : 600;
    if (raiz.classList.contains('abierto')) raiz.classList.toggle('sin-franjas', y > altoPortada * 0.18);
    monitor.classList.toggle('monitor--solido', y > altoPortada * 0.18);
  }
  function alScroll() { if (!pedido) { pedido = true; requestAnimationFrame(actualizar); } }

  crearClips();
  medir();
  window.addEventListener('scroll', alScroll, { passive: true });
  var esperaResize;
  window.addEventListener('resize', function () { clearTimeout(esperaResize); esperaResize = setTimeout(medir, 120); });
  window.addEventListener('load', medir);
  if ('ResizeObserver' in window) {
    var esperaRO;
    new ResizeObserver(function () { clearTimeout(esperaRO); esperaRO = setTimeout(medir, 150); }).observe(document.body);
  }

  // Arrastrar sobre la línea de tiempo = mover el cabezal (scrub)
  var arrastre = null;
  function fraccion(clientX) {
    var r = pistas.getBoundingClientRect();
    return Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
  }
  function irA(f, suave) {
    window.scrollTo({ top: f * Math.max(medidas.doc - medidas.vh, 0), behavior: suave && !reducir ? 'smooth' : 'auto' });
  }
  pistas.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    arrastre = { x: e.clientX, movido: false, id: e.pointerId };
  });
  pistas.addEventListener('pointermove', function (e) {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    if (!arrastre.movido && Math.abs(e.clientX - arrastre.x) > 4) {
      arrastre.movido = true;
      linea.classList.add('arrastrando');
      try { pistas.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (arrastre.movido) irA(fraccion(e.clientX), false);
  });
  function soltar(e) {
    if (!arrastre) return;
    var fue = arrastre.movido;
    arrastre = null;
    linea.classList.remove('arrastrando');
    if (fue) {
      var bloquear = function (ev) { ev.preventDefault(); ev.stopPropagation(); };
      pistas.addEventListener('click', bloquear, true);
      setTimeout(function () { pistas.removeEventListener('click', bloquear, true); }, 60);
    } else if (e && e.type === 'pointerup' && !e.target.closest('.clip')) {
      irA(fraccion(e.clientX), true);
    }
  }
  pistas.addEventListener('pointerup', soltar);
  pistas.addEventListener('pointercancel', function () { arrastre = null; linea.classList.remove('arrastrando'); });

  /* ---------------------------------------------------------
     3. Claquetas que se cierran, cortes y créditos al entrar
     --------------------------------------------------------- */
  var enCuadro = $$('.titulo-escena .claqueta, .corte, .creditos');
  if ('IntersectionObserver' in window && !reducir) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('en-cuadro'); io.unobserve(en.target); }
      });
    }, { threshold: 0.35 });
    enCuadro.forEach(function (el) { io.observe(el); });
  } else {
    enCuadro.forEach(function (el) { el.classList.add('en-cuadro'); });
  }

  // El showreel se pausa cuando la portada sale de pantalla
  if ('IntersectionObserver' in window && portada && showreel) {
    new IntersectionObserver(function (en) {
      portadaVisible = en[0].isIntersecting;
      if (portadaVisible) { if (raiz.classList.contains('abierto')) reproducirShowreel(); }
      else showreel.pause();
    }, { threshold: 0.05 }).observe(portada);
  }

  /* ---------------------------------------------------------
     4. Tomas: el video se reproduce en silencio al pasar el mouse
        (en celular: primer toque = vista previa, segundo = sala)
     --------------------------------------------------------- */
  var tomas = $$('.toma-boton[data-tipo="video"]');
  var ultimoPuntero = 'mouse';

  function vistaPrevia(btn) {
    var v = $('.toma-video', btn);
    if (!v || btn.getAttribute('data-fallo')) return;
    v.muted = true;
    var pr = v.play();
    if (pr && pr.then) pr.then(function () { btn.classList.add('reproduciendo'); }).catch(function () {});
  }
  function detener(btn) {
    var v = $('.toma-video', btn);
    if (v && !v.paused) v.pause();
    btn.classList.remove('reproduciendo');
    var aviso = $('.toma-aviso', btn);
    if (aviso) aviso.remove();
  }
  function detenerTodas(excepto) { tomas.forEach(function (b) { if (b !== excepto) detener(b); }); }

  tomas.forEach(function (btn) {
    var v = $('.toma-video', btn);
    if (v) {
      v.addEventListener('playing', function () { btn.classList.add('reproduciendo'); });
      v.addEventListener('error', function () { btn.setAttribute('data-fallo', '1'); btn.classList.remove('reproduciendo'); });
    }
    btn.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') vistaPrevia(btn); });
    btn.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') detener(btn); });
  });

  document.addEventListener('pointerdown', function (e) { ultimoPuntero = e.pointerType || 'mouse'; }, true);

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.toma-boton');
    if (!btn) return;
    var tipo = btn.getAttribute('data-tipo');
    if (tipo === 'video' && e.detail !== 0 && ultimoPuntero !== 'mouse' &&
        !btn.classList.contains('reproduciendo') && !btn.getAttribute('data-fallo')) {
      // primer toque en celular: vista previa en silencio
      detenerTodas(btn);
      vistaPrevia(btn);
      if (!$('.toma-aviso', btn)) {
        var aviso = document.createElement('span');
        aviso.className = 'toma-aviso';
        aviso.textContent = 'Toca otra vez para verlo en grande';
        $('.toma-marco', btn).appendChild(aviso);
      }
      return;
    }
    abrirDesdeBoton(btn);
  });

  // En celular, las vistas previas se detienen al salir de pantalla
  if ('IntersectionObserver' in window) {
    var ioTomas = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (!x.isIntersecting) detener(x.target); });
    });
    tomas.forEach(function (b) { ioTomas.observe(b); });
  }

  /* ---------------------------------------------------------
     5. La sala: visor grande para video, fotos y guiones
     --------------------------------------------------------- */
  var sala = $('#sala');
  var salaTitulo = $('#salaTitulo'), salaInfo = $('#salaInfo'), salaDesc = $('#salaDesc');
  var salaPantalla = $('#salaPantalla'), salaTira = $('#salaTira'), salaAcciones = $('#salaAcciones');
  var salaAnt = $('#salaAnt'), salaSig = $('#salaSig'), salaCerrar = $('#salaCerrar');
  var estado = null, focoPrevio = null;
  var NOMBRE_FORMATO = { v: 'Vertical 9:16', h: 'Horizontal 16:9', c: 'Horizontal 4:3' };

  function datosDe(btn) {
    return {
      tipo: btn.getAttribute('data-tipo'),
      src: btn.getAttribute('data-src'),
      poster: btn.getAttribute('data-poster') || '',
      titulo: btn.getAttribute('data-titulo') || '',
      desc: btn.getAttribute('data-desc') || '',
      formato: btn.getAttribute('data-formato') || 'h'
    };
  }

  function abrirDesdeBoton(btn) {
    var grupo = btn.getAttribute('data-grupo');
    var botones = grupo ? $$('.toma-boton[data-grupo="' + grupo + '"]') : [btn];
    var modo = btn.getAttribute('data-tipo') === 'video' ? 'video' : 'fotos';
    abrirSala({ modo: modo, items: botones.map(datosDe), i: Math.max(botones.indexOf(btn), 0) });
  }

  function abrirSala(nuevo) {
    estado = nuevo;
    estado.acciones = estado.acciones || [];
    focoPrevio = document.activeElement;
    detenerTodas();
    if (showreel) showreel.pause();
    salaAbierta = true;
    sala.hidden = false;
    document.body.classList.add('sala-abierta');
    construirTira();
    pintar(true);
    salaCerrar.focus();
  }

  function cerrarSala() {
    if (!estado) return;
    var v = $('video', salaPantalla);
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    salaPantalla.innerHTML = '';
    sala.hidden = true;
    document.body.classList.remove('sala-abierta');
    salaAbierta = false;
    estado = null;
    if (focoPrevio && focoPrevio.focus) focoPrevio.focus();
    reproducirShowreel();
  }

  function construirTira() {
    salaTira.innerHTML = '';
    var conTira = estado.modo !== 'video' && estado.items.length > 1;
    salaTira.hidden = !conTira;
    sala.classList.toggle('con-tira', conTira);
    if (!conTira) return;
    salaTira.setAttribute('role', 'group');
    salaTira.setAttribute('aria-label', estado.modo === 'doc' ? 'Páginas' : 'Tira de negativo');
    estado.items.forEach(function (it, n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tira-cuadro';
      b.setAttribute('aria-label', (estado.modo === 'doc' ? 'Página ' : 'Foto ') + (n + 1) + ': ' + it.titulo);
      b.innerHTML = '<img src="' + it.src + '" alt="" loading="lazy" decoding="async"><small>' + (n + 1) + (estado.modo === 'doc' ? '' : 'A') + '</small>';
      b.addEventListener('click', function () { estado.i = n; pintar(false); });
      salaTira.appendChild(b);
    });
  }

  function pintar(animar) {
    var it = estado.items[estado.i], total = estado.items.length;
    var v = $('video', salaPantalla);
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    salaPantalla.innerHTML = '';
    salaTitulo.textContent = it.titulo;
    salaDesc.textContent = it.desc || '';
    var posicion = total > 1 ? '  ·  ' + (estado.i + 1) + ' de ' + total : '';

    if (estado.modo === 'video') {
      var vid = document.createElement('video');
      vid.className = 'f-' + it.formato;
      vid.controls = true;
      vid.playsInline = true;
      vid.setAttribute('playsinline', '');
      vid.preload = 'auto';
      if (it.poster) vid.poster = it.poster;
      vid.src = it.src;
      vid.setAttribute('aria-label', it.titulo);
      salaInfo.textContent = (NOMBRE_FORMATO[it.formato] || '') + posicion;
      vid.addEventListener('loadedmetadata', function () {
        if (isFinite(vid.duration)) salaInfo.textContent = (NOMBRE_FORMATO[it.formato] || '') + '  ·  ' + timecode(vid.duration * FPS) + posicion;
      });
      vid.addEventListener('error', function () {
        var p = document.createElement('p');
        p.className = 'sala-error';
        p.textContent = 'No se pudo cargar este video. Escríbeme y te lo envío.';
        if (vid.parentNode) vid.parentNode.replaceChild(p, vid);
      });
      salaPantalla.appendChild(vid);
      var pr = vid.play();
      if (pr && pr.catch) pr.catch(function () {});
    } else {
      var img = document.createElement('img');
      img.className = 'f-img' + (estado.modo === 'doc' ? ' f-doc' : '');
      img.src = it.src;
      img.alt = it.titulo;
      img.decoding = 'async';
      salaPantalla.appendChild(img);
      salaInfo.textContent = total > 1
        ? (estado.modo === 'doc' ? 'Página ' + (estado.i + 1) + ' de ' + total : 'Cuadro ' + (estado.i + 1) + 'A de ' + total)
        : '';
      // precargar la siguiente
      if (total > 1) { var pre = new Image(); pre.src = estado.items[(estado.i + 1) % total].src; }
      $$('.tira-cuadro', salaTira).forEach(function (b, n) {
        b.setAttribute('aria-current', n === estado.i ? 'true' : 'false');
        if (n === estado.i && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducir ? 'auto' : 'smooth' });
      });
    }

    salaAnt.hidden = salaSig.hidden = total < 2;
    salaAcciones.innerHTML = '';
    estado.acciones.forEach(function (a) {
      var el = document.createElement('a');
      el.className = 'boton ' + (a.clase || 'boton--linea');
      el.href = a.href;
      el.textContent = a.texto;
      if (a.descargar) el.setAttribute('download', '');
      else { el.target = '_blank'; el.rel = 'noopener'; }
      salaAcciones.appendChild(el);
    });

    if (animar && !reducir) {
      salaPantalla.classList.remove('abriendo');
      void salaPantalla.offsetWidth;
      salaPantalla.classList.add('abriendo');
    }
  }

  function mover(d) {
    if (!estado || estado.items.length < 2) return;
    var n = estado.items.length;
    estado.i = (estado.i + d + n) % n;
    pintar(false);
  }

  salaAnt.addEventListener('click', function () { mover(-1); });
  salaSig.addEventListener('click', function () { mover(1); });
  salaCerrar.addEventListener('click', cerrarSala);

  document.addEventListener('keydown', function (e) {
    if (!estado) return;
    var enVideo = e.target && e.target.tagName === 'VIDEO';
    if (e.key === 'Escape') { e.preventDefault(); cerrarSala(); return; }
    if (!enVideo && e.key === 'ArrowRight') { e.preventDefault(); mover(1); return; }
    if (!enVideo && e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); return; }
    if (estado.modo !== 'video' && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault(); estado.i = e.key === 'Home' ? 0 : estado.items.length - 1; pintar(false); return;
    }
    if (e.key === 'Tab') {
      // mantener el foco dentro de la sala
      var focos = $$('button:not([hidden]), a[href], video[controls]', sala).filter(function (el) { return el.offsetParent !== null; });
      if (!focos.length) return;
      var primero = focos[0], ultimo = focos[focos.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });

  // clic en el fondo negro (fuera de la pantalla) también cierra
  $('.sala-escenario').addEventListener('click', function (e) {
    if (e.target === e.currentTarget || e.target === salaPantalla) cerrarSala();
  });

  /* ---------------------------------------------------------
     6. Guiones: páginas que se pasan
     --------------------------------------------------------- */
  $$('.libreto').forEach(function (g) {
    var pieza = PIEZAS[+g.getAttribute('data-pieza')];
    var paginas = pieza.paginas, titulo = pieza.titulo, pdf = pieza.pdf;
    var hoja = $('.guion-hoja', g), img = $('img', hoja), num = $('.guion-num b', g);
    var ant = $('.guion-btn[data-dir="-1"]', g), sig = $('.guion-btn[data-dir="1"]', g);
    var i = 0;

    function mostrar(n, dir) {
      if (n < 0 || n >= paginas.length || n === i) return;
      i = n;
      var cambiar = function () {
        img.src = paginas[i];
        img.alt = '«' + titulo + '», página ' + (i + 1) + ' de ' + paginas.length;
        hoja.setAttribute('aria-label', 'Ver «' + titulo + '» en grande, página ' + (i + 1));
      };
      if (reducir) cambiar();
      else {
        hoja.classList.remove('pasando', 'pasando-atras');
        void hoja.offsetWidth;
        hoja.classList.add(dir > 0 ? 'pasando' : 'pasando-atras');
        setTimeout(cambiar, 170);
      }
      num.textContent = i + 1;
      ant.disabled = i === 0;
      sig.disabled = i === paginas.length - 1;
      if (paginas[i + 1]) { var pre = new Image(); pre.src = paginas[i + 1]; }
    }
    ant.disabled = true;
    ant.addEventListener('click', function () { mostrar(i - 1, -1); });
    sig.addEventListener('click', function () { mostrar(i + 1, 1); });
    g.addEventListener('keydown', function (e) {
      if (estado) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(i + 1, 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(i - 1, -1); }
    });

    function leer() {
      abrirSala({
        modo: 'doc',
        i: i,
        items: paginas.map(function (src, n) { return { src: src, titulo: titulo + ' (página ' + (n + 1) + ')' }; }),
        acciones: pdf ? [{ texto: 'Abrir el PDF', href: pdf }] : []
      });
    }
    hoja.addEventListener('click', leer);
    $('.guion-grande', g).addEventListener('click', leer);
  });

  /* ---------------------------------------------------------
     7. Hoja de vida y showreel con sonido
     --------------------------------------------------------- */
  var verHoja = $('#verHoja');
  if (verHoja) verHoja.addEventListener('click', function () {
    abrirSala({
      modo: 'doc', i: 0,
      items: [{ src: 'marca/hoja_de_vida_vista.jpg', titulo: 'Hoja de vida de Andrés Caicedo' }],
      acciones: [
        { texto: 'Descargar PDF', href: 'marca/hoja_de_vida_andres_caicedo.pdf', descargar: true, clase: 'boton--rec' },
        { texto: 'Abrir PDF', href: 'marca/hoja_de_vida_andres_caicedo.pdf' }
      ]
    });
  });

  var verShowreel = $('#verShowreel');
  if (verShowreel) verShowreel.addEventListener('click', function () {
    var btn = $('.toma-boton[data-src="media/clientes/leimar_motion_frascos.mp4"]');
    if (btn) abrirDesdeBoton(btn);
  });

  /* ---------------------------------------------------------
     8. Vista «Por categorías»: bins del panel de proyecto
     --------------------------------------------------------- */
  var catBins = $('#catBins'), catRejilla = $('#catRejilla'), catPanel = $('#catPanel');
  var catCuenta = $('#catCuenta'), catRuta = $('#catRuta'), catLeyenda = $('#catLeyenda');
  var catActual = 'todo';
  var ICO_BIN = '<svg class="bin-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5a1 1 0 0 1 1-1h5.3l1.7 2h10a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1z"/></svg>';
  var ICO_TIPO = {
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h13v12H3zM16 10l5-3v10l-5-3z"/></svg>',
    foto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.6"/></svg>',
    guion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 15.5h7M9 9h3"/></svg>'
  };

  function enCat(id) { return PIEZAS.filter(function (p) { return id === 'todo' || p.cat === id; }); }
  function nombreCat(id) {
    if (id === 'todo') return 'Todo';
    for (var i = 0; i < CATEGORIAS.length; i++) if (CATEGORIAS[i].id === id) return CATEGORIAS[i].nombre;
    return '';
  }
  function etiquetaMarca(m) {
    var d = MARCAS[m];
    return '<span class="etiqueta" style="--etq:' + d.color + '"><i aria-hidden="true"></i>' + esc(d.nombre) + (d.nota ? ' <small>(' + d.nota + ')</small>' : '') + '</span>';
  }
  function placaClip(p) {
    if (p.tipo === 'guion') return p.paginas.length + ' pág.';
    if (p.tipo === 'foto') return p.cat === 'fotografia' ? 'Foto' : 'Imagen ' + (FORMATOS[p.formato] || FORMATOS.p).corto;
    return p.dur ? timecode(p.dur * FPS) : (FORMATOS[p.formato] || FORMATOS.h).corto;
  }

  // Bins (solo las categorías que tienen piezas reales)
  var binsUsados = [{ id: 'todo', nombre: 'Todo' }].concat(CATEGORIAS.filter(function (c) { return enCat(c.id).length; }));
  catBins.innerHTML = binsUsados.map(function (c) {
    return '<button type="button" role="tab" class="bin' + (c.id === 'todo' ? ' bin--raiz' : '') + '" id="bin-' + c.id + '" data-cat="' + c.id + '" aria-selected="false" aria-controls="catPanel" tabindex="-1">' +
      ICO_BIN + '<span class="bin-nombre">' + esc(c.nombre) + '</span><span class="bin-cuenta">' + enCat(c.id).length + '</span></button>';
  }).join('');
  var bins = $$('.bin', catBins);

  // Leyenda de etiquetas de color
  catLeyenda.innerHTML = Object.keys(MARCAS).map(function (k) {
    var n = PIEZAS.filter(function (p) { return p.marca === k; }).length;
    return n ? '<li>' + etiquetaMarca(k) + '</li>' : '';
  }).join('');

  // Todas las piezas, una sola vez; filtrar = mostrar u ocultar
  catRejilla.innerHTML = PIEZAS.map(function (p) {
    var f = FORMATOS[p.formato] || FORMATOS.h;
    var mini = p.tipo === 'guion' ? p.paginas[0] : p.poster;
    var accion = p.tipo === 'video' ? 'Ver video' : p.tipo === 'foto' ? 'Ver foto' : 'Leer guion';
    return '<li class="cat-item" data-cat="' + p.cat + '">' +
      '<button type="button" class="cat-clip cat-clip--' + p.tipo + '" data-pieza="' + p.n + '" data-nombre="' + esc(p.titulo) + '" aria-label="' + accion + ': ' + esc(p.titulo) + '. ' + esc(nombreCat(p.cat)) + ', ' + esc(MARCAS[p.marca].nombre) + '">' +
      '<span class="cat-mini cat-mini--' + (p.tipo === 'guion' ? 'doc' : p.formato) + '">' +
      '<img class="cat-fondo" src="' + esc(mini) + '" alt="" loading="lazy" decoding="async" data-sin-respaldo="1">' +
      '<img class="cat-img" src="' + esc(mini) + '" alt="" loading="lazy" decoding="async">' +
      (p.tipo === 'video' ? '<video class="cat-video" muted playsinline preload="none" aria-hidden="true" tabindex="-1"></video><span class="cat-cabezal" aria-hidden="true"></span>' : '') +
      '<span class="cat-tipo" aria-hidden="true">' + ICO_TIPO[p.tipo] + '</span>' +
      '<span class="cat-placa">' + placaClip(p) + '</span>' +
      '<span class="cat-label" style="--etq:' + MARCAS[p.marca].color + '" aria-hidden="true"></span>' +
      '</span>' +
      '<span class="cat-pie"><b class="cat-titulo">' + esc(p.titulo) + '</b>' +
      '<span class="cat-meta"><span class="cat-cat">' + esc(nombreCat(p.cat)) + '</span>' + etiquetaMarca(p.marca) + '</span></span>' +
      '</button></li>';
  }).join('');
  var catItems = $$('.cat-item', catRejilla);

  function elegirCat(id, conFoco) {
    if (!binsUsados.some(function (c) { return c.id === id; })) id = 'todo';
    catActual = id;
    bins.forEach(function (b) {
      var si = b.getAttribute('data-cat') === id;
      b.setAttribute('aria-selected', si ? 'true' : 'false');
      b.tabIndex = si ? 0 : -1;
      if (si) {
        catPanel.setAttribute('aria-labelledby', b.id);
        if (b.scrollIntoView && catBins.scrollWidth > catBins.clientWidth + 4) {
          catBins.scrollTo({ left: b.offsetLeft - 16, behavior: reducir ? 'auto' : 'smooth' });
        }
      }
      if (si && conFoco) b.focus();
    });
    var n = 0;
    catItems.forEach(function (li) {
      var ver = id === 'todo' || li.getAttribute('data-cat') === id;
      li.hidden = !ver;
      if (ver) { n++; li.style.setProperty('--i', Math.min(n, 12)); }
    });
    catRuta.textContent = nombreCat(id);
    catCuenta.textContent = n + (n === 1 ? ' elemento' : ' elementos');
    if (!reducir) {
      catRejilla.classList.remove('entrando');
      void catRejilla.offsetWidth;
      catRejilla.classList.add('entrando');
    }
  }

  catBins.addEventListener('click', function (e) {
    var b = e.target.closest('.bin');
    if (!b) return;
    elegirCat(b.getAttribute('data-cat'), false);
    ponerHash('#cat-' + catActual);
  });
  catBins.addEventListener('keydown', function (e) {
    var i = bins.indexOf(document.activeElement);
    if (i < 0) return;
    var nuevo = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nuevo = (i + 1) % bins.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nuevo = (i - 1 + bins.length) % bins.length;
    else if (e.key === 'Home') nuevo = 0;
    else if (e.key === 'End') nuevo = bins.length - 1;
    if (nuevo === null) return;
    e.preventDefault();
    elegirCat(bins[nuevo].getAttribute('data-cat'), true);
    ponerHash('#cat-' + catActual);
  });

  // Abrir en la sala: se recorre lo que está a la vista en el bin, del mismo tipo
  catRejilla.addEventListener('click', function (e) {
    var b = e.target.closest('.cat-clip');
    if (!b) return;
    var p = PIEZAS[+b.getAttribute('data-pieza')];
    if (p.tipo === 'guion') {
      abrirSala({
        modo: 'doc', i: 0,
        items: p.paginas.map(function (src, n) { return { src: src, titulo: p.titulo + ' (página ' + (n + 1) + ')' }; }),
        acciones: p.pdf ? [{ texto: 'Abrir el PDF', href: p.pdf }] : []
      });
      return;
    }
    var hermanos = enCat(catActual).filter(function (q) { return q.tipo === p.tipo; });
    abrirSala({
      modo: p.tipo === 'video' ? 'video' : 'fotos',
      i: Math.max(hermanos.indexOf(p), 0),
      items: hermanos.map(function (q) {
        return { tipo: q.tipo, src: q.src, poster: q.poster || '', titulo: q.titulo, desc: (q.desc || '') + ' · ' + MARCAS[q.marca].nombre, formato: q.formato };
      })
    });
  });

  // Recorrer el clip con el mouse, como en el panel de Premiere
  catRejilla.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse' || reducir) return;
    var b = e.target.closest('.cat-clip--video');
    if (!b || b.getAttribute('data-listo')) return;
    var v = $('.cat-video', b), p = PIEZAS[+b.getAttribute('data-pieza')];
    b.setAttribute('data-listo', '1');
    v.addEventListener('loadedmetadata', function () {
      b.classList.add('con-video');
      if (!p.dur && isFinite(v.duration)) { p.dur = v.duration; $('.cat-placa', b).textContent = timecode(v.duration * FPS); }
    });
    v.addEventListener('error', function () { b.classList.remove('con-video'); b.setAttribute('data-fallo', '1'); });
    v.preload = 'metadata';
    v.src = p.src;
  });
  catRejilla.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var b = e.target.closest('.cat-clip--video');
    if (!b || !b.classList.contains('con-video')) return;
    var mini = $('.cat-mini', b), v = $('.cat-video', b);
    var r = mini.getBoundingClientRect();
    var f = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    b.classList.add('recorriendo');
    $('.cat-cabezal', b).style.left = (f * 100) + '%';
    if (isFinite(v.duration) && v.readyState >= 1) {
      try { v.currentTime = f * v.duration * 0.98; } catch (err) {}
      $('.cat-placa', b).textContent = timecode(f * v.duration * FPS);
    }
  });
  catRejilla.addEventListener('pointerout', function (e) {
    var b = e.target.closest('.cat-clip--video');
    if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return;
    b.classList.remove('recorriendo');
    var p = PIEZAS[+b.getAttribute('data-pieza')];
    $('.cat-placa', b).textContent = placaClip(p);
  });

  /* ---------------------------------------------------------
     9. Cambiar de vista (Por marcas / Por categorías) y el hash
     --------------------------------------------------------- */
  var vistaActual = 'marcas';
  var botonesVista = $$('.vista-btn');

  function ponerHash(h) {
    if (location.hash === h) return;
    try { history.replaceState(null, '', h); } catch (err) {}
  }

  function mostrarVista(v) {
    if (v !== 'categorias') v = 'marcas';
    vistaActual = v;
    $$('[data-vista-de]').forEach(function (el) { el.hidden = el.getAttribute('data-vista-de') !== v; });
    botonesVista.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vista') === v ? 'true' : 'false'); });
    raiz.setAttribute('data-vista', v);
    medir();
  }

  function irAVistas() {
    var destino = $('#vistas');
    window.scrollTo({ top: Math.max(arriba(destino) - $('.monitor').offsetHeight, 0), behavior: reducir ? 'auto' : 'smooth' });
  }

  botonesVista.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-vista');
      mostrarVista(v);
      ponerHash(v === 'categorias' ? '#cat-' + catActual : '#marcas');
    });
  });

  function aplicarHash(desplazar) {
    var h = decodeURIComponent(location.hash || '');
    if (/^#cat-/.test(h)) {
      mostrarVista('categorias');
      elegirCat(h.slice(5), false);
      if (desplazar) setTimeout(irAVistas, 30);
      return;
    }
    if (h.length > 1) {
      var el = document.getElementById(h.slice(1));
      if (el) {
        var dueño = el.closest('[data-vista-de]');
        if (dueño && dueño.getAttribute('data-vista-de') !== vistaActual) {
          mostrarVista(dueño.getAttribute('data-vista-de'));
          if (desplazar) setTimeout(function () { el.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth' }); }, 30);
        }
      }
    }
  }

  // Enlaces internos a un bin (#cat-...) o a algo de la otra vista
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href');
    if (/^#cat-/.test(h)) {
      e.preventDefault();
      try { history.pushState(null, '', h); } catch (err) { location.hash = h; }
      aplicarHash(true);
      return;
    }
    var el = h.length > 1 && document.getElementById(h.slice(1));
    var dueño = el && el.closest('[data-vista-de]');
    if (dueño && dueño.getAttribute('data-vista-de') !== vistaActual) mostrarVista(dueño.getAttribute('data-vista-de'));
  });
  window.addEventListener('hashchange', function () { aplicarHash(true); });

  elegirCat('todo', false);
  mostrarVista('marcas');
  if (location.hash) aplicarHash(true);
})();
