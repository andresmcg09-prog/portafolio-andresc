{
// Isla campo de batalla — andresc_productions
const $ = id => document.getElementById(id);
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (isTouch) { document.body.classList.add('touch'); $('q').value = 'media'; }
const hex = c => new THREE.Color(c).convertSRGBToLinear();
let seed = 1337;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- ruido (Perlin 2D) ----------
const perm = new Uint8Array(512); { const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
const G = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
function perlin(x, y) {
  const X = Math.floor(x), Y = Math.floor(y), xf = x - X, yf = y - Y, xi = X & 255, yi = Y & 255;
  const f = t => t * t * t * (t * (t * 6 - 15) + 10);
  const g = (h, dx, dy) => { const v = G[h & 7]; return v[0] * dx + v[1] * dy; };
  const aa = perm[perm[xi] + yi], ab = perm[perm[xi] + yi + 1], ba = perm[perm[xi + 1] + yi], bb = perm[perm[xi + 1] + yi + 1];
  const u = f(xf), v = f(yf);
  const x1 = g(aa, xf, yf) + u * (g(ba, xf - 1, yf) - g(aa, xf, yf));
  const x2 = g(ab, xf, yf - 1) + u * (g(bb, xf - 1, yf - 1) - g(ab, xf, yf - 1));
  return x1 + v * (x2 - x1);
}
const fbm = (x, y, o = 6) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * perlin(x * f, y * f); a *= .5; f *= 2.02; } return s; };
const ridged = (x, y, o = 6) => { let s = 0, a = .5, f = 1, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(perlin(x * f, y * f)); n *= n * w; w = Math.min(1, n * 2); s += n * a; a *= .5; f *= 2.03; } return s; };

// ---------- terreno ----------
const W = 3200, N = 400, STEP = W / N;  // malla de 8 m
const Hgt = new Float32Array((N + 1) * (N + 1));
function heightFn(x, z) {
  const ang = Math.atan2(z, x), r = Math.hypot(x, z);
  const R = 1080 + fbm(Math.cos(ang) * 1.3 + 9, Math.sin(ang) * 1.3 + 3, 4) * 520;
  const d = r / R;
  const mask = smooth(1.08, .62, d);
  const nx = x / 900, nz = z / 900;
  let h = 6 + fbm(nx * 1.6, nz * 1.6, 6) * 38 + fbm(nx * 6, nz * 6, 4) * 5;
  const pk = Math.hypot(x + 120, z + 330);              // macizo principal al norte
  const pk2 = Math.hypot(x - 520, z - 260);             // cerro al sureste
  h += ridged(nx * 1.4 + 3, nz * 1.4 - 2, 6) * 380 * smooth(760, 120, pk);
  h += ridged(nx * 2 + 7, nz * 2 + 1, 5) * 150 * smooth(420, 60, pk2);
  // valle plano para la base militar y la aldea
  h = THREE.MathUtils.lerp(h, 16, smooth(260, 120, Math.hypot(x + 380, z - 300)) * .85);
  h = THREE.MathUtils.lerp(h, 15, smooth(200, 90, Math.hypot(x - 190, z - 380)) * .85);
  let y = h * Math.pow(mask, 1.2) - (1 - mask) * 55;
  // playas suaves
  if (y > -3 && y < 7) y = THREE.MathUtils.lerp(y, 1.6 + (y - 1.6) * .35, smooth(7, 2, y) * smooth(-3, 1, y));
  return y;
}
function sampleH(x, z) {
  const fx = (x + W / 2) / STEP, fz = (z + W / 2) / STEP;
  if (fx < 0 || fz < 0 || fx >= N || fz >= N) return -60;
  const j = Math.floor(fx), i = Math.floor(fz), tx = fx - j, tz = fz - i, k = i * (N + 1) + j;
  // mismo par de triángulos que la malla
  const a = Hgt[k], b = Hgt[k + 1], c = Hgt[k + N + 1], d = Hgt[k + N + 2];
  return tx + tz < 1 ? a + (b - a) * tx + (c - a) * tz : d + (c - d) * (1 - tx) + (b - d) * (1 - tz);
}
function slopeAt(x, z) { const e = 3; const dx = sampleH(x + e, z) - sampleH(x - e, z), dz = sampleH(x, z + e) - sampleH(x, z - e); return Math.hypot(dx, dz) / (2 * e); }

// ---------- texturas procedurales ----------
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.encoding = THREE.sRGBEncoding; return t; }
const detailTex = canvasTex(512, 512, (g, w, h) => {
  const im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w * 8, v = y / h * 8; // tileable aproximado por periodicidad 8
    let n = 0, a = .5, f = 1; for (let o = 0; o < 5; o++) { n += a * perlin((u * f) % (8 * f) + 100, (v * f) % (8 * f) + 50); a *= .5; f *= 2; }
    const c = 200 + n * 90 + (Math.random() - .5) * 26; const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.max(0, Math.min(255, c)); im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
});
// mapa de normales del agua (ondas periódicas)
const waterNormals = (() => {
  const S = 256, WV = []; for (let i = 0; i < 90; i++) { let kx = Math.round((rnd() - .5) * 48), ky = Math.round((rnd() - .5) * 48); if (!kx && !ky) kx = 3; WV.push([kx, ky, 1 / Math.pow(Math.hypot(kx, ky), 1.25), rnd() * 6.283]); }
  const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); const im = g.createImageData(S, S);
  const H = (x, y) => { let s = 0; const T = Math.PI * 2 / S; for (const [kx, ky, a, ph] of WV) s += a * Math.sin((kx * x + ky * y) * T + ph); return s; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = H(x + 1, y) - H(x - 1, y), dy = H(x, y + 1) - H(x, y - 1);
    let nx = -dx * 1.4, ny = -dy * 1.4, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const i = (y * S + x) * 4; im.data[i] = (nx * .5 + .5) * 255; im.data[i + 1] = (ny * .5 + .5) * 255; im.data[i + 2] = (nz * .5 + .5) * 255; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
})();
const woodTex = canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 32) { const b = 110 + Math.random() * 40; g.fillStyle = `rgb(${b},${b * .72},${b * .45})`; g.fillRect(0, y, w, 32); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, w, 2); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .12})`; g.fillRect(Math.random() * w, y + Math.random() * 30, 30 + Math.random() * 80, 1); } } });
const concreteTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9a968e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = Math.random(); g.fillStyle = `rgba(${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},${Math.random() * .08})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
const sandbagTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#9b8a62'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = c * 44 + (r % 2) * 22 - 22, y = r * 32; g.fillStyle = `rgb(${150 + Math.random() * 20},${132 + Math.random() * 20},${92 + Math.random() * 15})`; g.beginPath(); g.ellipse(x + 22, y + 16, 21, 14, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,45,25,.5)'; g.stroke(); } });
const crateTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#4d5a33'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f3820'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(10, 10); g.lineTo(w - 10, h - 10); g.stroke(); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .1})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
const roofTex = canvasTex(128, 128, (g, w, h) => { for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { const b = 120 + Math.random() * 40; g.fillStyle = `rgb(${b},${b * .45},${b * .32})`; g.fillRect(x + (y / 16 % 2) * 8, y, 15, 15); } });
const plasterTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e6dcc8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(90,70,40,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } g.fillStyle = '#3a3026'; g.fillRect(96, 60, 64, 70); g.fillStyle = '#5a4630'; g.fillRect(90, 54, 76, 6); });

// ---------- render ----------
const QUAL = {
  ultra: { pr: Math.max(2, devicePixelRatio), minPr: 1, shadow: 4096, grass: 140000, grassR: 60, trees: 1, aa: true, refl: 1024, near: 300 },
  alta:  { pr: Math.min(devicePixelRatio, 1.5), minPr: .75, shadow: 2048, grass: 70000, grassR: 45, trees: .85, aa: true, refl: 512, near: 220 },
  media: { pr: Math.min(devicePixelRatio, 1), minPr: .55, shadow: 1024, grass: 22000, grassR: 30, trees: .55, aa: false, refl: 256, near: 140 } };
let Q, renderer, scene, camera, water, sun, dl, grass, clouds = [], labels = [], colliders = [], player = { x: 0, y: 0, z: 0, vy: 0, yaw: 0, pitch: 0, ground: true }, fly = false, mapImg;
const SUN = new THREE.Vector3();

async function build(prog) {
  Q = QUAL[$('q').value];
  renderer = new THREE.WebGLRenderer({ antialias: Q.aa, powerPreference: 'high-performance' });
  // Ultra: resolución nativa completa (4K en pantallas 4K) con supermuestreo en pantallas comunes
  renderer.setPixelRatio(Q.pr); curPr = Q.pr;
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .55;
  renderer.physicallyCorrectLights = false;
  renderer.domElement.className = 'gl'; document.body.prepend(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, .35, 30000); camera.rotation.order = 'YXZ'; camera.layers.enable(1);

  // cielo físico
  const sky = new THREE.Sky(); sky.scale.setScalar(25000); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 4; su.rayleigh.value = 1.4; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .82;
  SUN.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 38), THREE.MathUtils.degToRad(215)); su.sunPosition.value.copy(SUN);
  // luz ambiental a partir del cielo
  const pm = new THREE.PMREMGenerator(renderer); const envScene = new THREE.Scene(); const sky2 = new THREE.Sky(); sky2.scale.setScalar(1000); Object.assign(sky2.material.uniforms.sunPosition.value, SUN);
  for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) sky2.material.uniforms[k].value = su[k].value; envScene.add(sky2);
  scene.environment = pm.fromScene(envScene).texture;
  scene.fog = new THREE.FogExp2(hex(0xc2d6e8), .002);

  dl = new THREE.DirectionalLight(hex(0xfff0d8), 3.2); dl.castShadow = true;
  dl.shadow.mapSize.set(Q.shadow, Q.shadow); const S = 120; Object.assign(dl.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 900 });
  dl.layers.enableAll(); dl.shadow.camera.layers.enableAll(); dl.shadow.bias = -.0004; dl.shadow.normalBias = .6; scene.add(dl, dl.target);
  scene.add(new THREE.HemisphereLight(hex(0xbcd6f0), hex(0x5a5440), .35));

  await prog(10, 'Esculpiendo el terreno…');
  // terreno
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) Hgt[i * (N + 1) + j] = heightFn(-W / 2 + j * STEP, -W / 2 + i * STEP);
  terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: detailTex, roughness: .95, metalness: 0, envMapIntensity: .6 });
  for (let cx = 0; cx < W / CH; cx++) for (let cz = 0; cz < W / CH; cz++) sector(cx, cz).builders.unshift(() => ({ terrain: mkTerrain(cx, cz) }));
  await prog(30, 'Llenando el mar…');
  water = new THREE.Water(new THREE.PlaneGeometry(40000, 40000), { textureWidth: Q.refl, textureHeight: Q.refl, waterNormals, sunDirection: SUN.clone(), sunColor: 0xfff4e0, waterColor: 0x0b4a5c, distortionScale: 2.6, fog: true });
  water.rotation.x = -Math.PI / 2; water.position.y = 0; water.material.uniforms.size.value = 1.2; scene.add(water);

  layoutZones();
  await prog(45, 'Plantando bosques…');
  vegetation();
  await prog(65, 'Construyendo zonas de combate…');
  zones();
  await prog(80, 'Formando nubes…');
  makeClouds();
  makeGrass();
  buildColliderGrid();
  await prog(92, 'Dibujando el mapa…');
  makeMinimap();
  // inicio en la playa sur, mirando hacia la isla
  player.x = 120; player.z = 0; for (let r = 400; r < 1700; r += 4) { const h = sampleH(120, r); if (h < 2.5) { player.z = r - 30; break; } }
  player.y = sampleH(player.x, player.z) + 1.7; player.yaw = 0;
  setView(+$('vd').value); await prog(96, 'Cargando sectores cercanos…'); for (let i = 0; i < 400 && (updateChunks(4), pending > 0); i++) if (i % 3 === 0) await prog(96, 'Cargando sectores cercanos… ' + pending);
  await prog(100, 'Listo. Apareces en la playa sur.');
}

// ---------- sectores (carga por distancia, como en Minecraft) ----------
const CH = 320, sectors = new Map(); let terrainMat, VIEW = 900, pending = 0;
function sector(cx, cz) { const k = cx * 1000 + cz; let s = sectors.get(k); if (!s) { s = { x: cx * CH - W / 2 + CH / 2, z: cz * CH - W / 2 + CH / 2, builders: [], parts: [], built: false, d: 0 }; sectors.set(k, s); } return s; }
const TC = { sandW: hex('#a89670'), sand: hex('#d6c49a'), grass1: hex('#56732f'), grass2: hex('#6f8a3a'), forest: hex('#3e5a26'), dirt: hex('#7a6a4c'), rock: hex('#6d6862'), rock2: hex('#8a847b'), snow: hex('#eef2f5') };
function mkTerrain(cx, cz) {
  const seg = CH / STEP, g = new THREE.PlaneGeometry(CH, CH, seg, seg); g.rotateX(-Math.PI / 2);
  const x0 = cx * CH - W / 2 + CH / 2, z0 = cz * CH - W / 2 + CH / 2; g.translate(x0, 0, z0);
  const pos = g.attributes.position, nrm = g.attributes.normal, uv = g.attributes.uv, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  const H = (i, j) => Hgt[Math.max(0, Math.min(N, i)) * (N + 1) + Math.max(0, Math.min(N, j))];
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k), z = pos.getZ(k), j = Math.round((x + W / 2) / STEP), i = Math.round((z + W / 2) / STEP), y = H(i, j);
    pos.setY(k, y); const nx = H(i, j - 1) - H(i, j + 1), nz = H(i - 1, j) - H(i + 1, j), ny = 2 * STEP, l = Math.hypot(nx, ny, nz); nrm.setXYZ(k, nx / l, ny / l, nz / l);
    const sl = 1 - ny / l, n1 = fbm(x / 140, z / 140, 3), n2 = fbm(x / 35 + 4, z / 35, 2);
    if (y < 0.2) c.copy(TC.sandW).lerp(TC.sand, smooth(-6, .2, y));
    else if (y < 3.2 + n2 * 2) c.copy(TC.sand);
    else { c.copy(TC.grass1).lerp(TC.grass2, smooth(-.3, .4, n1)); c.lerp(TC.forest, smooth(.05, .35, fbm(x / 260 + 20, z / 260, 3)) * .8); c.lerp(TC.dirt, smooth(.25, .45, sl + n2 * .2) * .8); c.lerp(TC.sand, smooth(5.5, 3, y)); }
    c.lerp(n2 > 0 ? TC.rock : TC.rock2, Math.max(smooth(.32, .5, sl + n2 * .1), smooth(150, 230, y + n1 * 40)));
    c.lerp(TC.snow, smooth(285, 320, y + n1 * 50) * smooth(.7, .45, sl));
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; uv.setXY(k, x / 18, z / 18);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeBoundingSphere();
  const m = new THREE.Mesh(g, terrainMat); m.receiveShadow = m.castShadow = true; m.matrixAutoUpdate = false; scene.add(m); return m;
}
// ---------- vegetación y rocas ----------
function mergeGeos(list) { // une geometrías no indexadas con color por vértice
  const g = new THREE.BufferGeometry(), P = [], Nn = [], Cc = [];
  for (const [geo, color] of list) { const ge = geo.index ? geo.toNonIndexed() : geo; ge.computeVertexNormals(); const p = ge.attributes.position, n = ge.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); Nn.push(n.getX(i), n.getY(i), n.getZ(i)); Cc.push(color.r, color.g, color.b); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3)); return g;
}
function jitter(geo, amt, s) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = perlin(x * 2 + s, z * 2 + y * 2) * amt; p.setXYZ(i, x * (1 + n), y * (1 + n * .6), z * (1 + n)); } return geo; }
function chunked(hi, lo, mat, items, opt = {}) {
  const map = new Map();
  for (const it of items) { const cx = Math.floor((it.x + W / 2) / CH), cz = Math.floor((it.z + W / 2) / CH), k = cx * 1000 + cz; (map.get(k) || map.set(k, { cx, cz, list: [] }).get(k)).list.push(it); }
  for (const { cx, cz, list } of map.values()) {
    const S = sector(cx, cz);
    S.builders.push(() => {
      let ymin = 1e9, ymax = -1e9; for (const it of list) { ymin = Math.min(ymin, it.m.elements[13]); ymax = Math.max(ymax, it.m.elements[13]); }
      const sphere = new THREE.Sphere(new THREE.Vector3(S.x, (ymin + ymax) / 2, S.z), Math.hypot(CH / 2, CH / 2, (ymax - ymin) / 2 + 30));
      const mk = (geo, shadow) => { const g = geo.clone(); g.boundingSphere = sphere; const im = new THREE.InstancedMesh(g, mat, list.length); list.forEach((it, i) => { im.setMatrixAt(i, it.m); if (it.c) im.setColorAt(i, it.c); }); im.castShadow = shadow; im.receiveShadow = shadow; im.layers.set(1); im.matrixAutoUpdate = false; im.visible = false; scene.add(im); return im; };
      return { hi: mk(hi, true), lo: mk(lo, false), far: opt.far || 1e9 };
    });
  }
}
// crea los sectores que entran en el rango (máx. "limit" por llamada) y muestra/oculta según distancia
function updateChunks(limit = 2) {
  const queue = [];
  for (const s of sectors.values()) { s.d = Math.max(0, Math.hypot(player.x - s.x, player.z - s.z) - CH * .7071); if (!s.built && s.d < VIEW) queue.push(s); }
  queue.sort((a, b) => a.d - b.d); pending = Math.max(0, queue.length - limit);
  for (const s of queue.slice(0, limit)) { for (const b of s.builders) s.parts.push(b()); s.built = true; }
  let sig = '';
  for (const s of sectors.values()) { if (!s.built) continue; const inView = s.d < VIEW, nearV = s.d < (fly ? Q.near * .5 : Q.near);
    for (const p of s.parts) { if (p.terrain) { p.terrain.visible = inView; continue; } p.hi.visible = inView && nearV && s.d < p.far; p.lo.visible = inView && !nearV && s.d < p.far * 2.2; sig += p.hi.visible ? 1 : 0; } }
  return sig;
}
function setView(v) { VIEW = v; if (scene) scene.fog.density = 2.1 / (VIEW + 250); $('vista').textContent = 'Visión ' + (VIEW >= 1000 ? (VIEW / 1000).toFixed(1).replace('.0', '') + ' km' : VIEW + ' m'); }
function vegetation() {
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  const trunkC = hex('#5a3f2a'), cyl = (r0, r1, h, s, y = 0) => { const g = new THREE.CylinderGeometry(r0, r1, h, s); g.translate(0, h / 2 + y, 0); return g; };
  // pino
  const pineParts = [[cyl(.18, .32, 6, 6), trunkC]];
  for (let i = 0; i < 4; i++) { const g = jitter(new THREE.ConeGeometry(2.6 - i * .5, 3.6, 8, 2), .12, i); g.translate(0, 3.6 + i * 2.1, 0); pineParts.push([g, hex(['#2c4a22', '#33552a', '#2a4520', '#3a5c2c'][i])]); }
  const pineHi = mergeGeos(pineParts), pineLo = mergeGeos([[(() => { const g = new THREE.ConeGeometry(2.4, 9.5, 6, 1); g.translate(0, 6.6, 0); return g; })(), hex('#2f4e25')], [cyl(.3, .3, 2, 3), trunkC]]);
  // frondoso
  const leafParts = [[cyl(.22, .4, 4.5, 6), trunkC]];
  [[0, 5.6, 0, 2.6], [1.6, 5, .6, 1.8], [-1.4, 5.2, -.8, 1.9], [.3, 6.8, -.6, 1.8], [-.6, 4.8, 1.4, 1.6]].forEach(([x, y, z, r], i) => { const g = jitter(new THREE.IcosahedronGeometry(r, 1), .2, i * 3); g.translate(x, y, z); leafParts.push([g, hex(['#3f6528', '#4a7430', '#36591f', '#557d34', '#466c2c'][i])]); });
  const leafHi = mergeGeos(leafParts), leafLo = mergeGeos([[(() => { const g = new THREE.IcosahedronGeometry(3.1, 0); g.scale(1, .85, 1); g.translate(0, 5.6, 0); return g; })(), hex('#436a2b')], [cyl(.35, .35, 4, 3), trunkC]]);
  // palmera
  const palmParts = []; for (let i = 0; i < 7; i++) { const g = new THREE.CylinderGeometry(.2, .26, 1.3, 6); g.translate(Math.pow(i / 7, 2) * 1.6, i * 1.25 + .65, 0); palmParts.push([g, hex('#7a6347')]); }
  for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(.9, 4.4, 1, 4); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const yy = p.getY(k) + 2.2; p.setZ(k, -yy * yy * .09); } g.translate(0, 2.2, 0); g.rotateX(-1.1); g.rotateY(i / 9 * Math.PI * 2); g.translate(1.6, 8.8, 0); palmParts.push([g, hex(i % 2 ? '#4e7a2e' : '#5d8a36')]); }
  const palmHi = mergeGeos(palmParts), palmLo = mergeGeos([[(() => { const g = new THREE.CylinderGeometry(.25, .25, 8.8, 3); g.translate(.8, 4.4, 0); return g; })(), hex('#7a6347')], [(() => { const g = new THREE.ConeGeometry(3.6, 1.6, 6, 1); g.rotateX(Math.PI); g.translate(1.6, 8.8, 0); return g; })(), hex('#55822f')]]);
  const bushHi = mergeGeos([[jitter(new THREE.IcosahedronGeometry(1, 1), .25, 9), hex('#45682a')], [(() => { const g = jitter(new THREE.IcosahedronGeometry(.7, 1), .25, 2); g.translate(.7, .1, .3); return g; })(), hex('#557a30')]]);
  const bushLo = mergeGeos([[jitter(new THREE.IcosahedronGeometry(1.1, 0), .2, 9), hex('#4a6d2c')]]);
  const rockHi = jitter(new THREE.IcosahedronGeometry(1, 2), .35, 5), rockLo = jitter(new THREE.IcosahedronGeometry(1, 0), .3, 5);
  for (const g of [rockHi, rockLo]) { const t = g.index ? g.toNonIndexed() : g; t.computeVertexNormals(); }

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide, envMapIntensity: .5 });
  const T = Q.trees;
  const place = (n, test) => { const out = []; for (let t = 0; t < n * 30 && out.length < n; t++) { const x = (rnd() - .5) * 2600, z = (rnd() - .5) * 2600, y = sampleH(x, z); if (test(x, y, z, slopeAt(x, z))) out.push([x, y, z]); } return out; };
  const forest = (x, z) => fbm(x / 260 + 20, z / 260, 3);
  const inZone = (x, z) => ZONES.some(zn => Math.hypot(x - zn.x, z - zn.z) < zn.r);
  const toItems = (pts, s0, s1, coll) => pts.map(([x, y, z]) => { e.set((rnd() - .5) * .08, rnd() * 6.28, (rnd() - .5) * .08); q.setFromEuler(e); const s = s0 + rnd() * (s1 - s0); if (coll) colliders.push({ x, z, r: .5 }); return { x, z, m: new THREE.Matrix4().compose(ps.set(x, y - .3, z), q, sc.set(s, s * (.85 + rnd() * .3), s)) }; });
  chunked(pineHi, pineLo, mat, toItems(place(9000 * T, (x, y, z, s) => y > 40 && y < 260 && s < .55 && forest(x, z) > -.05 && !inZone(x, z)), .8, 1.5, true));
  chunked(leafHi, leafLo, mat, toItems(place(5000 * T, (x, y, z, s) => y > 5 && y < 120 && s < .4 && forest(x, z) > -.15 && !inZone(x, z)), .8, 1.5, true));
  chunked(palmHi, palmLo, mat, toItems(place(500 * T, (x, y, z, s) => y > 1.8 && y < 7 && s < .25 && !inZone(x, z)), .8, 1.25, true));
  chunked(bushHi, bushLo, mat, toItems(place(7000 * T, (x, y, z, s) => y > 3 && y < 200 && s < .6 && !inZone(x, z)), .5, 1.8, false), { far: 260 });
  // rocas
  const rmat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, flatShading: true, map: detailTex, envMapIntensity: .6 });
  const rc = [hex('#9a948a'), hex('#837d75'), hex('#a89f92'), hex('#77726c')];
  const rocks = place(2600 * T, (x, y, z, s) => y > -2 && (s > .35 || rnd() < .25) && !inZone(x, z)).map(([x, y, z], i) => { const big = rnd() < .12, s = big ? 5 + rnd() * 9 : .6 + rnd() * 2.6; e.set(rnd() * 3, rnd() * 6, rnd() * 3); q.setFromEuler(e); if (s > 1.2) colliders.push({ x, z, r: s * .8, top: y + s * .4 }); return { x, z, c: rc[i % 4], big, m: new THREE.Matrix4().compose(ps.set(x, y - s * .25, z), q, sc.set(s * (.8 + rnd() * .6), s * (.5 + rnd() * .5), s * (.8 + rnd() * .6))) }; });
  chunked(rockHi, rockLo, rmat, rocks.filter(r => r.big));
  chunked(rockHi, rockLo, rmat, rocks.filter(r => !r.big), { far: 320 });
}

// ---------- pasto en la GPU: rejilla que sigue al jugador, altura leída de una textura ----------
let grassMat;
function makeGrass() {
  // textura con altura (R) y máscara de pasto (G)
  const tex = new Float32Array((N + 1) * (N + 1) * 4);
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const k = i * (N + 1) + j, x = -W / 2 + j * STEP, z = -W / 2 + i * STEP, h = Hgt[k];
    const ok = h > 3.6 && h < 200 && slopeAt(x, z) < .45 && !ZONES.some(zn => zn.flat && Math.hypot(x - zn.x, z - zn.z) < zn.r * .7) ? 1 : 0;
    tex[k * 4] = h; tex[k * 4 + 1] = ok; tex[k * 4 + 2] = fbm(x / 60, z / 60, 2); tex[k * 4 + 3] = 1; }
  const ht = new THREE.DataTexture(tex, N + 1, N + 1, THREE.RGBAFormat, THREE.FloatType); ht.minFilter = ht.magFilter = THREE.NearestFilter; ht.needsUpdate = true;
  // una brizna = 3 hojas cruzadas (9 vértices)
  const base = new THREE.BufferGeometry(), P = [], Y = [];
  for (let b = 0; b < 3; b++) { const a = b / 3 * Math.PI, ca = Math.cos(a) * .05, sa = Math.sin(a) * .05, ox = Math.cos(a * 2.3) * .12, oz = Math.sin(a * 1.7) * .12, h = .32 + b * .07; P.push(ox - ca, 0, oz - sa, ox + ca, 0, oz + sa, ox + .06, h, oz + .02); Y.push(0, 0, 1, 0, 0, 1, 0, 0, 1); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('tip', new THREE.Float32BufferAttribute(Y, 1));
  const n = Q.grass, off = new Float32Array(n * 2), rr = new Float32Array(n * 2); let sd = 7; const lr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { off[i * 2] = lr(); off[i * 2 + 1] = lr(); rr[i * 2] = lr() * 6.283; rr[i * 2 + 1] = .6 + lr() * .9; }
  g.setAttribute('off', new THREE.InstancedBufferAttribute(off, 2)); g.setAttribute('rnd', new THREE.InstancedBufferAttribute(rr, 2)); g.instanceCount = n;
  grassMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uC: { value: new THREE.Vector2() }, uR: { value: Q.grassR }, uT: { value: 0 }, uH: { value: null }, uW: { value: W }, uN: { value: N }, uSun: { value: SUN.clone() }, cBase: { value: hex('#2c4618') }, cTip: { value: hex('#7f9c43') }, cDry: { value: hex('#9a9a4a') } }]),
    vertexShader: `uniform vec2 uC; uniform float uR, uT, uW, uN; uniform vec3 uSun; uniform sampler2D uH; attribute vec2 off, rnd; attribute float tip; varying float vTip, vVar, vLight;
      #include <fog_pars_vertex>
      vec4 tx(vec2 ij){ return texture2D(uH, (ij + .5) / (uN + 1.)); }
      void main(){
        vec2 o = fract(off - uC / (2. * uR)) - .5; vec2 w = uC + o * 2. * uR; float d = length(o) * 2.;
        vec2 g = (w + uW * .5) / uW * uN; vec2 i0 = floor(g), f = g - i0;
        float a = tx(i0).r, b = tx(i0 + vec2(1., 0.)).r, c = tx(i0 + vec2(0., 1.)).r, dd = tx(i0 + vec2(1., 1.)).r;
        float h = (f.x + f.y < 1.) ? a + (b - a) * f.x + (c - a) * f.y : dd + (c - dd) * (1. - f.x) + (b - dd) * (1. - f.y);
        vec4 t0 = tx(floor(g + .5)); float s = t0.g * smoothstep(1., .75, d) * rnd.y; vVar = t0.b;
        float cr = cos(rnd.x), sr = sin(rnd.x); vec3 p = position * s; p.xz = mat2(cr, -sr, sr, cr) * p.xz;
        float sway = (sin(uT * 1.7 + w.x * .21 + w.y * .17) * .5 + sin(uT * 3.3 + w.x * .9) * .15) * tip;
        p.x += sway * .18 * s; p.z += sway * .1 * s;
        vec4 mv = viewMatrix * vec4(w.x + p.x, h + p.y - .03, w.y + p.z, 1.); gl_Position = projectionMatrix * mv; vec4 mvPosition = mv;
        vTip = tip; vLight = .65 + .35 * max(0., uSun.y);
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform vec3 cBase, cTip, cDry; varying float vTip, vVar, vLight;
      #include <fog_pars_fragment>
      void main(){ vec3 col = mix(cBase, mix(cTip, cDry, clamp(vVar * 1.5 + .2, 0., .6)), vTip) * vLight * 1.25; gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
        #include <fog_fragment>
      }` });
  grassMat.uniforms.uH.value = ht;
  grass = new THREE.Mesh(g, grassMat); grass.frustumCulled = false; grass.layers.set(1); scene.add(grass);
}

// ---------- zonas de combate ----------
const ZONES = [
  { name: 'Base militar', x: -380, z: 300, r: 150, flat: true },
  { name: 'Aldea Puerto Viejo', x: 190, z: 380, r: 120, flat: true },
  { name: 'Faro del Este', x: 0, z: 0, r: 40, coast: 'e' },
  { name: 'Muelle Sur', x: 0, z: 0, r: 60, coast: 's' },
  { name: 'Radar de la Cumbre', x: -120, z: -330, r: 45, peak: true },
  { name: 'Búnker del Bosque', x: 420, z: -180, r: 50 },
];
function coastPoint(ang) { let last = 0; for (let r = 200; r < 1600; r += 4) { const x = Math.cos(ang) * r, z = Math.sin(ang) * r; if (sampleH(x, z) < 1) return [Math.cos(ang) * (r - 25), Math.sin(ang) * (r - 25)]; } return [0, 0]; }
function layoutZones() {
  const [fx, fz] = coastPoint(-.1); Object.assign(ZONES[2], { x: fx, z: fz });
  const [mx, mz] = coastPoint(Math.PI / 2 - .25); Object.assign(ZONES[3], { x: mx, z: mz });
  let best = -1e9; for (let i = 0; i < 400; i++) { const x = -120 + (rnd() - .5) * 500, z = -330 + (rnd() - .5) * 500, h = sampleH(x, z); if (h > best) { best = h; ZONES[4].x = x; ZONES[4].z = z; } }
}
function zones() {
  const ZG = new THREE.Group();
  const M = {
    wood: new THREE.MeshStandardMaterial({ map: woodTex, roughness: .85 }),
    conc: new THREE.MeshStandardMaterial({ map: concreteTex, roughness: .9 }),
    bag: new THREE.MeshStandardMaterial({ map: sandbagTex, roughness: 1 }),
    crate: new THREE.MeshStandardMaterial({ map: crateTex, roughness: .8 }),
    roof: new THREE.MeshStandardMaterial({ map: roofTex, roughness: .8 }),
    plaster: new THREE.MeshStandardMaterial({ map: plasterTex, roughness: .9 }),
    metal: new THREE.MeshStandardMaterial({ color: hex('#5c6166'), roughness: .45, metalness: .8 }),
    white: new THREE.MeshStandardMaterial({ color: hex('#f2efe8'), roughness: .6 }),
    red: new THREE.MeshStandardMaterial({ color: hex('#b3322a'), roughness: .5 }),
    glass: new THREE.MeshStandardMaterial({ color: hex('#ffe9a8'), emissive: hex('#ffcf60'), emissiveIntensity: .6, roughness: .1 }),
    tent: new THREE.MeshStandardMaterial({ color: hex('#5b6640'), roughness: 1, side: THREE.DoubleSide }),
  };
  const add = (geo, mat, x, y, z, ry = 0, solid = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; ZG.add(m);
    if (solid) { geo.computeBoundingBox(); const bb = geo.boundingBox; const c = Math.cos(ry), s = Math.sin(ry), hx = (bb.max.x - bb.min.x) / 2, hz = (bb.max.z - bb.min.z) / 2; colliders.push({ x, z, hx, hz, c, s, top: y + bb.max.y, bot: y + bb.min.y }); } return m; };
  const box = (w, h, d) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(w, d) / 3, uv.getY(i) * h / 3); return g; };
  const gy = (x, z) => sampleH(x, z);
  const crates = (x, z, n) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, r = rnd() * 4, cx = x + Math.cos(a) * r, cz = z + Math.sin(a) * r, s = 1.2 + rnd() * .4; add(box(s, s, s), M.crate, cx, gy(cx, cz), cz, rnd() * 3); if (rnd() < .4) add(box(s * .9, s * .9, s * .9), M.crate, cx, gy(cx, cz) + s, cz, rnd() * 3); } };
  const sandbags = (x, z, len, ry) => { const g = box(len, 1.2, 1.1); add(g, M.bag, x, gy(x, z) - .1, z, ry); };
  const tower = (x, z) => { const y = gy(x, z) - .3; for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) add(box(.3, 7.5, .3), M.wood, x + dx, y, z + dz, 0, false); add(box(4.2, .3, 4.2), M.wood, x, y + 7.2, z); for (const [dx, dz, w, d] of [[0, -2, 4.2, .15], [0, 2, 4.2, .15], [-2, 0, .15, 4.2], [2, 0, .15, 4.2]]) add(box(w, 1.1, d), M.wood, x + dx, y + 7.5, z + dz, 0, false); const rf = new THREE.ConeGeometry(3.6, 1.6, 4); rf.rotateY(Math.PI / 4); rf.translate(0, .8, 0); add(rf, M.roof, x, y + 9.6, z, 0, false); for (const [dx, dz] of [[-1.9, -1.9], [1.9, 1.9], [-1.9, 1.9], [1.9, -1.9]]) add(box(.15, 2.4, .15), M.wood, x + dx, y + 7.4, z + dz, 0, false); const lad = box(.8, 7.4, .1); add(lad, M.wood, x, y, z + 2.1, 0, false); colliders.push({ x, z, hx: 2.1, hz: 2.1, c: 1, s: 0, top: y + 7.5, bot: y + 7.2, platform: true }); };
  const house = (x, z, ry, w = 8, d = 6, h = 3.4) => { const y = gy(x, z) - .4; add(box(w, h + .4, d), M.plaster, x, y, z, ry); const rf = new THREE.CylinderGeometry(.01, Math.hypot(w, d) * .5, 0.01, 4, 1); const roof = new THREE.BufferGeometry(); const hw = w / 2 + .4, hd = d / 2 + .4, rh = 1.8; const P = [-hw, 0, -hd, hw, 0, -hd, 0, rh, -hd, 0, 0, 0]; const v = [[-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [-hw, rh, 0], [hw, rh, 0]]; const T = [[0, 4, 5], [0, 5, 1], [2, 5, 4], [2, 4, 3], [0, 3, 4], [1, 5, 2]]; const arr = [], uvs = []; for (const t of T) for (const i of t) { arr.push(...v[i]); uvs.push(v[i][0] / 2, (v[i][1] + v[i][2]) / 2); } roof.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); roof.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); roof.computeVertexNormals(); add(roof, M.roof, x, y + h + .4, z, ry, false); };
  const bunker = (x, z, ry) => { const y = gy(x, z) - .8; add(box(9, 3.2, 7), M.conc, x, y, z, ry); add(box(9.6, .5, 7.6), M.conc, x, y + 3.2, z, ry); const slit = box(6, .35, .2); const m = add(slit, new THREE.MeshBasicMaterial({ color: 0x0a0a0a }), x + Math.sin(ry) * 3.55, y + 2.1, z + Math.cos(ry) * 3.55, ry, false); };
  const tent = (x, z, ry) => { const g = new THREE.CylinderGeometry(.01, 3.2, 2.6, 4, 1, true); g.rotateY(Math.PI / 4); g.scale(1.3, 1, 1); g.translate(0, 1.3, 0); add(g, M.tent, x, gy(x, z), z, ry); };

  // Base militar
  { const Z = ZONES[0]; const fence = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.floor(l / 3); for (let i = 0; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; add(box(.12, 2.6, .12), M.metal, x, gy(x, z), z, 0, false); } const mx = (ax + bx) / 2, mz = (az + bz) / 2, ry = Math.atan2(bx - ax, bz - az) + Math.PI / 2; const g = box(l, 2.2, .05); add(g, new THREE.MeshStandardMaterial({ color: hex('#6a6f72'), metalness: .7, roughness: .5, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }), mx, gy(mx, mz) + .2, mz, ry); };
    const s = 95; const cs = [[-s, -s], [s, -s], [s, s], [-s, s]]; for (let i = 0; i < 4; i++) { const [ax, az] = cs[i], [bx, bz] = cs[(i + 1) % 4]; if (i === 2) { fence(Z.x + ax, Z.z + az, Z.x + ax * .2 + bx * .8 - 14, Z.z + bz); } else fence(Z.x + ax, Z.z + az, Z.x + bx, Z.z + bz); }
    for (const [dx, dz] of cs) tower(Z.x + dx * .92, Z.z + dz * .92);
    for (let i = 0; i < 3; i++) add(box(24, 6, 12), M.conc, Z.x - 40 + i * 36, gy(Z.x - 40 + i * 36, Z.z - 45) - .5, Z.z - 45);
    add(new THREE.CylinderGeometry(6, 6, 9, 24), M.metal, Z.x + 55, gy(Z.x + 55, Z.z + 30) + 4.5, Z.z + 30);
    for (let i = 0; i < 6; i++) tent(Z.x - 50 + (i % 3) * 14, Z.z + 20 + Math.floor(i / 3) * 14, 0);
    for (let i = 0; i < 8; i++) sandbags(Z.x - 70 + rnd() * 140, Z.z - 20 + rnd() * 90, 5 + rnd() * 5, rnd() * 3);
    crates(Z.x + 10, Z.z + 10, 14); crates(Z.x - 20, Z.z + 60, 8);
    // helipuerto
    const hp = new THREE.Mesh(new THREE.CircleGeometry(11, 40), new THREE.MeshStandardMaterial({ color: hex('#4b4b4b'), roughness: .8 })); hp.rotation.x = -Math.PI / 2; hp.position.set(Z.x + 50, gy(Z.x + 50, Z.z - 5) + .08, Z.z - 5); hp.receiveShadow = true; scene.add(hp);
    const hM = new THREE.Mesh(new THREE.RingGeometry(8.6, 9.4, 40), M.white); hM.rotation.x = -Math.PI / 2; hM.position.copy(hp.position).y += .02; scene.add(hM);
    for (const [w, d, ox] of [[1, 7, -2.2], [1, 7, 2.2], [3.4, 1, 0]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M.white); b.rotation.x = -Math.PI / 2; b.position.set(hp.position.x + ox, hp.position.y + .03, hp.position.z); scene.add(b); }
  }
  // Aldea
  { const Z = ZONES[1]; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + rnd() * .3, r = 35 + rnd() * 55, x = Z.x + Math.cos(a) * r, z = Z.z + Math.sin(a) * r; house(x, z, a + Math.PI / 2, 7 + rnd() * 4, 5 + rnd() * 3, 3 + rnd() * 1.5); }
    const ch = add(box(10, 7, 16), M.plaster, Z.x, gy(Z.x, Z.z) - .4, Z.z, .3); add(box(4, 15, 4), M.plaster, Z.x + Math.sin(.3) * 9, gy(Z.x, Z.z) - .4, Z.z + Math.cos(.3) * 9, .3);
    const well = new THREE.CylinderGeometry(1.4, 1.5, 1, 16); add(well, M.conc, Z.x + 22, gy(Z.x + 22, Z.z + 8) + .5, Z.z + 8);
    crates(Z.x - 15, Z.z + 25, 6); for (let i = 0; i < 4; i++) sandbags(Z.x - 30 + rnd() * 60, Z.z - 30 + rnd() * 60, 5, rnd() * 3); }
  // Faro
  { const Z = ZONES[2]; const y = gy(Z.x, Z.z) - .5; for (let i = 0; i < 6; i++) add(new THREE.CylinderGeometry(3 - i * .25, 3.2 - i * .25, 4, 24), i % 2 ? M.red : M.white, Z.x, y + i * 4 + 2, Z.z, 0, i === 0); add(new THREE.CylinderGeometry(1.7, 1.7, 2.6, 16), M.glass, Z.x, y + 25.3, Z.z, 0, false); add(new THREE.ConeGeometry(2.2, 2, 16), M.red, Z.x, y + 27.6, Z.z, 0, false); house(Z.x - 14, Z.z + 8, .4, 8, 6); tower(Z.x + 15, Z.z - 12); }
  // Muelle
  { const Z = ZONES[3]; const ang = Math.atan2(Z.z, Z.x); const dx = Math.cos(ang), dz = Math.sin(ang); for (let i = 0; i < 18; i++) { const x = Z.x + dx * (i * 4 + 10), z = Z.z + dz * (i * 4 + 10); add(box(4.2, .35, 6), M.wood, x, 1.1, z, -ang + Math.PI / 2); add(new THREE.CylinderGeometry(.2, .2, 6, 8), M.wood, x + dz * 3, -2, z - dx * 3, 0, false); add(new THREE.CylinderGeometry(.2, .2, 6, 8), M.wood, x - dz * 3, -2, z + dx * 3, 0, false); colliders.push({ x, z, hx: 2.1, hz: 3, c: Math.cos(-ang + Math.PI / 2), s: Math.sin(-ang + Math.PI / 2), top: 1.45, bot: 1.1, platform: true }); }
    crates(Z.x + dx * 60, Z.z + dz * 60, 6); add(box(14, 5, 9), M.wood, Z.x - dz * 18, gy(Z.x - dz * 18, Z.z + dx * 18) - .4, Z.z + dx * 18, -ang); }
  // Radar
  { const Z = ZONES[4]; const y = gy(Z.x, Z.z) - .5; add(box(10, 4, 8), M.conc, Z.x, y, Z.z); add(new THREE.CylinderGeometry(.4, .6, 14, 10), M.metal, Z.x + 8, y, Z.z, 0, false).position.y = y + 7; const dish = new THREE.SphereGeometry(4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 3); const dm = add(dish, M.white, Z.x + 8, y + 16, Z.z, 0, false); dm.rotation.x = -1.1; tower(Z.x - 12, Z.z + 10); sandbags(Z.x + 2, Z.z + 10, 8, .3); }
  // Búnker
  { const Z = ZONES[5]; bunker(Z.x, Z.z, .5); bunker(Z.x + 26, Z.z + 14, -.4); for (let i = 0; i < 5; i++) sandbags(Z.x - 15 + rnd() * 50, Z.z - 10 + rnd() * 40, 6, rnd() * 3); crates(Z.x + 12, Z.z - 10, 7); tower(Z.x - 18, Z.z + 22); }

  mergeGroup(ZG);
  for (const Z of ZONES) { const s = label(Z.name); s.position.set(Z.x, sampleH(Z.x, Z.z) + 40, Z.z); scene.add(s); labels.push(s); }
}
function mergeGroup(group) { // une todas las piezas que comparten material en una sola malla
  group.updateMatrixWorld(true); const by = new Map();
  group.traverse(o => { if (!o.isMesh) return; (by.get(o.material) || by.set(o.material, []).get(o.material)).push(o); });
  for (const [mat, list] of by) {
    const P = [], Nn = [], U = [];
    for (const o of list) { let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld); if (!g.attributes.normal) g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); Nn.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m);
  }
}
function label(text) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), fs = 48; g.font = `800 ${fs}px Inter, sans-serif`; const w = Math.ceil(g.measureText(text).width) + 40; c.width = w; c.height = fs + 28;
  g.font = `800 ${fs}px Inter, sans-serif`; g.fillStyle = 'rgba(43,32,25,.78)'; g.beginPath(); const r = 14; g.moveTo(r, 0); g.arcTo(w, 0, w, c.height, r); g.arcTo(w, c.height, 0, c.height, r); g.arcTo(0, c.height, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill();
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(text, 20, c.height / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, transparent: true, fog: false })); s.scale.set(w * .12, c.height * .12, 1); s.renderOrder = 5; return s;
}

// ---------- nubes ----------
function makeClouds() {
  const tex = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 40; i++) { const x = 60 + Math.random() * 136, y = 90 + Math.random() * 70, r = 20 + Math.random() * 40; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } for (let i = 0; i < 18; i++) { const x = 60 + Math.random() * 136, y = 140 + Math.random() * 30, r = 18 + Math.random() * 30; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(200,208,220,.18)'); gr.addColorStop(1, 'rgba(200,208,220,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  for (let k = 0; k < 34; k++) { const cx = (rnd() - .5) * 14000, cz = (rnd() - .5) * 14000, cy = 900 + rnd() * 500, n = 2 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: .9, fog: false })); const w = 500 + rnd() * 700; s.scale.set(w, w * .55, 1); s.position.set(cx + (rnd() - .5) * 700, cy + (rnd() - .5) * 120, cz + (rnd() - .5) * 400); scene.add(s); clouds.push(s); } }
}

// ---------- colisiones ----------
const CG = 16, cgrid = new Map();
function buildColliderGrid() {
  for (const o of colliders) { const r = o.r !== undefined ? o.r + .5 : Math.hypot(o.hx, o.hz) + .5;
    for (let gx = Math.floor((o.x - r) / CG); gx <= Math.floor((o.x + r) / CG); gx++) for (let gz = Math.floor((o.z - r) / CG); gz <= Math.floor((o.z + r) / CG); gz++) { const k = gx * 100000 + gz; (cgrid.get(k) || cgrid.set(k, []).get(k)).push(o); } }
}
const near = (x, z) => cgrid.get(Math.floor(x / CG) * 100000 + Math.floor(z / CG)) || [];
function collide(p, feet) {
  for (const o of near(p.x, p.z)) {
    if (o.r !== undefined) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), r = o.r + .4; if (d < r && d > 1e-4 && (o.top === undefined || feet < o.top - .3)) { p.x = o.x + dx / d * r; p.z = o.z + dz / d * r; } continue; }
    if (feet >= o.top - .35 || feet + 1.8 < o.bot) continue;
    const lx = (p.x - o.x) * o.c - (p.z - o.z) * o.s, lz = (p.x - o.x) * o.s + (p.z - o.z) * o.c, hx = o.hx + .4, hz = o.hz + .4;
    if (Math.abs(lx) < hx && Math.abs(lz) < hz) { let nx = lx, nz = lz; if (hx - Math.abs(lx) < hz - Math.abs(lz)) nx = Math.sign(lx) * hx; else nz = Math.sign(lz) * hz; p.x = o.x + nx * o.c + nz * o.s; p.z = o.z - nx * o.s + nz * o.c; }
  }
}
function floorAt(x, z, feet) {
  let f = Math.max(sampleH(x, z), -1.3);
  for (const o of near(x, z)) { if (o.hx === undefined) continue; const lx = (x - o.x) * o.c - (z - o.z) * o.s, lz = (x - o.x) * o.s + (z - o.z) * o.c; if (Math.abs(lx) < o.hx && Math.abs(lz) < o.hz && feet >= o.top - .4 && o.top > f) f = o.top; }
  return f;
}

// ---------- minimapa ----------
function makeMinimap() {
  const S = 600, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), im = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const wx = (x / S - .5) * W, wz = (y / S - .5) * W, h = sampleH(wx, wz), sl = slopeAt(wx, wz); let col;
    if (h < 0) { const d = Math.min(1, -h / 50); col = [60 - d * 30, 140 - d * 60, 175 - d * 50]; } else if (h < 3.5) col = [222, 205, 160]; else if (h > 280) col = [235, 238, 240]; else if (sl > .5 || h > 170) col = [125, 120, 112]; else { const f = fbm(wx / 260 + 20, wz / 260, 3) > .05; col = f ? [62, 94, 44] : [104, 138, 66]; }
    const shade = 1 + (sampleH(wx - 6, wz - 6) - h) * .03; const i = (y * S + x) * 4; im.data[i] = col[0] * shade; im.data[i + 1] = col[1] * shade; im.data[i + 2] = col[2] * shade; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); g.font = '800 15px Inter, sans-serif'; g.textAlign = 'center';
  for (const Z of ZONES) { const x = (Z.x / W + .5) * S, y = (Z.z / W + .5) * S; g.fillStyle = '#c8643c'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); const w = g.measureText(Z.name).width + 10; g.fillStyle = 'rgba(43,32,25,.85)'; g.fillRect(x - w / 2, y - 28, w, 20); g.fillStyle = '#fff'; g.fillText(Z.name, x, y - 13); }
  mapImg = c;
}
const mapC = $('map'), mg = mapC.getContext('2d'); let bigMap = false;
function drawMap() {
  const Wd = bigMap ? 720 : 300; if (mapC.width !== Wd) { mapC.width = mapC.height = Wd; } const k = mapImg.width / W;
  mg.fillStyle = '#1d4c6a'; mg.fillRect(0, 0, Wd, Wd); mg.save(); mg.translate(Wd / 2, Wd / 2);
  if (bigMap) { const z = Wd / mapImg.width; mg.scale(z, z); mg.drawImage(mapImg, -mapImg.width / 2, -mapImg.height / 2); mg.restore(); mg.save(); mg.translate(Wd / 2 + player.x * k * Wd / mapImg.width, Wd / 2 + player.z * k * Wd / mapImg.width); mg.rotate(-player.yaw); }
  else { mg.rotate(player.yaw); mg.scale(2.4, 2.4); mg.drawImage(mapImg, -(player.x + W / 2) * k, -(player.z + W / 2) * k); mg.restore(); mg.save(); mg.translate(Wd / 2, Wd / 2); }
  mg.fillStyle = '#ffd24a'; mg.strokeStyle = '#2b2019'; mg.lineWidth = 3; mg.beginPath(); mg.moveTo(0, -14); mg.lineTo(10, 10); mg.lineTo(0, 5); mg.lineTo(-10, 10); mg.closePath(); mg.fill(); mg.stroke(); mg.restore();
}
const DIRS = ['N', '·', 'NE', '·', 'E', '·', 'SE', '·', 'S', '·', 'SO', '·', 'O', '·', 'NO', '·'];
$('strip').innerHTML = Array(3).fill(DIRS.map(d => `<span>${d}</span>`).join('')).join('');
function drawCompass() { const deg = ((-player.yaw * 180 / Math.PI) % 360 + 360) % 360; const w = $('compass').clientWidth; $('strip').style.transform = `translateX(${w / 2 - 640 - deg / 22.5 * 40 - 20}px)`; }

// ---------- controles ----------
const keys = {}; let run = false, locked = false, joy = { x: 0, y: 0 };
addEventListener('keydown', e => { keys[e.code] = true; if (e.code === 'KeyV') toggleFly(); if (e.code === 'KeyM') { bigMap = !bigMap; mapC.classList.toggle('big', bigMap); } if (e.code === 'Space') e.preventDefault(); if (e.code === 'KeyT') cycleView(); });
const VIEWS = [400, 700, 1000, 1500, 2500]; function cycleView() { const i = VIEWS.indexOf(VIEW); setView(VIEWS[(i + 1) % VIEWS.length]); }
addEventListener('keyup', e => keys[e.code] = false);
function toggleFly() { fly = !fly; $('bFly').classList.toggle('on', fly); if (fly) { player.y = Math.max(player.y, sampleH(player.x, player.z) + 120); player.pitch = -.5; } else player.vy = 0; }
function lock() { if (isTouch || !renderer) return; try { const p = renderer.domElement.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
document.addEventListener('pointerlockchange', () => { locked = !!renderer && document.pointerLockElement === renderer.domElement; $('tip').style.display = locked ? 'none' : ''; });
addEventListener('mousemove', e => { if (!locked) return; player.yaw -= e.movementX * .0022; player.pitch = Math.max(-1.55, Math.min(1.55, player.pitch - e.movementY * .0022)); player.yaw = (player.yaw + Math.PI * 4) % (Math.PI * 2); });
const stick = $('stick'), knob = $('knob'); let stickId = null, lookId = null, lx = 0, ly = 0;
stick.addEventListener('touchstart', e => { e.preventDefault(); stickId = e.changedTouches[0].identifier; }, { passive: false });
addEventListener('touchmove', e => { for (const t of e.changedTouches) {
  if (t.identifier === stickId) { const r = stick.getBoundingClientRect(); let dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2); const l = Math.hypot(dx, dy), m = 55; if (l > m) { dx *= m / l; dy *= m / l; } joy.x = dx / m; joy.y = dy / m; knob.style.transform = `translate(${dx}px,${dy}px)`; }
  else if (t.identifier === lookId) { player.yaw -= (t.clientX - lx) * .005; player.pitch = Math.max(-1.55, Math.min(1.55, player.pitch - (t.clientY - ly) * .005)); lx = t.clientX; ly = t.clientY; } } }, { passive: false });
addEventListener('touchend', e => { for (const t of e.changedTouches) { if (t.identifier === stickId) { stickId = null; joy.x = joy.y = 0; knob.style.transform = ''; } if (t.identifier === lookId) lookId = null; } });
$('bRun').addEventListener('click', () => { run = !run; $('bRun').classList.toggle('on', run); });
const jump = () => { keys.Space = true; setTimeout(() => keys.Space = false, 120); };
$('bJump').addEventListener('touchstart', e => { e.preventDefault(); jump(); }, { passive: false }); $('bJump').addEventListener('click', jump);
$('bFly').addEventListener('click', toggleFly); $('vista').addEventListener('click', cycleView);
mapC.addEventListener('click', () => { bigMap = !bigMap; mapC.classList.toggle('big', bigMap); });

// ---------- simulación ----------
function step(dt) {
  let f = 0, s = 0; if (keys.KeyW || keys.ArrowUp) f++; if (keys.KeyS || keys.ArrowDown) f--; if (keys.KeyD) s++; if (keys.KeyA) s--;
  if (keys.ArrowLeft || keys.KeyQ) player.yaw += dt * 2.2; if (keys.ArrowRight || keys.KeyE) player.yaw -= dt * 2.2;
  f -= joy.y; s += joy.x; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; }
  const sprint = run || keys.ShiftLeft || keys.ShiftRight, feet = player.y - 1.7, swim = !fly && sampleH(player.x, player.z) < -1.2 && feet < .2;
  const sp = fly ? (sprint ? 160 : 60) : swim ? 2.6 : sprint ? 8.5 : 4.3;
  const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
  const p = { x: player.x + (-sy * f + cy * s) * sp * dt, z: player.z + (-cy * f - sy * s) * sp * dt };
  if (fly) { if (keys.Space) player.y += sp * dt; if (keys.KeyC || keys.ControlLeft) player.y -= sp * dt; player.y = Math.max(sampleH(p.x, p.z) + 4, Math.min(2500, player.y)); }
  else {
    collide(p, feet); const sl = slopeAt(p.x, p.z), nh = sampleH(p.x, p.z);
    if (sl > 1.1 && nh > feet + .25) { p.x = player.x; p.z = player.z; } // pendientes muy empinadas
    const fl = floorAt(p.x, p.z, feet);
    if (keys.Space && player.ground) { player.vy = 5.4; player.ground = false; }
    player.vy -= 15 * dt; let ny = player.y + player.vy * dt;
    if (ny - 1.7 <= fl) { ny = fl + 1.7; player.vy = 0; player.ground = true; }
    if (swim || fl <= -1.2) { ny = Math.max(ny, .25 + 1.45); if (player.vy < 0 && ny <= 1.71) { player.vy = 0; player.ground = true; } }
    player.y = ny;
  }
  const lim = 2400; player.x = Math.max(-lim, Math.min(lim, p.x)); player.z = Math.max(-lim, Math.min(lim, p.z));
}
const clock = new THREE.Clock(); let t = 0, fpsN = 0, fpsT = 0, mapT = 0, chunkT = 0, lastSig = '', adapt = 0, curPr = 1, shadowAt = { x: 1e9, y: 0, z: 0 };
function frame() {
  const dt = Math.min(clock.getDelta(), .05); t += dt;
  step(dt);
  camera.position.set(player.x, player.y + (player.ground && !fly ? Math.sin(t * 9) * .02 * Math.min(1, Math.hypot(joy.x, joy.y) + (keys.KeyW || keys.KeyS ? 1 : 0)) : 0), player.z);
  camera.rotation.set(player.pitch, player.yaw, 0);
  // sombras: la luz se mueve en pasos de 4 m y el mapa de sombras solo se recalcula al cambiar
  const sx = Math.round(player.x / 4) * 4, sz = Math.round(player.z / 4) * 4, sy = Math.round(player.y / 4) * 4;
  if (sx !== shadowAt.x || sz !== shadowAt.z || sy !== shadowAt.y) { shadowAt = { x: sx, y: sy, z: sz }; dl.position.set(sx + SUN.x * 400, sy + SUN.y * 400, sz + SUN.z * 400); dl.target.position.set(sx, sy, sz); dl.target.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; }
  chunkT -= dt; if (chunkT < 0) { chunkT = .15; const sig = updateChunks(1); if (sig !== lastSig) { lastSig = sig; renderer.shadowMap.needsUpdate = true; } $('carga').textContent = pending ? 'Cargando sectores… ' + pending : ''; }
  water.material.uniforms.time.value = t * .6;
  grassMat.uniforms.uT.value = t; grassMat.uniforms.uC.value.set(player.x, player.z); grass.visible = !fly || player.y - sampleH(player.x, player.z) < 60;
  for (const c of clouds) { c.position.x += dt * 6; if (c.position.x > 7500) c.position.x = -7500; }
  for (const s of labels) { const d = Math.hypot(s.position.x - player.x, s.position.z - player.z); s.visible = d > 60 && d < 1800; }
  fpsN++; fpsT += dt; if (fpsT > .5) { const fps = fpsN / fpsT; $('fps').textContent = Math.round(fps) + ' fps · res ' + Math.round(curPr / Q.pr * 100) + '%'; fpsN = fpsT = 0;
    // resolución dinámica: baja si hay tirones, sube si sobra rendimiento
    if (++adapt > 2) { let np = curPr; if (fps < 50) np = Math.max(Q.minPr, curPr * .85); else if (fps > 58) np = Math.min(Q.pr, curPr * 1.07); if (Math.abs(np - curPr) > .02) { curPr = np; renderer.setPixelRatio(curPr); renderer.setSize(innerWidth, innerHeight); } }
    $('alt').textContent = Math.round(player.y - 1.7);
    let zn = 'Isla', bd = 1e9; for (const Z of ZONES) { const d = Math.hypot(Z.x - player.x, Z.z - player.z); if (d < bd) { bd = d; zn = d < Z.r + 60 ? Z.name : sampleH(player.x, player.z) < 0 ? 'Mar' : sampleH(player.x, player.z) > 200 ? 'Montaña' : sampleH(player.x, player.z) < 4 ? 'Playa' : 'Bosque'; } } $('zone').textContent = zn; }
  mapT -= dt; if (mapT < 0) { mapT = .05; drawMap(); drawCompass(); }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
addEventListener('resize', () => { if (!renderer) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// ---------- inicio ----------
const prog = (p, msg) => new Promise(r => { $('bar').firstChild.style.width = p + '%'; $('load').textContent = msg; setTimeout(r, 20); });
let built = false;
$('load').textContent = 'Elige la calidad y entra.'; $('start').disabled = false;
$('start').addEventListener('click', async () => {
  if (built) return; built = true; $('start').disabled = true; $('q').disabled = true;
  try { await build(prog); } catch (e) { $('load').textContent = 'Error: ' + e.message; console.error(e); return; }
  $('intro').style.display = 'none'; $('hud').style.display = 'block'; if (isTouch) $('touch').style.display = 'block';
  renderer.domElement.addEventListener('click', lock); lock();
  requestAnimationFrame(frame);
});
window.__dbg = { get player() { return player; }, get renderer() { return renderer; }, sampleH, ZONES, toggleFly };
}
