/* Arte plástico · Andrés Caicedo · andresc_productions
   - UNA sola lista de obras (OBRAS) que arma las salas, el taller y el catálogo
   - Dos vistas: «Recorrido por salas» y «Por categorías» (archivo de fichas)
   - Luz de museo que sigue al mouse y trazos de pincel con el scroll
   - Plano del museo como navegación (con gesto de espátula)
   - Visor «acercarse al cuadro»: lupa, pellizco en celular, ←/→, Esc
   - Respaldo elegante si una imagen no carga (marco vacío con la cartela) */
(function () {
  "use strict";

  var raiz = document.documentElement;
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var punteroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var WA = "https://wa.me/573227379954?text=";
  var P = "img/proyectos.md/Arteplastico/";

  /* =========================================================
     DATOS: cada obra sale de aquí y aparece en las dos vistas.
     Para agregar una obra nueva, basta con sumar un objeto.
     ========================================================= */
  var CATEGORIAS = [
    { slug: "todo", nombre: "Todo", pre: "Todos los cajones", corto: "Todo" },
    { slug: "pintura", nombre: "Pintura", pre: "Cajón A", corto: "Pintura" },
    { slug: "bocado", nombre: "Serie «Un bocado no hace daño»", pre: "Cajón B · Serie", corto: "Un bocado no hace daño" },
    { slug: "frutas", nombre: "Serie de frutas", pre: "Cajón C · Serie", corto: "Frutas" },
    { slug: "escenografia", nombre: "Escenografía", pre: "Cajón D", corto: "Escenografía" },
    { slug: "tecnicas", nombre: "Técnicas", pre: "Cajón E", corto: "Técnicas" }
  ];

  var OBRAS = [
    // Sala 1 · Pintura
    { titulo: "Caballo", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "v", w: 30, an: 1195, al: 1600, src: P + "Pintura/Caballo.jpeg", desc: "Un caballo con la crin llena de colores sobre un fondo de rojos, naranjas y amarillos. La foto lo muestra ya enmarcado." },
    { titulo: "Bosque", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "h", w: 40, an: 1600, al: 1260, src: P + "Pintura/Bosque.jpeg", desc: "Un paisaje de árboles y pasto alto, hecho con muchas pinceladas cortas de verde." },
    { titulo: "Barco", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "v", w: 22, an: 1176, al: 1601, src: P + "Pintura/Barco.jpeg", desc: "Un velero en medio del mar picado, con gaviotas y un cielo azul intenso." },
    { titulo: "Fósforo", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "v", w: 21, an: 1128, al: 1598, src: P + "Pintura/Fosforo.jpeg", desc: "Un fósforo encendido, con la llama en naranja y azul sobre un fondo oscuro." },
    { titulo: "Carro", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "v", w: 24, an: 1158, al: 1600, src: P + "Pintura/Carro.jpeg", desc: "El frente de un carro deportivo amarillo sobre un fondo azul." },
    { titulo: "Cristo", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "c", w: 27, an: 1016, al: 1023, src: P + "Pintura/Cristo.jpeg", desc: "Una persona de rodillas que le extiende la mano a una figura hecha de luz." },
    { titulo: "Memiran", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "c", w: 27, an: 939, al: 926, src: P + "Pintura/Memiran.jpeg", desc: "Una figura oscura en el centro, rodeada de ojos que la miran desde todos lados." },
    { titulo: "Quién soy yo", cat: "pintura", tecnica: "Pintura", sala: "Sala 1 · Pintura", lugar: "Sala 1", forma: "c", w: 27, an: 980, al: 1013, src: P + "Pintura/Quiensoyyo.jpeg", desc: "Una silueta con un signo de pregunta en lugar de cara, frente a un espejo." },
    // Sala 2 · Un bocado no hace daño
    { titulo: "Un bocado no hace daño I", cat: "bocado", tecnica: "Pintura · serie «Un bocado no hace daño»", sala: "Sala 2 · Un bocado no hace daño", lugar: "Sala 2", forma: "v", w: 27, an: 1502, al: 2000, src: P + "Pintura/pintura_01.jpg", desc: "Un rostro con la boca goteando pintura de colores." },
    { titulo: "Un bocado no hace daño II", cat: "bocado", tecnica: "Pintura · serie «Un bocado no hace daño»", sala: "Sala 2 · Un bocado no hace daño", lugar: "Sala 2", forma: "v", w: 27, an: 1502, al: 2000, src: P + "Pintura/pintura_02.jpg", desc: "Una figura angustiada junto a una maqueta de comida chatarra." },
    { titulo: "Un bocado no hace daño III", cat: "bocado", tecnica: "Pintura · serie «Un bocado no hace daño»", sala: "Sala 2 · Un bocado no hace daño", lugar: "Sala 2", forma: "v", w: 27, an: 1502, al: 2000, src: P + "Pintura/pintura_03.jpg", desc: "Un torso con pintura de colores cayendo desde la boca." },
    { titulo: "Montaje de la exposición", cat: "bocado", tecnica: "Vista de sala · «Un bocado no hace daño»", sala: "Sala 2 · Un bocado no hace daño", lugar: "Sala 2", forma: "h", w: 58, an: 2000, al: 1502, src: P + "Pintura/pintura_04.jpg", desc: "El montaje completo de la exposición «Un bocado no hace daño», con las obras en sus caballetes." },
    // Sala 2 · Serie de frutas
    { titulo: "Manzana", cat: "frutas", tecnica: "Pintura · serie de frutas", sala: "Sala 2 · Serie de frutas", lugar: "Sala 2", forma: "v", w: 18, an: 1104, al: 1600, src: P + "Pintura/Manzana.jpeg", desc: "Una manzana sola sobre una mesa, con el cielo de fondo." },
    { titulo: "Naranja", cat: "frutas", tecnica: "Pintura · serie de frutas", sala: "Sala 2 · Serie de frutas", lugar: "Sala 2", forma: "h", w: 30, an: 1600, al: 1238, src: P + "Pintura/Naranja.jpeg", desc: "Rodajas de naranja y hojas que llenan todo el cuadro." },
    { titulo: "Pera", cat: "frutas", tecnica: "Pintura · serie de frutas", sala: "Sala 2 · Serie de frutas", lugar: "Sala 2", forma: "v", w: 20, an: 1305, al: 1600, src: P + "Pintura/Pera.jpeg", desc: "Una pera verde sobre una mesa, con un fondo cálido." },
    { titulo: "Piña", cat: "frutas", tecnica: "Pintura · serie de frutas", sala: "Sala 2 · Serie de frutas", lugar: "Sala 2", forma: "v", w: 18, an: 1101, al: 1600, src: "media/pina.jpeg", desc: "Una piña con sus hojas verdes sobre un fondo naranja." },
    // Sala 3 · Escenografía
    { titulo: "Diorama, vista 1", cat: "escenografia", tecnica: "Escenografía", sala: "Sala 3 · Escenografía", lugar: "Sala 3", forma: "v", w: 30, an: 1502, al: 2000, src: P + "Escenario/escenario_01.jpg", desc: "Un pozo en espiral con figuras pequeñas modeladas a mano, visto desde arriba." },
    { titulo: "Diorama, vista 2", cat: "escenografia", tecnica: "Escenografía", sala: "Sala 3 · Escenografía", lugar: "Sala 3", forma: "v", w: 30, an: 1502, al: 2000, src: P + "Escenario/escenario_02.jpg", desc: "Otra vista del mismo diorama, con las figuras bajando hacia el fondo del pozo." },
    { titulo: "Abuelo", cat: "escenografia", tecnica: "Escultura para escenografía", sala: "Sala 3 · Escenografía", lugar: "Sala 3", forma: "v", w: 20, an: 232, al: 350, src: P + "Escenario/abuelo.png", desc: "Cabeza de un personaje: un abuelo, pintada a mano." },
    { titulo: "Gato", cat: "escenografia", tecnica: "Escultura para escenografía", sala: "Sala 3 · Escenografía", lugar: "Sala 3", forma: "v", w: 20, an: 383, al: 507, src: P + "Escenario/gato.jpeg", desc: "Cabeza de un personaje: un gato, montada sobre una estructura." },
    { titulo: "Mapache", cat: "escenografia", tecnica: "Escultura para escenografía", sala: "Sala 3 · Escenografía", lugar: "Sala 3", forma: "v", w: 20, an: 361, al: 478, src: P + "Escenario/mapache.jpeg", desc: "Cabeza de un personaje: un mapache, montada sobre una estructura." },
    // Taller · Técnicas (los materiales con los que trabajo, no son obras)
    { titulo: "Óleo", cat: "tecnicas", tecnica: "Técnica del taller", sala: "Taller · Técnicas", lugar: "Taller", an: 400, al: 390, src: "media/tecnica_oleo.png", alt: "Óleo: una paleta con pintura, un pincel y un tubo de óleo.", nota: "Para cuadros con color fuerte y textura.", desc: "Es la técnica de mis cuadros con color fuerte y textura.", pedido: "un cuadro al óleo" },
    { titulo: "Carboncillo", cat: "tecnicas", tecnica: "Técnica del taller", sala: "Taller · Técnicas", lugar: "Taller", an: 390, al: 400, src: "media/tecnica_carboncillo.png", alt: "Carboncillo: una mano dibujando con carboncillo.", nota: "Para dibujo, sombras y bocetos.", desc: "La uso para dibujo, sombras y bocetos.", pedido: "un dibujo en carboncillo" },
    { titulo: "Arcilla", cat: "tecnicas", tecnica: "Técnica del taller", sala: "Taller · Técnicas", lugar: "Taller", an: 400, al: 393, src: "media/tecnica_arcilla.png", alt: "Arcilla: un trozo de arcilla con una herramienta de modelado.", nota: "Para figuras, cabezas y personajes.", desc: "La uso para figuras, cabezas y personajes, como los de la sala de escenografía.", pedido: "una figura en arcilla" },
    { titulo: "ibisPaint", cat: "tecnicas", tecnica: "Técnica del taller", sala: "Taller · Técnicas", lugar: "Taller", an: 400, al: 383, src: "media/tecnica_ibispaint.png", alt: "Ícono de la app ibisPaint.", nota: "Para ilustración digital.", desc: "La app que uso para ilustración digital.", pedido: "una ilustración digital en ibisPaint" }
  ];
  OBRAS.forEach(function (o, i) {
    o.i = i;
    o.num = ("0" + (i + 1)).slice(-2);
    if (!o.alt) o.alt = o.titulo + ": " + o.desc;
  });
  var RECORRIDO = OBRAS.filter(function (o) { return o.cat !== "tecnicas"; });
  function nombreCat(slug) {
    for (var k = 0; k < CATEGORIAS.length; k++) if (CATEGORIAS[k].slug === slug) return CATEGORIAS[k].nombre;
    return "";
  }

  /* ---------- utilidades de HTML ---------- */
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function rutaSegura(r) { return encodeURI(r); }
  function imgHTML(o, extra) {
    return '<img src="' + rutaSegura(o.src) + '" alt="' + esc(o.alt) + '" data-titulo="' + esc(o.titulo) + '" width="' + o.an + '" height="' + o.al + '" loading="lazy" decoding="async"' + (extra || "") + ">";
  }

  /* ---------- 1) armar las salas ---------- */
  document.querySelectorAll("[data-muro]").forEach(function (muro) {
    var cat = muro.getAttribute("data-muro");
    muro.innerHTML = OBRAS.filter(function (o) { return o.cat === cat; }).map(function (o) {
      return '<figure class="obra obra--' + o.forma + '" style="--w:' + o.w + '">' +
        '<button type="button" class="obra-abrir" data-obra="' + o.i + '" aria-label="Acercarse a la obra ' + esc(o.titulo) + '">' +
          '<span class="marco"><span class="paspartu">' + imgHTML(o) + "</span></span>" +
          '<span class="acercarse" aria-hidden="true">Acercarse</span>' +
        "</button>" +
        '<figcaption class="cartela"><span class="cartela-titulo">' + esc(o.titulo) + '</span><span class="cartela-tec">' + esc(o.tecnica) + '</span><svg class="sello" aria-hidden="true" focusable="false"><use href="#iso"/></svg></figcaption>' +
      "</figure>";
    }).join("");
  });

  /* ---------- 2) armar la mesa del taller ---------- */
  var mesa = document.querySelector("[data-mesa]");
  if (mesa) {
    mesa.innerHTML = OBRAS.filter(function (o) { return o.cat === "tecnicas"; }).map(function (o) {
      return '<li class="tecnica"><span class="tecnica-img"><img src="' + rutaSegura(o.src) + '" alt="" data-titulo="' + esc(o.titulo) + '" width="' + o.an + '" height="' + o.al + '" loading="lazy" decoding="async"></span><h3>' + esc(o.titulo) + "</h3><p>" + esc(o.nota) + "</p></li>";
    }).join("");
  }

  /* ---------- 3) armar el catálogo (cajones + fichas) ---------- */
  var cajones = document.getElementById("cajones");
  var fichas = document.getElementById("fichas");
  var panelFichas = document.getElementById("fichasPanel");
  var cuentaCat = document.getElementById("catalogoCuenta");
  var catActual = "todo";

  cajones.innerHTML = CATEGORIAS.map(function (c, k) {
    var n = c.slug === "todo" ? OBRAS.length : OBRAS.filter(function (o) { return o.cat === c.slug; }).length;
    if (!n) return "";
    return '<button type="button" class="cajon' + (c.slug === "todo" ? " cajon--todo" : "") + '" role="tab" id="cat-tab-' + c.slug + '" data-cat="' + c.slug + '" aria-controls="fichasPanel" aria-selected="' + (k === 0) + '" tabindex="' + (k === 0 ? 0 : -1) + '">' +
      '<span class="cajon-etiqueta"><small>' + esc(c.pre) + "</small><b>" + esc(c.corto) + "</b></span>" +
      '<span class="cajon-cuenta"><span class="sr">' + esc(c.nombre) + ", </span>" + n + (n === 1 ? " ficha" : " fichas") + "</span>" +
      '<span class="cajon-tirador" aria-hidden="true"></span>' +
    "</button>";
  }).join("");

  fichas.innerHTML = OBRAS.map(function (o) {
    return '<li class="ficha ficha--' + o.cat + '" data-cat="' + o.cat + '">' +
      '<button type="button" class="ficha-abrir" data-ficha="' + o.i + '" aria-label="' + esc(o.titulo) + ", " + esc(nombreCat(o.cat)) + '. Acercarse a la obra">' +
        '<span class="ficha-cabeza"><span class="ficha-num">Nº ' + o.num + '</span><span class="ficha-cat">' + esc(o.lugar) + "</span></span>" +
        '<span class="ficha-foto"><span class="ficha-marco">' + imgHTML(o) + "</span></span>" +
        '<span class="ficha-titulo">' + esc(o.titulo) + "</span>" +
        '<span class="ficha-datos">' +
          '<span class="ficha-dato-cat"><i>Categoría</i>' + esc(nombreCat(o.cat)) + "</span>" +
          '<span class="ficha-dato-tec"><i>Técnica</i>' + esc(o.tecnica.split(" · ")[0]) + "</span>" +
        "</span>" +
        '<span class="ficha-pie"><span class="ficha-hueco" aria-hidden="true"></span><span class="ficha-ver" aria-hidden="true">Acercarse →</span><svg class="sello" aria-hidden="true" focusable="false"><use href="#iso"/></svg></span>' +
      "</button></li>";
  }).join("");

  function visiblesCatalogo() {
    return OBRAS.filter(function (o) { return catActual === "todo" || o.cat === catActual; });
  }

  function elegirCategoria(slug, opciones) {
    opciones = opciones || {};
    var tab = document.getElementById("cat-tab-" + slug);
    if (!tab) { slug = "todo"; tab = document.getElementById("cat-tab-todo"); }
    catActual = slug;
    cajones.querySelectorAll('[role="tab"]').forEach(function (t) {
      var si = t === tab;
      t.setAttribute("aria-selected", String(si));
      t.tabIndex = si ? 0 : -1;
    });
    panelFichas.setAttribute("aria-labelledby", tab.id);
    var n = 0;
    fichas.querySelectorAll(".ficha").forEach(function (li) {
      var ver = slug === "todo" || li.getAttribute("data-cat") === slug;
      li.hidden = !ver;
      if (ver) {
        li.style.setProperty("--orden", n);
        n++;
        if (!sinMovimiento && opciones.animar) {
          li.classList.remove("entra");
          void li.offsetWidth;
          li.classList.add("entra");
        }
      }
    });
    cuentaCat.innerHTML = (slug === "todo" ? "Toda la colección" : esc(nombreCat(slug))) + " · <b>" + n + "</b> de " + OBRAS.length + " fichas";
    if (opciones.hash !== false && history.replaceState) history.replaceState(null, "", "#cat-" + slug);
    if (opciones.foco) tab.focus();
    // en celular, deja el cajón elegido a la vista
    if (cajones.scrollWidth > cajones.clientWidth) {
      var izq = tab.offsetLeft - (cajones.clientWidth - tab.offsetWidth) / 2;
      cajones.scrollTo({ left: Math.max(0, izq), behavior: sinMovimiento ? "auto" : "smooth" });
    }
  }
  cajones.addEventListener("click", function (e) {
    var t = e.target.closest('[role="tab"]');
    if (t) elegirCategoria(t.getAttribute("data-cat"), { animar: true });
  });
  cajones.addEventListener("keydown", function (e) {
    var tabs = Array.prototype.slice.call(cajones.querySelectorAll('[role="tab"]'));
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var j = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = tabs.length - 1;
    if (j === null) return;
    e.preventDefault();
    elegirCategoria(tabs[j].getAttribute("data-cat"), { animar: true, foco: true });
  });

  /* ---------- 4) respaldo si una imagen no carga ---------- */
  function respaldo(img) {
    if (!img || img.getAttribute("data-rota") || img.id === "visorImg") return;
    var src = img.getAttribute("src") || "";
    if (!src || src.indexOf("data:") === 0) return;
    img.setAttribute("data-rota", "1");
    var caja = img.parentNode;
    var titulo = img.getAttribute("data-titulo") || (img.alt || "").split(":")[0] || "Obra";
    var an = +img.getAttribute("width") || 4, al = +img.getAttribute("height") || 5;
    var r = document.createElement("span");
    r.className = "respaldo";
    r.setAttribute("aria-hidden", "true");
    r.style.setProperty("--ar", an + " / " + al);
    r.innerHTML = '<svg class="respaldo-iso" focusable="false"><use href="#iso"/></svg><span class="respaldo-titulo"></span><span class="respaldo-nota">La imagen no cargó</span>';
    r.querySelector(".respaldo-titulo").textContent = titulo;
    caja.classList.add("sin-imagen");
    caja.appendChild(r);
  }
  document.addEventListener("error", function (e) {
    if (e.target && e.target.tagName === "IMG") respaldo(e.target);
  }, true);
  document.querySelectorAll("img").forEach(function (im) {
    if (im.complete && im.naturalWidth === 0 && im.getAttribute("loading") !== "lazy") respaldo(im);
  });

  /* ---------- Luz que sigue al mouse ---------- */
  if (punteroFino) {
    var lx = 0, ly = 0, pendienteLuz = false;
    window.addEventListener("pointermove", function (e) {
      lx = e.clientX; ly = e.clientY;
      if (!pendienteLuz) {
        pendienteLuz = true;
        requestAnimationFrame(function () {
          raiz.style.setProperty("--mx", lx + "px");
          raiz.style.setProperty("--my", ly + "px");
          pendienteLuz = false;
        });
      }
    }, { passive: true });
  }

  /* ---------- Trazos de pincel con el scroll ---------- */
  var trazos = Array.prototype.slice.call(document.querySelectorAll(".trazo"));
  function pintarTrazos() {
    if (sinMovimiento) return;
    var alto = window.innerHeight;
    trazos.forEach(function (t) {
      var r = t.getBoundingClientRect();
      var p = (alto * 0.95 - r.top) / (alto * 0.45);
      p = Math.max(0, Math.min(1, p));
      t.style.setProperty("--p", p.toFixed(3));
    });
  }
  if (sinMovimiento) {
    trazos.forEach(function (t) { t.style.setProperty("--p", "1"); });
  } else {
    var pendienteScroll = false;
    window.addEventListener("scroll", function () {
      if (pendienteScroll) return;
      pendienteScroll = true;
      requestAnimationFrame(function () { pintarTrazos(); pendienteScroll = false; });
    }, { passive: true });
    window.addEventListener("resize", pintarTrazos);
    pintarTrazos();
  }

  /* ---------- Sala actual + plano ---------- */
  var salaActual = document.getElementById("salaActual");
  var centros = { vestibulo: [90, 335], sala1: [200, 190], sala2: [380, 190], sala3: [600, 190], taller: [330, 335], encargos: [560, 335], estudio: [200, 445], salida: [520, 445] };
  function marcarSala(id, nombre) {
    if (salaActual) salaActual.textContent = nombre;
    document.querySelectorAll(".plano-sala").forEach(function (a) {
      var activa = a.getAttribute("data-plano") === id;
      a.classList.toggle("activa", activa);
      if (activa) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    var c = centros[id];
    if (c) document.querySelectorAll(".plano-aqui").forEach(function (g) { g.setAttribute("transform", "translate(" + c[0] + " " + c[1] + ")"); });
  }
  var secciones = Array.prototype.slice.call(document.querySelectorAll("[data-sala-id]"));
  function revisarSala() {
    var linea = window.innerHeight * 0.4, elegida = secciones[0];
    secciones.forEach(function (s) {
      if (!s.getClientRects().length) return; // sección oculta (la otra vista)
      if (s.getBoundingClientRect().top <= linea) elegida = s;
    });
    if (elegida && elegida.getAttribute("data-sala-id") !== revisarSala.ultima) {
      revisarSala.ultima = elegida.getAttribute("data-sala-id");
      marcarSala(revisarSala.ultima, elegida.getAttribute("data-sala-nombre"));
    }
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(revisarSala); }, { passive: true });

  /* ---------- Las dos vistas ---------- */
  var recorrido = document.getElementById("recorrido");
  var catalogo = document.getElementById("catalogo");
  var tabsVista = Array.prototype.slice.call(document.querySelectorAll(".vistas-opciones [role='tab']"));
  var vistaActual = "recorrido";
  function ponerVista(v) {
    vistaActual = v;
    recorrido.hidden = v !== "recorrido";
    catalogo.hidden = v !== "catalogo";
    tabsVista.forEach(function (t) {
      var si = t.getAttribute("data-vista") === v;
      t.setAttribute("aria-selected", String(si));
      t.tabIndex = si ? 0 : -1;
    });
    document.body.setAttribute("data-vista", v);
    revisarSala.ultima = null;
    pintarTrazos();
    requestAnimationFrame(revisarSala);
  }
  tabsVista.forEach(function (t, k) {
    t.addEventListener("click", function () {
      var v = t.getAttribute("data-vista");
      ponerVista(v);
      if (v === "catalogo") elegirCategoria(catActual);
      else if (history.replaceState) history.replaceState(null, "", "#recorrido");
    });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var otro = tabsVista[(k + 1) % tabsVista.length];
      otro.focus();
      otro.click();
    });
  });

  /* ---------- Gesto de espátula al saltar ---------- */
  var espatula = document.querySelector(".espatula");
  function irA(destino) {
    var el = document.querySelector(destino);
    if (!el) return;
    if (sinMovimiento || !espatula) { el.scrollIntoView(); enfocar(el); return; }
    espatula.classList.remove("barre");
    void espatula.offsetWidth;
    espatula.classList.add("barre");
    setTimeout(function () {
      raiz.style.scrollBehavior = "auto";
      el.scrollIntoView();
      raiz.style.scrollBehavior = "";
      enfocar(el);
      pintarTrazos();
    }, 430);
    setTimeout(function () { espatula.classList.remove("barre"); }, 950);
  }
  function enfocar(el) {
    var h = el.querySelector("h1, h2");
    var objetivo = h || el;
    if (!objetivo.hasAttribute("tabindex")) objetivo.setAttribute("tabindex", "-1");
    objetivo.focus({ preventScroll: true });
  }

  // enlaces del menú y botones que cambian de vista
  document.querySelectorAll("[data-ver-vista]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var v = a.getAttribute("data-ver-vista");
      if (a.hasAttribute("data-ir")) { ponerVista(v); return; } // lo maneja el bloque de abajo
      e.preventDefault();
      ponerVista(v);
      if (v === "catalogo") { elegirCategoria(catActual); irA("#catalogo"); }
      else { irA("#plano"); if (history.replaceState) history.replaceState(null, "", "#recorrido"); }
    });
  });

  var planoDialogo = document.getElementById("planoDialogo");
  var antesDelPlano = null;
  function abrirPlano(e) {
    antesDelPlano = e && e.currentTarget ? e.currentTarget : document.activeElement;
    planoDialogo.hidden = false;
    document.body.style.overflow = "hidden";
    var b = planoDialogo.querySelector("[data-cerrar-plano]");
    if (b) b.focus();
  }
  function cerrarPlano(volverFoco) {
    if (planoDialogo.hidden) return;
    planoDialogo.hidden = true;
    document.body.style.overflow = "";
    if (volverFoco && antesDelPlano) antesDelPlano.focus();
  }
  document.querySelectorAll("[data-abrir-plano]").forEach(function (b) { b.addEventListener("click", abrirPlano); });
  planoDialogo.querySelector("[data-cerrar-plano]").addEventListener("click", function () { cerrarPlano(true); });
  planoDialogo.addEventListener("click", function (e) { if (e.target === planoDialogo) cerrarPlano(true); });

  // enlaces del plano y enlaces internos marcados con data-ir
  var salasDelRecorrido = ["#plano", "#sala-1", "#sala-2", "#sala-3", "#taller"];
  document.querySelectorAll(".plano-sala, [data-ir]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      e.preventDefault();
      cerrarPlano(false);
      if (salasDelRecorrido.indexOf(href) > -1 && vistaActual !== "recorrido") ponerVista("recorrido");
      irA(href);
      if (history.replaceState) history.replaceState(null, "", href);
    });
  });

  /* ---------- Visor: acercarse al cuadro ---------- */
  var visor = document.getElementById("visor");
  var lienzo = document.getElementById("visorLienzo");
  var cuadro = document.getElementById("visorCuadro");
  var img = document.getElementById("visorImg");
  var lupa = document.getElementById("lupa");
  var ayuda = document.getElementById("visorAyuda");
  var bLupa = document.getElementById("visorLupa");
  var lista = RECORRIDO, actual = 0, antesDelVisor = null, lupaActiva = punteroFino;
  var ZOOM = 2.6;

  // marco vacío del visor por si la imagen no carga
  var visorRespaldo = document.createElement("span");
  visorRespaldo.className = "respaldo respaldo--visor";
  visorRespaldo.setAttribute("aria-hidden", "true");
  visorRespaldo.innerHTML = '<svg class="respaldo-iso" focusable="false"><use href="#iso"/></svg><span class="respaldo-titulo"></span><span class="respaldo-nota">La imagen no cargó</span>';
  img.parentNode.appendChild(visorRespaldo);
  img.addEventListener("error", function () {
    if ((img.getAttribute("src") || "").indexOf("data:") === 0) return;
    img.parentNode.classList.add("sin-imagen");
    lupa.classList.remove("ver");
  });
  img.addEventListener("load", function () { img.parentNode.classList.remove("sin-imagen"); });

  if (!punteroFino) ayuda.textContent = "Pellizca la obra para acercarte. Toca dos veces para hacer zoom.";
  bLupa.setAttribute("aria-pressed", String(lupaActiva));

  function mostrar(i, animar) {
    actual = (i + lista.length) % lista.length;
    var o = lista[actual];
    reiniciarZoom();
    img.parentNode.classList.remove("sin-imagen");
    visorRespaldo.querySelector(".respaldo-titulo").textContent = o.titulo;
    visorRespaldo.style.setProperty("--ar", o.an + " / " + o.al);
    img.src = rutaSegura(o.src);
    img.alt = o.alt;
    document.getElementById("visorTitulo").textContent = o.titulo;
    document.getElementById("visorTec").textContent = o.tecnica;
    document.getElementById("visorSala").textContent = o.sala;
    document.getElementById("visorDesc").textContent = o.desc;
    document.getElementById("visorCuenta").textContent = (actual + 1) + " de " + lista.length;
    var pedido = o.pedido ? o.pedido : "una obra como «" + o.titulo + "»";
    document.getElementById("visorPedir").href = WA + encodeURIComponent("Hola Andrés, vi tu portafolio de Arte plástico y quiero cotizar " + pedido);
    lupa.style.backgroundImage = 'url("' + rutaSegura(o.src) + '")';
    if (animar && !sinMovimiento) {
      cuadro.classList.remove("cambia");
      void cuadro.offsetWidth;
      cuadro.classList.add("cambia");
    }
  }
  function abrirVisor(nuevaLista, i, origen) {
    lista = nuevaLista && nuevaLista.length ? nuevaLista : RECORRIDO;
    antesDelVisor = origen || document.activeElement;
    mostrar(i < 0 ? 0 : i, false);
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    if (!sinMovimiento) {
      visor.classList.remove("abriendo");
      void visor.offsetWidth;
      visor.classList.add("abriendo");
    }
    document.getElementById("visorCerrar").focus();
  }
  function cerrarVisor() {
    if (visor.hidden) return;
    visor.hidden = true;
    visor.classList.remove("abriendo");
    lupa.classList.remove("ver");
    document.body.style.overflow = "";
    if (antesDelVisor) antesDelVisor.focus();
  }

  // obras de las salas → recorre todo el museo
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-obra]");
    if (b) {
      var o = OBRAS[+b.getAttribute("data-obra")];
      abrirVisor(RECORRIDO, RECORRIDO.indexOf(o), b);
      return;
    }
    var f = e.target.closest("[data-ficha]");
    if (f) {
      var vis = visiblesCatalogo();
      abrirVisor(vis, vis.indexOf(OBRAS[+f.getAttribute("data-ficha")]), f);
    }
  });
  // la obra de la portada abre la misma obra dentro del recorrido
  document.querySelectorAll("[data-obra-ref]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-obra-ref");
      var i = RECORRIDO.findIndex(function (x) { return x.titulo === t; });
      abrirVisor(RECORRIDO, i, b);
    });
  });
  document.getElementById("visorCerrar").addEventListener("click", cerrarVisor);
  document.getElementById("visorPrev").addEventListener("click", function () { mostrar(actual - 1, true); });
  document.getElementById("visorNext").addEventListener("click", function () { mostrar(actual + 1, true); });
  bLupa.addEventListener("click", function () {
    lupaActiva = !lupaActiva;
    bLupa.setAttribute("aria-pressed", String(lupaActiva));
    if (!lupaActiva) lupa.classList.remove("ver");
  });

  /* lupa con el mouse */
  img.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !lupaActiva || img.parentNode.classList.contains("sin-imagen")) return;
    var r = img.getBoundingClientRect();
    var lr = lienzo.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    var tam = lupa.offsetWidth || 220;
    lupa.classList.add("ver");
    lupa.style.left = (e.clientX - lr.left - tam / 2) + "px";
    lupa.style.top = (e.clientY - lr.top - tam / 2) + "px";
    lupa.style.backgroundSize = (r.width * ZOOM) + "px " + (r.height * ZOOM) + "px";
    lupa.style.backgroundPosition = (-(x * ZOOM - tam / 2)) + "px " + (-(y * ZOOM - tam / 2)) + "px";
  });
  img.addEventListener("pointerleave", function () { lupa.classList.remove("ver"); });

  /* pellizco, arrastre y doble toque en pantallas táctiles */
  var escala = 1, tx = 0, ty = 0, punteros = {}, inicio = null, ultimoToque = 0, deslizar = null;
  function aplicar() { cuadro.style.transform = escala === 1 ? "" : "translate(" + tx + "px," + ty + "px) scale(" + escala + ")"; }
  function reiniciarZoom() { escala = 1; tx = 0; ty = 0; aplicar(); }
  function distancia(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  lienzo.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse") return;
    punteros[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(punteros);
    if (ids.length === 2) {
      inicio = { d: distancia(punteros[ids[0]], punteros[ids[1]]), escala: escala };
      deslizar = null;
    } else if (ids.length === 1) {
      deslizar = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      var ahora = Date.now();
      if (ahora - ultimoToque < 300) {
        if (escala > 1) reiniciarZoom(); else { escala = 2.5; aplicar(); }
        ultimoToque = 0;
      } else ultimoToque = ahora;
    }
  });
  lienzo.addEventListener("pointermove", function (e) {
    if (!punteros[e.pointerId]) return;
    punteros[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(punteros);
    if (ids.length === 2 && inicio) {
      escala = Math.max(1, Math.min(4, inicio.escala * distancia(punteros[ids[0]], punteros[ids[1]]) / inicio.d));
      if (escala === 1) { tx = 0; ty = 0; }
      aplicar();
    } else if (ids.length === 1 && deslizar && escala > 1) {
      tx = deslizar.tx + (e.clientX - deslizar.x);
      ty = deslizar.ty + (e.clientY - deslizar.y);
      aplicar();
    }
  });
  function soltar(e) {
    if (!punteros[e.pointerId]) return;
    var ids = Object.keys(punteros);
    if (ids.length === 1 && deslizar && escala === 1) {
      var dx = e.clientX - deslizar.x, dy = e.clientY - deslizar.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) mostrar(actual + (dx < 0 ? 1 : -1), true);
    }
    delete punteros[e.pointerId];
    if (Object.keys(punteros).length < 2) inicio = null;
    if (Object.keys(punteros).length === 0) deslizar = null;
  }
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);

  /* teclado: ←/→, Esc y foco atrapado en los diálogos */
  function atraparFoco(e, contenedor) {
    var f = Array.prototype.slice.call(contenedor.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }
  document.addEventListener("keydown", function (e) {
    if (!visor.hidden) {
      if (e.key === "Escape") { e.preventDefault(); cerrarVisor(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); mostrar(actual + 1, true); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(actual - 1, true); }
      else if (e.key === "Tab") atraparFoco(e, visor);
      return;
    }
    if (!planoDialogo.hidden) {
      if (e.key === "Escape") { e.preventDefault(); cerrarPlano(true); }
      else if (e.key === "Tab") atraparFoco(e, planoDialogo);
    }
  });

  /* ---------- Estado inicial según el enlace (#cat-pintura, etc.) ---------- */
  function leerHash(desdeCarga) {
    var h = (location.hash || "").replace("#", "");
    if (h.indexOf("cat-") === 0 || h === "catalogo") {
      ponerVista("catalogo");
      elegirCategoria(h === "catalogo" ? "todo" : h.slice(4), { hash: false });
      if (desdeCarga) {
        raiz.style.scrollBehavior = "auto";
        catalogo.scrollIntoView();
        raiz.style.scrollBehavior = "";
      } else irA("#catalogo");
      return true;
    }
    if (salasDelRecorrido.concat(["#recorrido"]).indexOf("#" + h) > -1 && vistaActual !== "recorrido") ponerVista("recorrido");
    return false;
  }
  elegirCategoria("todo", { hash: false });
  if (!leerHash(true)) ponerVista("recorrido");
  window.addEventListener("hashchange", function () { leerHash(false); });
  revisarSala();
})();
