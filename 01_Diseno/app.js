/* Portafolio de Diseño · Andrés Caicedo · andresc_productions */
(function () {
  'use strict';

  var doc = document.documentElement;
  var body = document.body;
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================
     LISTA ÚNICA DE PIEZAS
     Todo sale de aquí: las galerías de cada marca (vista «Por marcas»)
     y la cuadrícula de la vista «Por categorías». Una pieza nueva
     se agrega solo en esta lista y aparece en las dos vistas.
     g: galería donde va en la vista por marcas (data-grupo del HTML)
     libro: id del manual que se hojea (esas piezas llevan al manual)
     ========================================================== */
  var CATEGORIAS = [
    { id: 'identidad', slug: 'identidad-visual', nombre: 'Identidad visual' },
    { id: 'publicidad', slug: 'publicidad-y-redes', nombre: 'Publicidad y redes' },
    { id: 'producto', slug: 'fotografia-de-producto', nombre: 'Fotografía de producto' },
    { id: '3d', slug: 'modelado-3d-empaque', nombre: 'Modelado 3D / empaque' },
    { id: 'informativo', slug: 'informativo-y-manuales', nombre: 'Informativo y manuales' },
    { id: 'personajes', slug: 'personajes', nombre: 'Personajes' }
  ];
  var MARCAS = {
    pitstop: 'PitStop Greek',
    leimar: 'Leimar',
    guapa: 'Pa\' Guapa yo',
    andresc: 'Marca propia',
    proyecto: 'Proyecto propio',
    formacion: 'Formación'
  };
  var PIEZAS = [
    /* PitStop Greek */
    { libro: 'libro-pitstop', src: 'img/marca_proyectos/manual_pitstop_greek/pagina-01.jpg', alt: 'Portada del manual de marca de PitStop Greek', t: 'Manual de marca', d: '58 páginas', cat: 'identidad', m: 'pitstop', ajuste: 'contain', fondo: '#FFFFFF' },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-australia.jpg', alt: 'PitStop Greek: foto de producto GP Australia, sabor Green Flag', t: 'GP Australia', d: 'Green Flag', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-brasil.jpg', alt: 'PitStop Greek: foto de producto GP Brasil, sabor Red Rush', t: 'GP Brasil', d: 'Red Rush', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-japon.jpg', alt: 'PitStop Greek: foto de producto GP Japón, sabor Berry Boost', t: 'GP Japón', d: 'Berry Boost', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-las-vegas.jpg', alt: 'PitStop Greek: foto de producto GP Las Vegas, sabor Night Race', t: 'GP Las Vegas', d: 'Night Race', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-monaco.jpg', alt: 'PitStop Greek: foto de producto GP Mónaco, sabor Sweet Gold', t: 'GP Mónaco', d: 'Sweet Gold', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    { g: 'pitstop-gp', src: 'img/pitstop_greek/productos/gp-singapur.jpg', alt: 'PitStop Greek: foto de producto GP Singapur, sabor Purple Speed', t: 'GP Singapur', d: 'Purple Speed', cat: 'producto', m: 'pitstop', w: 1136, h: 1408 },
    /* Leimar */
    { g: 'leimar', c: 'g-ancha', src: 'media/clientes/leimar_logo_minimalista.webp', alt: 'Leimar: propuesta de logo minimalista con sus versiones y paleta', t: 'Propuesta de logo minimalista', cat: 'identidad', m: 'leimar', w: 1200, h: 800, ajuste: 'contain', fondo: '#F6F8F1' },
    { g: 'leimar', c: 'pieza-svg pieza-blanca', src: 'media/clientes/leimar_logo_horizontal.svg', alt: 'Logo horizontal de Leimar Tienda Naturista', t: 'Logo horizontal', cat: 'identidad', m: 'leimar', ajuste: 'contain', fondo: '#FFFFFF' },
    { g: 'leimar', c: 'pieza-svg pieza-verde', src: 'media/clientes/leimar_isotipo.svg', alt: 'Isotipo de Leimar: una L con una hoja', t: 'Isotipo', cat: 'identidad', m: 'leimar', ajuste: 'contain', fondo: '#F6F8F1' },
    { g: 'leimar', c: 'pieza-frasco', src: 'media/clientes/leimar_frasco_maca.webp', alt: 'Frasco de Maca recortado para el motion graphic de Leimar', t: 'Frasco de Maca', d: 'recorte', cat: 'producto', m: 'leimar', w: 900, h: 1200, fondo: '#000000' },
    { g: 'leimar', c: 'pieza-frasco', src: 'media/clientes/leimar_frasco_calostro.webp', alt: 'Frasco de Calostro Bovino recortado para el motion graphic de Leimar', t: 'Frasco de Calostro', d: 'recorte', cat: 'producto', m: 'leimar', w: 900, h: 1200, fondo: '#000000' },
    /* Pa' Guapa yo */
    { g: 'guapa', src: 'media/clientes/paguapayo_3d_frente.webp', alt: 'Render 3D del frasco de Shampoo Natural de Pa\' Guapa yo, vista de frente', t: 'Render 3D', d: 'frente', cat: '3d', m: 'guapa', w: 1080, h: 1620 },
    { g: 'guapa', src: 'media/clientes/paguapayo_3d_tres_cuartos.webp', alt: 'Render 3D del frasco de Pa\' Guapa yo en vista tres cuartos', t: 'Render 3D', d: 'tres cuartos', cat: '3d', m: 'guapa', w: 1080, h: 1620 },
    { g: 'guapa', src: 'media/clientes/paguapayo_3d_reverso.webp', alt: 'Render 3D del reverso del frasco de Pa\' Guapa yo', t: 'Render 3D', d: 'reverso', cat: '3d', m: 'guapa', w: 1080, h: 1620 },
    { g: 'guapa', c: 'pieza-blanca pieza-cuadrada', src: 'media/clientes/paguapayo_logo.webp', alt: 'Logo de Pa\' Guapa yo', t: 'Logo de la marca', cat: 'identidad', m: 'guapa', w: 900, h: 957, ajuste: 'contain', fondo: '#FFFFFF' },
    { g: 'guapa', c: 'pieza-cuadrada', src: 'media/publicidad/feed_ig_01.webp', alt: 'Post de Pa\' Guapa yo: Confianza que se siente y huele, con el Shampoo Natural y sus ingredientes', t: 'Post para redes', cat: 'publicidad', m: 'guapa', w: 1200, h: 1200, ajuste: 'contain', fondo: '#F6E1DA' },
    { g: 'guapa', c: 'g-ancha', src: 'media/clientes/paguapayo_producto.webp', alt: 'Fotografía de producto del Shampoo Natural de Pa\' Guapa yo', t: 'Fotografía de producto', cat: 'producto', m: 'guapa', w: 1400, h: 933, ajuste: 'contain', fondo: '#111111' },
    /* andresc_productions (marca propia) */
    { libro: 'libro-andresc', src: 'img/marca_proyectos/manual_de_marca/pagina-01.jpg', alt: 'Portada del manual de marca de andresc_productions', t: 'Manual de marca andresc_productions', d: '39 páginas', cat: 'identidad', m: 'andresc', ajuste: 'contain', fondo: '#2E2016' },
    { g: 'logos', c: 'pieza-svg', src: 'marca/logos/andresc_isotipo_crema.svg', alt: 'Isotipo de andresc_productions', t: 'Isotipo', cat: 'identidad', m: 'andresc', ajuste: 'contain', fondo: '#2E2016' },
    { g: 'logos', c: 'pieza-svg g-ancha', src: 'marca/logos/andresc_imagotipo_horizontal_crema.svg', alt: 'Imagotipo horizontal de andresc_productions', t: 'Imagotipo horizontal', cat: 'identidad', m: 'andresc', ajuste: 'contain', fondo: '#2E2016' },
    { g: 'logos', c: 'pieza-svg', src: 'marca/logos/andresc_sello_circular_crema.svg', alt: 'Sello circular de andresc_productions', t: 'Sello circular', cat: 'identidad', m: 'andresc', ajuste: 'contain', fondo: '#2E2016' },
    /* Más proyectos */
    { g: 'posts', src: 'img/marca_proyectos/post_00_toda_idea.jpg', alt: 'Post: Toda idea merece un buen corte', t: 'Toda idea merece un buen corte', cat: 'publicidad', m: 'andresc', w: 1080, h: 1350 },
    { g: 'posts', src: 'media/publicidad/feed_01_diseno.jpg', alt: 'Post 01, diseño: Cada línea tiene una razón', t: 'Cada línea tiene una razón', cat: 'publicidad', m: 'andresc', w: 1080, h: 1350 },
    { g: 'posts', src: 'media/publicidad/feed_02_audiovisual.jpg', alt: 'Post 02, audiovisual: Cada cuadro cuenta', t: 'Cada cuadro cuenta', cat: 'publicidad', m: 'andresc', w: 1080, h: 1350 },
    { g: 'posts', src: 'media/publicidad/feed_03_arte.jpg', alt: 'Post 03, arte: Lo hecho a mano no se repite', t: 'Lo hecho a mano no se repite', cat: 'publicidad', m: 'andresc', w: 1080, h: 1350 },
    { g: 'posts', src: 'media/publicidad/yoads.jpeg', alt: 'Póster de ADS Productions: Creamos ideas que cobran vida', t: 'Creamos ideas que cobran vida', cat: 'publicidad', m: 'proyecto', w: 1080, h: 1350 },
    { g: 'info', src: 'media/informativo/yosena.jpeg', alt: 'Pieza informativa: Exposición Fotográfica del SENA, Centro de Industria y la Construcción', t: 'Exposición fotográfica, SENA', cat: 'informativo', m: 'formacion', w: 698, h: 516, ajuste: 'contain' },
    { libro: 'libro-wordpress', src: 'img/marca_proyectos/manual_wordpress/pagina-01.jpg', alt: 'Portada del manual del sitio web en WordPress', t: 'Manual de WordPress', d: '92 páginas', cat: 'informativo', m: 'formacion', ajuste: 'contain', fondo: '#FFFFFF' },
    { g: 'personajes', src: 'media/personajes/personaje_color.webp', alt: 'Hoja de color del personaje mapache con paletas y variaciones de ropa', t: 'Hoja de color y variaciones', cat: 'personajes', m: 'formacion', w: 1400, h: 1749 },
    { g: 'personajes', c: 'g-ancha', src: 'media/personajes/personaje_turnaround.jpg', alt: 'Turnaround del personaje mapache: frente, perfil, tres cuartos y espalda', t: 'Turnaround', cat: 'personajes', m: 'formacion', w: 2715, h: 971, ajuste: 'contain', fondo: '#FFFFFF' }
  ];

  function el(tag, clase, txt) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (txt) n.textContent = txt;
    return n;
  }
  function nombrePieza(p) { return p.t + (p.d ? ' · ' + p.d : ''); }
  function imagen(p) {
    var img = el('img');
    img.alt = p.alt;
    if (p.w && p.h) { img.width = p.w; img.height = p.h; }
    img.loading = 'lazy';
    img.decoding = 'async';
    img.setAttribute('data-nombre', nombrePieza(p));
    img.src = p.src;
    return img;
  }

  /* ---------- Respaldo para imágenes que no cargan ----------
     Nunca se ve el ícono roto ni el texto alternativo desbordado:
     queda un marco de InDesign (con su X) y el nombre de la pieza. */
  function respaldo(img) {
    if (!img || img.getAttribute('data-respaldo')) return;
    img.setAttribute('data-respaldo', '1');
    var marco = img.closest('.pieza-marco');
    var pagina = img.closest('.pagina');
    if (marco) {
      marco.classList.add('falta');
      var nombre = img.getAttribute('data-nombre') || img.alt || 'Pieza';
      var r = el('span', 'falta-nombre');
      r.setAttribute('aria-hidden', 'true');
      r.appendChild(el('b', '', nombre));
      r.appendChild(el('span', '', 'Imagen no disponible en esta copia'));
      marco.appendChild(r);
    } else if (pagina) {
      pagina.classList.add('falta');
    } else {
      img.classList.add('img-falta');
    }
  }
  window.__respaldo = respaldo;

  /* ---------- Galerías de la vista por marcas ---------- */
  PIEZAS.forEach(function (p, i) {
    p.n = i + 1;
    if (!p.g) return;
    var cont = document.querySelector('[data-grupo="' + p.g + '"]');
    if (!cont) return;
    var fig = el('figure', 'pieza' + (p.c ? ' ' + p.c : ''));
    var btn = el('button', 'pieza-marco');
    btn.type = 'button';
    btn.setAttribute('data-ver', '');
    btn.setAttribute('aria-label', 'Ampliar: ' + p.alt);
    if (p.w && p.h) btn.style.setProperty('--ar', p.w + ' / ' + p.h);
    btn.appendChild(imagen(p));
    fig.appendChild(btn);
    var cap = el('figcaption');
    if (p.d) { cap.appendChild(el('b', '', p.t)); cap.appendChild(document.createTextNode(' ' + p.d)); }
    else cap.textContent = p.t;
    fig.appendChild(cap);
    var nota = cont.querySelector('.galeria-nota');
    cont.insertBefore(fig, nota || null);
  });

  /* ---------- Entrada: el plano del isotipo se traza una sola vez ---------- */
  doc.classList.add('js');
  requestAnimationFrame(function () { requestAnimationFrame(function () { doc.classList.add('listo'); }); });

  /* ---------- Menú en celular ---------- */
  var btnMenu = document.getElementById('btnMenu');
  var nav = document.getElementById('nav');
  if (btnMenu && nav) {
    btnMenu.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierto');
      btnMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- Retícula general de 12 columnas ---------- */
  var btnRet = document.getElementById('btnReticula');
  function alternarReticula() {
    var on = body.classList.toggle('con-reticula');
    if (btnRet) btnRet.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  if (btnRet) btnRet.addEventListener('click', alternarReticula);

  /* ---------- Reglas con números y marcas que siguen al puntero ---------- */
  var reglaH = document.querySelector('.regla-h');
  var reglaV = document.querySelector('.regla-v');
  function numerarReglas() {
    [[reglaH, window.innerWidth, 'left'], [reglaV, window.innerHeight, 'top']].forEach(function (r) {
      if (!r[0]) return;
      r[0].querySelectorAll('.regla-num').forEach(function (n) { n.remove(); });
      for (var x = 100; x < r[1]; x += 100) {
        var s = document.createElement('span');
        s.className = 'regla-num';
        s.textContent = x;
        s.style[r[2]] = x + 'px';
        r[0].appendChild(s);
      }
    });
  }
  numerarReglas();
  var tReglas;
  window.addEventListener('resize', function () { clearTimeout(tReglas); tReglas = setTimeout(numerarReglas, 150); });
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    doc.style.setProperty('--mx', e.clientX + 'px');
    doc.style.setProperty('--my', e.clientY + 'px');
    body.classList.add('puntero');
  }, { passive: true });
  document.addEventListener('pointerleave', function () { body.classList.remove('puntero'); });

  /* ---------- Cota sobre el nombre de cada marca ---------- */
  function medirNombres() {
    document.querySelectorAll('.caso-nombre').forEach(function (h) {
      var nodo = h.firstChild;
      var r = document.createRange();
      if (h.querySelector('.marca-palabra')) { r.selectNodeContents(h.querySelector('.marca-palabra')); }
      else if (nodo && nodo.nodeType === 3) { r.selectNodeContents(nodo); }
      else { r.selectNodeContents(h); }
      var ancho = Math.round(r.getBoundingClientRect().width);
      if (!ancho) return;
      h.style.setProperty('--ancho-nombre', ancho + 'px');
      h.setAttribute('data-ancho', ancho + ' px');
    });
  }
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(medirNombres); } else { medirNombres(); }
  window.addEventListener('resize', function () { clearTimeout(medirNombres.t); medirNombres.t = setTimeout(medirNombres, 150); });

  /* ==========================================================
     VISTA «POR CATEGORÍAS»
     ========================================================== */
  var rejilla = document.getElementById('catRejilla');
  var pestanas = document.getElementById('catPestanas');
  var panel = document.getElementById('catPanel');
  var cotaTxt = document.getElementById('catCotaTxt');
  var estado = document.getElementById('catEstado');
  var seccionCat = document.getElementById('categorias');
  var nombreCat = {};
  CATEGORIAS.forEach(function (c) { nombreCat[c.id] = c.nombre; });
  function dos(n) { return (n < 10 ? '0' : '') + n; }
  function piezas(n) { return n + (n === 1 ? ' pieza' : ' piezas'); }

  var cuenta = { todo: PIEZAS.length };
  PIEZAS.forEach(function (p) { cuenta[p.cat] = (cuenta[p.cat] || 0) + 1; });
  var listaCats = [{ id: 'todo', slug: 'todo', nombre: 'Todo' }].concat(CATEGORIAS.filter(function (c) { return cuenta[c.id]; }));

  var cuentaCats = document.querySelector('[data-cuenta-cats]');
  if (cuentaCats) cuentaCats.textContent = (listaCats.length - 1) + ' categorías · ' + PIEZAS.length + ' piezas';

  // Láminas: una por pieza, en el orden de la lista
  if (rejilla) {
    PIEZAS.forEach(function (p) {
      var li = el('li', 'lamina');
      li.setAttribute('data-cat', p.cat);
      var fig = el('figure', 'pieza pieza-lamina' + (p.ajuste === 'contain' ? ' lamina-contener' : ''));
      var marco;
      if (p.libro) {
        marco = el('a', 'pieza-marco');
        marco.href = '#' + p.libro;
        marco.setAttribute('aria-label', 'Hojear: ' + nombrePieza(p) + ' (' + MARCAS[p.m] + ')');
        var hojear = el('span', 'lamina-hojear', 'Hojear el manual');
        hojear.setAttribute('aria-hidden', 'true');
        marco.appendChild(hojear);
      } else {
        marco = el('button', 'pieza-marco');
        marco.type = 'button';
        marco.setAttribute('data-ver', '');
        marco.setAttribute('data-cap', nombrePieza(p) + ' · ' + MARCAS[p.m]);
        marco.setAttribute('aria-label', 'Ampliar: ' + p.alt);
      }
      if (p.fondo) marco.style.setProperty('--fondo-lamina', p.fondo);
      marco.insertBefore(imagen(p), marco.firstChild);
      fig.appendChild(marco);
      var cap = el('figcaption');
      cap.appendChild(el('span', 'lamina-num', 'D·' + dos(p.n)));
      cap.appendChild(el('b', 'lamina-titulo', nombrePieza(p)));
      var meta = el('span', 'lamina-meta');
      meta.appendChild(el('span', 'lamina-cat', nombreCat[p.cat]));
      meta.appendChild(el('span', 'etiqueta etiqueta-' + p.m, MARCAS[p.m]));
      cap.appendChild(meta);
      fig.appendChild(cap);
      li.appendChild(fig);
      rejilla.appendChild(li);
    });
  }

  // Pestañas (role="tablist")
  var tabs = [];
  if (pestanas) {
    listaCats.forEach(function (c, i) {
      var b = el('button', 'cat-tab');
      b.type = 'button';
      b.id = 'tab-' + c.slug;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', 'false');
      b.setAttribute('aria-controls', 'catPanel');
      b.setAttribute('tabindex', '-1');
      b.setAttribute('data-slug', c.slug);
      b.setAttribute('data-cat', c.id);
      var num = el('span', 'cat-tab-num', dos(i));
      num.setAttribute('aria-hidden', 'true');
      b.appendChild(num);
      b.appendChild(el('span', 'cat-tab-nombre', c.nombre));
      var n = el('span', 'cat-tab-cuenta', String(cuenta[c.id]));
      b.appendChild(n);
      var sr = el('span', 'sr', ', ' + piezas(cuenta[c.id]));
      b.appendChild(sr);
      b.addEventListener('click', function () { elegirCat(c.slug, false, true); });
      pestanas.appendChild(b);
      tabs.push(b);
    });
    pestanas.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var j = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      elegirCat(tabs[j].getAttribute('data-slug'), true, true);
    });
  }

  var slugActual = 'todo';
  function buscarSlug(slug) {
    for (var i = 0; i < listaCats.length; i++) if (listaCats[i].slug === slug) return listaCats[i];
    return listaCats[0];
  }
  function elegirCat(slug, foco, guardar) {
    var c = buscarSlug(slug);
    slugActual = c.slug;
    tabs.forEach(function (t) {
      var si = t.getAttribute('data-slug') === c.slug;
      t.setAttribute('aria-selected', si ? 'true' : 'false');
      t.setAttribute('tabindex', si ? '0' : '-1');
      if (si) {
        if (foco) t.focus({ preventScroll: true });
        // que la pestaña elegida se vea en el carrusel del celular (sin mover la página)
        var marco = pestanas.parentNode;
        var izq = t.offsetLeft - marco.clientWidth / 2 + t.offsetWidth / 2;
        if (marco.scrollWidth > marco.clientWidth) marco.scrollTo({ left: Math.max(0, izq), behavior: sinMovimiento ? 'auto' : 'smooth' });
      }
    });
    if (panel) panel.setAttribute('aria-labelledby', 'tab-' + c.slug);
    var k = 0;
    if (rejilla) {
      Array.prototype.forEach.call(rejilla.children, function (li) {
        var ver = c.id === 'todo' || li.getAttribute('data-cat') === c.id;
        li.hidden = !ver;
        li.classList.remove('entra');
        if (ver) { li.style.setProperty('--i', Math.min(k, 12)); k++; }
      });
      if (!sinMovimiento) {
        void rejilla.offsetWidth;
        Array.prototype.forEach.call(rejilla.children, function (li) { if (!li.hidden) li.classList.add('entra'); });
      }
    }
    if (cotaTxt) cotaTxt.textContent = piezas(k) + (c.id === 'todo' ? ' en total' : ' · ' + c.nombre);
    if (estado) estado.textContent = c.nombre + ': ' + piezas(k);
    if (guardar && history.replaceState) history.replaceState(null, '', '#cat-' + c.slug);
  }

  /* ---------- Cambio de vista: «Por marcas» / «Por categorías» ---------- */
  var botonesVista = Array.prototype.slice.call(document.querySelectorAll('[data-vista-btn]'));
  var vistaActual = null;
  function mostrarVista(v) {
    if (v === vistaActual) return;
    vistaActual = v;
    document.querySelectorAll('[data-vista]').forEach(function (n) { n.hidden = n.getAttribute('data-vista') !== v; });
    botonesVista.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vista-btn') === v ? 'true' : 'false'); });
    body.classList.toggle('vista-categorias', v === 'categorias');
    if (v === 'marcas') requestAnimationFrame(medirNombres);
  }
  function irA(nodo) {
    if (!nodo) return;
    requestAnimationFrame(function () { nodo.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' }); });
  }
  botonesVista.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-vista-btn');
      mostrarVista(v);
      if (v === 'categorias') elegirCat(slugActual, false, true);
      else if (history.replaceState) history.replaceState(null, '', '#marcas');
    });
  });

  function leerHash(desplazar) {
    var h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (err) { h = location.hash.slice(1); }
    if (h === 'categorias' || h.indexOf('cat-') === 0) {
      mostrarVista('categorias');
      elegirCat(h === 'categorias' ? slugActual : h.slice(4), false, false);
      if (desplazar) irA(seccionCat);
      return;
    }
    var t = h && document.getElementById(h);
    var cont = t && t.closest('[data-vista]');
    if (cont) { mostrarVista(cont.getAttribute('data-vista')); if (desplazar) irA(t); }
    else if (!t) mostrarVista('marcas');
  }

  // Enlaces internos que apuntan a algo de la otra vista (menú, «Hojear el manual»…)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    if (id === 'categorias' || id.indexOf('cat-') === 0) {
      e.preventDefault();
      mostrarVista('categorias');
      elegirCat(id === 'categorias' ? slugActual : id.slice(4), false, false);
      if (history.pushState) history.pushState(null, '', '#cat-' + slugActual);
      irA(seccionCat);
      return;
    }
    var t = document.getElementById(id);
    var cont = t && t.closest('[data-vista]');
    if (cont && cont.hidden) {
      e.preventDefault();
      mostrarVista(cont.getAttribute('data-vista'));
      if (history.pushState) history.pushState(null, '', '#' + id);
      irA(t);
    }
  });
  window.addEventListener('popstate', function () { leerHash(false); });
  window.addEventListener('hashchange', function () { leerHash(true); });
  elegirCat('todo', false, false);
  leerHash(true);

  /* ---------- Piezas: retícula y cotas con medidas reales ---------- */
  var PROPS = [[1, 1], [4, 5], [5, 4], [3, 4], [4, 3], [2, 3], [3, 2], [9, 16], [16, 9]];
  function proporcion(w, h) {
    var v = w / h;
    for (var i = 0; i < PROPS.length; i++) {
      var p = PROPS[i][0] / PROPS[i][1];
      if (Math.abs(v - p) / p < 0.012) return PROPS[i][0] + ':' + PROPS[i][1];
    }
    if (Math.abs(v - 11 / 8.5) / (11 / 8.5) < 0.01) return 'carta horizontal';
    return (v >= 1 ? v.toFixed(2).replace('.', ',') + ':1' : '1:' + (1 / v).toFixed(2).replace('.', ','));
  }
  function ponerCotas(fig) {
    var marco = fig.querySelector('.pieza-marco');
    var img = marco && marco.querySelector('img');
    if (!img) return;
    var guias = document.createElement('span'); guias.className = 'pieza-guias'; guias.setAttribute('aria-hidden', 'true');
    var ch = document.createElement('span'); ch.className = 'cota cota-h'; ch.setAttribute('aria-hidden', 'true'); ch.appendChild(document.createElement('b'));
    var cv = document.createElement('span'); cv.className = 'cota cota-v'; cv.setAttribute('aria-hidden', 'true'); cv.appendChild(document.createElement('b'));
    var cp = document.createElement('span'); cp.className = 'cota cota-prop'; cp.setAttribute('aria-hidden', 'true'); cp.appendChild(document.createElement('b'));
    marco.appendChild(guias); marco.appendChild(ch); marco.appendChild(cv); marco.appendChild(cp);
    function llenar() {
      var w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h) { ch.remove(); cv.remove(); cp.remove(); return; }
      var esSvg = /\.svg(\?|$)/i.test(img.getAttribute('src'));
      ch.firstChild.textContent = esSvg ? 'vector' : w + ' px';
      cv.firstChild.textContent = esSvg ? 'escalable' : h + ' px';
      cp.firstChild.textContent = proporcion(w, h);
    }
    if (img.complete && img.naturalWidth) llenar();
    else img.addEventListener('load', llenar, { once: true });
  }
  document.querySelectorAll('.pieza').forEach(ponerCotas);

  // Imágenes que ya fallaron antes de que cargara este archivo
  document.querySelectorAll('img.falla').forEach(respaldo);

  /* ---------- Visor (ampliar piezas y ver la hoja de vida) ---------- */
  var visor = document.getElementById('visor');
  var visorImg = visor && visor.querySelector('img');
  var visorCap = visor && visor.querySelector('figcaption');
  var origen = null;
  function abrirVisor(src, alt, cap) {
    if (!visor || typeof visor.showModal !== 'function') { window.open(src, '_blank', 'noopener'); return; }
    origen = document.activeElement;
    visorImg.src = src; visorImg.alt = alt || '';
    visorCap.textContent = cap || alt || '';
    visor.showModal();
  }
  if (visor) {
    visor.addEventListener('click', function (e) {
      if (e.target === visor || e.target.closest('[data-cerrar]') || e.target.tagName === 'FIGURE') visor.close();
    });
    visor.addEventListener('close', function () { visorImg.removeAttribute('src'); if (origen) origen.focus(); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ver]');
    if (b) {
      var img = b.querySelector('img');
      if (!img || b.classList.contains('falta')) return;
      var fig = b.closest('figure');
      var cap = b.getAttribute('data-cap') || (fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : img.alt);
      abrirVisor(img.currentSrc || img.src, img.alt, cap);
      return;
    }
    var h = e.target.closest('[data-ver-src]');
    if (h) abrirVisor(h.getAttribute('data-ver-src'), h.getAttribute('data-ver-alt'), h.getAttribute('data-ver-alt'));
  });

  /* ---------- Libros: manuales que se hojean ---------- */
  function expandir(txt) {
    var out = [];
    txt.split(',').forEach(function (parte) {
      var r = parte.trim().split('-');
      if (r.length === 2) { for (var i = +r[0]; i <= +r[1]; i++) out.push(i); }
      else if (r[0]) out.push(+r[0]);
    });
    return out;
  }
  function dosDigitos(n) { return (n < 10 ? '0' : '') + n; }

  var libros = [];
  var unaPagina = window.matchMedia('(max-width: 760px)');
  var libroActivo = null;

  function Libro(el) {
    this.el = el;
    this.base = el.getAttribute('data-base');
    this.nums = expandir(el.getAttribute('data-paginas'));
    this.total = +el.getAttribute('data-total') || 0;
    this.titulo = el.querySelector('.libro-escenario').getAttribute('aria-label').split('.')[0];
    this.esc = el.querySelector('.libro-escenario');
    this.hojas = el.querySelector('.libro-hojas');
    this.cont = el.querySelector('.libro-contador');
    this.btnAnt = el.querySelector('[data-libro="ant"]');
    this.btnSig = el.querySelector('[data-libro="sig"]');
    this.i = 0;
    this.ocupado = false;
    var self = this;
    this.btnAnt.addEventListener('click', function () { self.anterior(); });
    this.btnSig.addEventListener('click', function () { self.siguiente(); });
    this.esc.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); self.siguiente(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); self.anterior(); }
    });
    // Toque / arrastre
    var x0 = null, y0 = null;
    this.esc.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    this.esc.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? self.siguiente() : self.anterior(); }
      else if (Math.abs(dx) < 6 && Math.abs(dy) < 6 && e.pointerType === 'mouse') {
        // clic en la mitad derecha avanza, en la izquierda retrocede
        var r = self.esc.getBoundingClientRect();
        (e.clientX - r.left > r.width / 2) ? self.siguiente() : self.anterior();
      }
    });
    this.esc.addEventListener('pointercancel', function () { x0 = null; });
    this.esc.style.cursor = 'pointer';
    this.esc.addEventListener('focus', function () { libroActivo = self; });
    this.modo();
  }
  Libro.prototype.src = function (k) { return this.base + dosDigitos(this.nums[k]) + '.jpg'; };
  Libro.prototype.una = function () { return unaPagina.matches; };
  Libro.prototype.pagina = function (k, lado) {
    var d = document.createElement('div');
    d.className = 'pagina' + (lado ? ' pagina-' + lado : '');
    if (k < 0 || k >= this.nums.length) { d.classList.add('vacia'); return d; }
    d.setAttribute('data-num', this.nums[k]);
    d.setAttribute('data-titulo', this.titulo);
    var img = document.createElement('img');
    img.alt = this.titulo + ', página ' + this.nums[k];
    img.decoding = 'async';
    img.draggable = false;
    img.addEventListener('error', function () { d.classList.add('falta'); }, { once: true });
    img.src = this.src(k);
    d.appendChild(img);
    return d;
  };
  Libro.prototype.precargar = function (desde, cuantas) {
    for (var k = desde; k < desde + cuantas && k < this.nums.length; k++) {
      if (k >= 0) { var im = new Image(); im.onerror = function () {}; im.src = this.src(k); }
    }
  };
  Libro.prototype.modo = function () {
    var una = this.una();
    this.el.classList.toggle('una', una);
    if (!una && this.i % 2) this.i -= 1;
    this.pintar();
  };
  Libro.prototype.pintar = function () {
    this.hojas.innerHTML = '';
    if (this.una()) {
      this.hojas.appendChild(this.pagina(this.i));
      this.precargar(this.i + 1, 1);
    } else {
      this.hojas.appendChild(this.pagina(this.i, 'izq'));
      this.hojas.appendChild(this.pagina(this.i + 1, 'der'));
      this.precargar(this.i + 2, 2);
    }
    this.contador();
  };
  Libro.prototype.paso = function () { return this.una() ? 1 : 2; };
  Libro.prototype.contador = function () {
    var a = this.nums[this.i], b = this.una() ? null : this.nums[this.i + 1];
    var txt = b ? 'Págs. ' + a + '–' + b : 'Pág. ' + a;
    var completo = this.total && this.nums.length === this.total;
    if (completo) txt += ' de ' + this.total;
    else txt += ' · ' + (this.i + 1) + '/' + this.nums.length + ' en la vista previa';
    this.cont.textContent = txt;
    this.btnAnt.disabled = this.i === 0;
    this.btnSig.disabled = this.i + this.paso() >= this.nums.length;
  };
  Libro.prototype.hoja = function (frente, reverso, origen) {
    var h = document.createElement('div');
    h.className = 'hoja';
    h.style.transformOrigin = origen + ' center';
    var f = document.createElement('div'); f.className = 'hoja-cara hoja-frente'; f.appendChild(frente);
    var r = document.createElement('div'); r.className = 'hoja-cara hoja-reverso'; if (reverso) r.appendChild(reverso);
    var s = document.createElement('span'); s.className = 'sombra';
    f.appendChild(s);
    h.appendChild(f); h.appendChild(r);
    return h;
  };
  Libro.prototype.girar = function (h, desde, hasta, fin) {
    var self = this;
    h.style.transform = 'rotateY(' + desde + 'deg)';
    this.hojas.parentNode.appendChild(h);
    if (sinMovimiento) { fin(); h.remove(); self.ocupado = false; return; }
    h.getBoundingClientRect();
    requestAnimationFrame(function () {
      h.style.transform = 'rotateY(' + hasta + 'deg)';
      var s = h.querySelector('.sombra'); if (s) s.style.opacity = '1';
    });
    var hecho = false;
    function terminar() { if (hecho) return; hecho = true; fin(); h.remove(); self.ocupado = false; }
    h.addEventListener('transitionend', terminar, { once: true });
    setTimeout(terminar, 1000);
  };
  Libro.prototype.siguiente = function () {
    if (this.ocupado || this.i + this.paso() >= this.nums.length) return;
    this.ocupado = true;
    var self = this, i = this.i;
    if (this.una()) {
      var hoja1 = this.hoja(this.pagina(i), null, 'left');
      hoja1.style.left = '0';
      this.hojas.innerHTML = ''; this.hojas.appendChild(this.pagina(i + 1));
      this.i = i + 1; this.contador();
      this.girar(hoja1, 0, -120, function () { self.precargar(self.i + 1, 1); });
      hoja1.style.transition = 'transform .75s cubic-bezier(.45,.05,.25,1), opacity .75s'; requestAnimationFrame(function () { hoja1.style.opacity = '0'; });
      return;
    }
    var der = this.hojas.children[1];
    var hoja = this.hoja(this.pagina(i + 1, 'der'), this.pagina(i + 2, 'izq'), 'left');
    hoja.style.left = '50%';
    this.hojas.replaceChild(this.pagina(i + 3, 'der'), der);
    this.i = i + 2; this.contador();
    this.girar(hoja, 0, -180, function () {
      self.hojas.replaceChild(self.pagina(self.i, 'izq'), self.hojas.children[0]);
      self.precargar(self.i + 2, 2);
    });
  };
  Libro.prototype.anterior = function () {
    if (this.ocupado || this.i === 0) return;
    this.ocupado = true;
    var self = this, i = this.i;
    if (this.una()) {
      var hoja1 = this.hoja(this.pagina(i - 1), null, 'left');
      hoja1.style.left = '0'; hoja1.style.opacity = '0';
      this.i = i - 1; this.contador();
      this.girar(hoja1, -120, 0, function () { self.hojas.innerHTML = ''; self.hojas.appendChild(self.pagina(self.i)); });
      hoja1.style.transition = 'transform .75s cubic-bezier(.45,.05,.25,1), opacity .75s'; requestAnimationFrame(function () { hoja1.style.opacity = '1'; });
      return;
    }
    var izq = this.hojas.children[0];
    var hoja = this.hoja(this.pagina(i, 'izq'), this.pagina(i - 1, 'der'), 'right');
    hoja.style.left = '0';
    this.hojas.replaceChild(this.pagina(i - 2, 'izq'), izq);
    this.i = i - 2; this.contador();
    this.girar(hoja, 0, 180, function () {
      self.hojas.replaceChild(self.pagina(self.i + 1, 'der'), self.hojas.children[1]);
    });
  };

  document.querySelectorAll('.libro').forEach(function (el) { libros.push(new Libro(el)); });
  var cambioModo = function () { libros.forEach(function (l) { l.ocupado = false; l.modo(); }); };
  if (unaPagina.addEventListener) unaPagina.addEventListener('change', cambioModo); else unaPagina.addListener(cambioModo);

  /* Teclado ←/→: el libro con foco o el que más se ve en pantalla */
  var visibles = new Map();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { visibles.set(en.target, en.intersectionRatio); });
    }, { threshold: [0, .25, .5, .75, 1] });
    libros.forEach(function (l) { io.observe(l.esc); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    if (t && t.getAttribute && t.getAttribute('role') === 'tab') return;
    if (visor && visor.open) return;
    if (e.key === 'g' || e.key === 'G') { alternarReticula(); return; }
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var l = null, mejor = 0.5;
    libros.forEach(function (x) { var v = visibles.get(x.esc) || 0; if (v >= mejor) { mejor = v; l = x; } });
    if (!l) return;
    e.preventDefault();
    e.key === 'ArrowRight' ? l.siguiente() : l.anterior();
  });
})();
