{
// Jordán Sexta Etapa 3D — andresc_productions
// Datos: © colaboradores de OpenStreetMap (ODbL). x = este, z = sur, metros.
const $ = id => document.getElementById(id);
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (isTouch) document.body.classList.add('touch');

// ---------- utilidades ----------
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hex = c => new THREE.Color(c).convertSRGBToLinear();
const raw = c => new THREE.Color(c);
function area(p){let a=0;for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];a+=q[0]*r[1]-r[0]*q[1]}return a/2}
function inPoly(x,z,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function tri(p){ // triangulación de polígono simple
  const v=p.map(q=>new THREE.Vector2(q[0],q[1]));
  try{return THREE.ShapeUtils.triangulateShape(v,[])}catch(e){return[]}
}

// ---------- escena ----------
const renderer = new THREE.WebGLRenderer({antialias:!isTouch, logarithmicDepthBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch?1.5:2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.domElement.className = 'gl';
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(hex(0xc7d9e8), 250, 2600);
const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.3, 9000);
camera.rotation.order = 'YXZ';

// cielo con degradado
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite:false, fog:false,
  uniforms:{top:{value:raw(0x3f7fc4)},mid:{value:raw(0x9cc4e8)},bot:{value:raw(0xd9e6ee)}},
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,mid,bot;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(mid,top,pow(clamp(h,0.,1.),.55)):mix(mid,bot,clamp(-h*4.,0.,1.));gl_FragColor=vec4(c,1.);}'
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(8000, 32, 16), skyMat);
scene.add(sky);

// sol (Ibagué está casi en el ecuador: sol alto)
const sunDir = new THREE.Vector3(-0.45, 0.78, 0.35).normalize();
const sunTex = (()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,240,1)');r.addColorStop(.18,'rgba(255,250,220,1)');r.addColorStop(.3,'rgba(255,230,170,.45)');r.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const sun = new THREE.Sprite(new THREE.SpriteMaterial({map:sunTex, fog:false, depthWrite:false, transparent:true}));
sun.scale.set(900,900,1);
scene.add(sun);

scene.add(new THREE.HemisphereLight(hex(0xcfe3f7), hex(0x6d6450), 0.8));
const dl = new THREE.DirectionalLight(hex(0xfff1dc), 1.7);
dl.castShadow = true;
dl.shadow.mapSize.set(isTouch?1024:2048, isTouch?1024:2048);
const S = 90; Object.assign(dl.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:600});
dl.shadow.bias = -0.0006; dl.shadow.normalBias = 0.4;
scene.add(dl, dl.target);

// ---------- texturas ----------
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.encoding=THREE.sRGBEncoding;if(rep)t.repeat.set(rep,rep);return t}
// fachada: un módulo de 3 m × 3 m (un piso) con ventana, marco y losa
const wallTex = canvasTex(128,128,(g,w,h)=>{
  g.fillStyle='#fff';g.fillRect(0,0,w,h);
  for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
  g.fillStyle='#bdb6ab';g.fillRect(0,0,w,8);            // losa / viga
  g.fillStyle='#d8d2c8';g.fillRect(28,30,72,58);          // marco
  g.fillStyle='#3d4a52';g.fillRect(33,35,62,48);          // vidrio
  g.fillStyle='#55656e';g.fillRect(33,35,62,14);
  g.strokeStyle='#2a2a2a';g.lineWidth=3;g.beginPath();for(let x=45;x<95;x+=16){g.moveTo(x,35);g.lineTo(x,83)}g.stroke(); // reja
  g.fillStyle='#cfc8bd';g.fillRect(24,88,80,6);           // alféizar
});
const roofTex = canvasTex(64,64,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,64,64);for(let i=0;i<300;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.12})`;g.fillRect(Math.random()*64,Math.random()*64,3,3)}});
const groundTex = canvasTex(256,256,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<3000;i++){const v=Math.random();g.fillStyle=`rgba(${v>.5?40:255},${v>.5?50:255},${v>.5?20:230},${Math.random()*.12})`;g.fillRect(Math.random()*256,Math.random()*256,3,3)}});
const asphaltTex = canvasTex(128,128,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);for(let i=0;i<2500;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.18})`;g.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}});

// ---------- materiales ----------
const M = {
  wall: new THREE.MeshLambertMaterial({map:wallTex, vertexColors:true}),
  roof: new THREE.MeshLambertMaterial({map:roofTex, vertexColors:true}),
  flat: new THREE.MeshLambertMaterial({map:groundTex, vertexColors:true}),
  road: new THREE.MeshLambertMaterial({map:asphaltTex, vertexColors:true}),
};

// colores típicos de fachadas en Ibagué
const WALL = ['#f1ece2','#efe6d2','#e8d6b0','#e9bf98','#b8643f','#a9583a','#eed27c','#b7cfdb','#b5cfa2','#e4b2a6','#c9c3b8','#f3f0ea','#d98f5f','#9db8c9'].map(hex);
const ROOF = ['#8e8983','#7d7872','#9a5236','#8f4e35','#8c8c88','#a65c3e'].map(hex);

// ---------- constructor de geometría ----------
class GB { // acumula triángulos no indexados
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[]}
  v(x,y,z,nx,ny,nz,u,w,col){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.u.push(u,w);this.c.push(col.r,col.g,col.b)}
  mesh(mat,shadow=true){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
    g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.castShadow=shadow;m.receiveShadow=true;return m;
  }
}
function flatPoly(gb,p,y,col,uvScale){
  for(const t of tri(p)){
    let [a,b,c]=t.map(i=>p[i]);
    if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)[b,c]=[c,b]; // cara hacia arriba
    for(const q of [a,b,c])gb.v(q[0],y,q[1],0,1,0,q[0]/uvScale,q[1]/uvScale,col);
  }
}
function ribbon(gb,pts,w,y,col){ // franja a lo largo de una polilínea
  const n=pts.length,L=[],R=[];
  for(let i=0;i<n;i++){
    const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];
    let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
    let nx=-dz,nz=dx,s=w/2;
    if(i>0&&i<n-1){ // inglete limitado
      const p0=pts[i-1],p1=pts[i];let ex=p1[0]-p0[0],ez=p1[1]-p0[1];const el=Math.hypot(ex,ez)||1;
      const cos=Math.abs((-ez/el)*nx+(ex/el)*nz);s=w/2/Math.max(cos,.5);
    }
    L.push([pts[i][0]+nx*s,pts[i][1]+nz*s]);R.push([pts[i][0]-nx*s,pts[i][1]-nz*s]);
  }
  let d=0;
  for(let i=0;i<n-1;i++){
    const sl=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);
    const u0=d/6,u1=(d+sl)/6;d+=sl;
    const q=[[L[i],0,u0],[R[i],w/6,u0],[R[i+1],w/6,u1],[L[i],0,u0],[R[i+1],w/6,u1],[L[i+1],0,u1]];
    // asegurar cara hacia arriba
    const a=q[0][0],b=q[1][0],c=q[2][0];
    if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0){[q[1],q[2]]=[q[2],q[1]];[q[4],q[5]]=[q[5],q[4]]}
    for(const [pp,uu,vv] of q)gb.v(pp[0],y,pp[1],0,1,0,uu,vv,col);
  }
}

// ---------- mundo ----------
let D, buildings=[], grid=new Map(), roadsNamed=[], player={x:0,y:1.7,z:0,vy:0,yaw:Math.PI,pitch:0,ground:true}, fly=false;
const GC=25; const gk=(x,z)=>Math.floor(x/GC)+','+Math.floor(z/GC);

function build(){
  // suelo
  const half=Math.max(D.size[0],D.size[1])/2+60;
  const gTex=groundTex.clone();gTex.needsUpdate=true;gTex.repeat.set(400,400);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),new THREE.MeshLambertMaterial({color:hex(0x7f8a5a),map:gTex}));
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

  // áreas
  const AC={res:['#8e8878',.02],com:['#8a857c',.03],grass:['#7c9b52',.05],park:['#6c9a46',.07],wood:['#4f7a34',.08],park_lot:['#6f6b66',.09],pitch:['#4b8a3b',.11],pool:['#3ea3cf',.13]};
  const ga=new GB();
  const treeSpots=[];
  for(const [k,p,name] of D.a){
    const [c,y]=AC[k]||AC.res;flatPoly(ga,p,y,hex(c),12);
    if(k==='park'||k==='wood'||k==='grass'){
      // árboles dentro de parques y zonas verdes
      let minx=1e9,maxx=-1e9,minz=1e9,maxz=-1e9;for(const q of p){minx=Math.min(minx,q[0]);maxx=Math.max(maxx,q[0]);minz=Math.min(minz,q[1]);maxz=Math.max(maxz,q[1])}
      const ar=Math.abs(area(p)),dens=k==='wood'?1/90:k==='park'?1/260:1/500,cnt=Math.min(120,Math.round(ar*dens));
      for(let i=0,t=0;i<cnt&&t<cnt*6;t++){const x=minx+rnd()*(maxx-minx),z=minz+rnd()*(maxz-minz);if(inPoly(x,z,p)){treeSpots.push([x,z]);i++}}
    }
    if(k==='pitch'){ // líneas de la cancha (borde blanco)
      const gl=new GB();const loop=p.concat([p[0]]);ribbon(gl,loop,.25,y+.01,hex('#f2f2f2'));scene.add(gl.mesh(M.road,false));
    }
  }
  const am=ga.mesh(M.flat,false);scene.add(am);

  // vías: andén + calzada + línea central
  const ORDER={foot:1,path:1,step:1,cycl:1,pede:2,serv:3,resi:4,uncl:4,tert:5,seco:6,prim:7,wate:0};
  const gr=new GB(),gs=new GB(),gm=new GB();
  const asph=hex('#4a4c4f'),asph2=hex('#56585a'),walk=hex('#bfb8ab'),dirt=hex('#a68e6a'),water=hex('#4d8aa3'),curb=hex('#cfc9be'),yel=hex('#e8c33c');
  for(const [p,w,t,name] of D.r){
    const o=ORDER[t]??3,y=.15+o*.012;
    if(t==='wate'){ribbon(gr,p,w,.14,water);continue}
    if(t==='foot'||t==='step'||t==='pede'||t==='cycl'){ribbon(gr,p,w,y,walk);continue}
    if(t==='path'){ribbon(gr,p,w,y,dirt);continue}
    if(o>=4)ribbon(gs,p,w+3.2,.135,curb); // andenes
    ribbon(gr,p,w,y,o>=5?asph:asph2);
    if(o>=5)ribbon(gm,p,.22,y+.01,yel);
    if(name)roadsNamed.push([p,name,w]);
  }
  scene.add(gs.mesh(M.flat,false),gr.mesh(M.road,false),gm.mesh(M.road,false));

  // edificaciones
  const gw=new GB(),gt=new GB();
  for(const [p0,L,bt,r] of D.b){
    let p=p0.slice();if(area(p)<0)p.reverse();
    if(Math.abs(area(p))<6)continue;
    const fh=bt==='apar'?2.9:3.0,h=L*fh+(bt==='roof'?0:.6);
    const col=WALL[r%WALL.length],rc=ROOF[(r>>3)%ROOF.length];
    const shade=.9+(r%7)*.025;const wc=col.clone().multiplyScalar(shade);
    let u=0;
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.05)continue;
      const nx=dz/l,nz=-dx/l,u0=u/3.2,u1=(u+l)/3.2,v1=h/fh;u+=l;
      const A0=[a[0],0,a[1],u0,0],A1=[a[0],h,a[1],u0,v1],B0=[b[0],0,b[1],u1,0],B1=[b[0],h,b[1],u1,v1];
      for(const q of [A0,A1,B1,A0,B1,B0])gw.v(q[0],q[1],q[2],nx,0,nz,q[3],q[4],wc);
    }
    flatPoly(gt,p,h,rc,4);
    // colisión
    let minx=1e9,maxx=-1e9,minz=1e9,maxz=-1e9;for(const q of p){minx=Math.min(minx,q[0]);maxx=Math.max(maxx,q[0]);minz=Math.min(minz,q[1]);maxz=Math.max(maxz,q[1])}
    const id=buildings.length;buildings.push({p,h});
    for(let gx=Math.floor(minx/GC);gx<=Math.floor(maxx/GC);gx++)for(let gz=Math.floor(minz/GC);gz<=Math.floor(maxz/GC);gz++){const k=gx+','+gz;(grid.get(k)||grid.set(k,[]).get(k)).push(id)}
  }
  scene.add(gw.mesh(M.wall),gt.mesh(M.roof));

  // árboles: los del mapa + parques + a lo largo de avenidas
  for(const t of D.t)treeSpots.push(t);
  for(const [p,name,w] of roadsNamed){if(w<9)continue;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);const nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;for(let s=6;s<l;s+=14+rnd()*8){const side=rnd()<.5?-1:1,o=w/2+2.2;treeSpots.push([a[0]+(b[0]-a[0])*s/l+nx*o*side,a[1]+(b[1]-a[1])*s/l+nz*o*side])}}}
  const spots=treeSpots.filter(([x,z])=>!hitsBuilding(x,z,1.5));
  const trunkG=new THREE.CylinderGeometry(.18,.28,1,6);trunkG.translate(0,.5,0);
  const crownG=new THREE.IcosahedronGeometry(1,1);
  const palmG=new THREE.ConeGeometry(1,1,7,1,true);palmG.translate(0,-.5,0);palmG.rotateX(Math.PI);
  const trunks=new THREE.InstancedMesh(trunkG,new THREE.MeshLambertMaterial({color:hex(0x6b4f36)}),spots.length);
  const crowns=new THREE.InstancedMesh(crownG,new THREE.MeshLambertMaterial({color:hex(0xffffff)}),spots.length);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=new THREE.Vector3(),ps=new THREE.Vector3();
  const greens=['#3f6b2a','#4d7a31','#5a8a38','#3a5f2b','#6a8f3c','#2f5a26'].map(hex);
  spots.forEach(([x,z],i)=>{
    const palm=rnd()<.18,th=palm?7+rnd()*5:2.2+rnd()*2.5,cr=palm?2.6:2.4+rnd()*2.4;
    m4.compose(ps.set(x,0,z),q.identity(),sc.set(palm?.7:1,th,palm?.7:1));trunks.setMatrixAt(i,m4);
    e.set(0,rnd()*6,0);q.setFromEuler(e);
    m4.compose(ps.set(x,th+(palm?.2:cr*.55),z),q,palm?sc.set(cr,1.2,cr):sc.set(cr,cr*(.75+rnd()*.3),cr));crowns.setMatrixAt(i,m4);
    crowns.setColorAt(i,greens[Math.floor(rnd()*greens.length)]);
  });
  trunks.castShadow=crowns.castShadow=true;crowns.receiveShadow=true;
  scene.add(trunks,crowns);

  // postes de luz en avenidas
  const poleSpots=[];for(const [p,name,w] of roadsNamed){if(w<9)continue;let acc=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);const nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;for(let s=(30-acc%30);s<l;s+=30){poleSpots.push([a[0]+(b[0]-a[0])*s/l+nx*(w/2+.6),a[1]+(b[1]-a[1])*s/l+nz*(w/2+.6)])}acc+=l}}
  const poleG=new THREE.CylinderGeometry(.08,.12,8,5);poleG.translate(0,4,0);
  const poles=new THREE.InstancedMesh(poleG,new THREE.MeshLambertMaterial({color:hex(0x8a8d90)}),poleSpots.length);
  poleSpots.forEach(([x,z],i)=>{m4.makeTranslation(x,0,z);poles.setMatrixAt(i,m4)});poles.castShadow=true;scene.add(poles);

  // montañas alrededor (cordillera Central al occidente y norte de Ibagué)
  const mg=new THREE.BufferGeometry(),mp=[],mc=[],seg=160,R1=3400,R2=7000;
  const mcol=(t)=>hex(t>.6?'#6f8a6a':t>.3?'#4f7040':'#5c7a44');
  const H=a=>{const w=Math.cos(a-Math.PI*0.95);const base=w>0?w*1300:120*(1+w);return base+Math.sin(a*7)*180*(w>0?1:.3)+Math.sin(a*17+1)*90+Math.sin(a*31)*40+260};
  for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2,h0=H(a0),h1=H(a1);
    const P=(a,r,h)=>[Math.cos(a)*r,h,Math.sin(a)*r];
    const v=[P(a0,R1,0),P(a1,R1,0),P(a1,R2,h1),P(a0,R1,0),P(a1,R2,h1),P(a0,R2,h0)];
    for(const s of v){mp.push(...s);const c=mcol(s[1]/1500);mc.push(c.r,c.g,c.b)}
  }
  mg.setAttribute('position',new THREE.Float32BufferAttribute(mp,3));mg.setAttribute('color',new THREE.Float32BufferAttribute(mc,3));mg.computeVertexNormals();
  scene.add(new THREE.Mesh(mg,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  // ciudad lejana: bloques simples fuera del área del mapa
  const fg=new THREE.BoxGeometry(1,1,1);fg.translate(0,.5,0);
  const far=new THREE.InstancedMesh(fg,new THREE.MeshLambertMaterial({color:hex(0xffffff)}),2600);let fi=0;
  while(fi<2600){const x=(rnd()-.5)*3600,z=(rnd()-.5)*3600;if(Math.abs(x)<D.size[0]/2+40&&Math.abs(z)<D.size[1]/2+40)continue;
    const w=8+rnd()*10,hh=3+rnd()*7*(rnd()<.06?4:1);m4.compose(ps.set(x,0,z),q.identity(),sc.set(w,hh,w*(.7+rnd()*.6)));far.setMatrixAt(fi,m4);far.setColorAt(fi,WALL[Math.floor(rnd()*WALL.length)]);fi++}
  scene.add(far);

  // nubes
  const cloudTex=canvasTex(256,128,(g)=>{for(let i=0;i<26;i++){const x=40+Math.random()*176,y=50+Math.random()*40,r=18+Math.random()*30;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
  clouds=[];for(let i=0;i<46;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,transparent:true,depthWrite:false,opacity:.85,fog:false}));const w=300+rnd()*500;s.scale.set(w,w/2,1);s.position.set((rnd()-.5)*7000,380+rnd()*420,(rnd()-.5)*7000);scene.add(s);clouds.push(s)}

  // letreros de barrios y negocios
  for(const [name,[x,z]] of D.n){const big=/Jord/i.test(name);const s=label(name,big);s.position.set(x,big?42:30,z);scene.add(s);labels.push(s)}
  for(const [name,[x,z],kind] of D.p){const s=label(name,false,true);s.position.set(x,4.2,z);s.userData.poi=true;scene.add(s);labels.push(s)}

  buildMinimap();
}
let clouds=[],labels=[];
function label(text,big,poi){
  const c=document.createElement('canvas'),g=c.getContext('2d'),fs=big?56:poi?34:42;
  g.font=`800 ${fs}px Inter, sans-serif`;const w=Math.ceil(g.measureText(text).width)+40;c.width=w;c.height=fs+28;
  g.font=`800 ${fs}px Inter, sans-serif`;g.fillStyle=poi?'rgba(43,32,25,.85)':big?'rgba(200,100,60,.9)':'rgba(43,32,25,.7)';
  const r=12;g.beginPath();g.moveTo(r,0);g.arcTo(w,0,w,c.height,r);g.arcTo(w,c.height,0,c.height,r);g.arcTo(0,c.height,0,0,r);g.arcTo(0,0,w,0,r);g.fill();
  g.fillStyle='#fff';g.textBaseline='middle';g.fillText(text,20,c.height/2+2);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,transparent:true,fog:false}));
  const k=poi?.035:big?.16:.11;s.scale.set(w*k,c.height*k,1);s.userData.base=s.scale.clone();s.renderOrder=5;return s;
}

// ---------- colisiones ----------
function nearestEdge(x,z,p){let best=1e9,bx=0,bz=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];const dx=b[0]-a[0],dz=b[1]-a[1];const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));const px=a[0]+dx*t,pz=a[1]+dz*t,d=Math.hypot(x-px,z-pz);if(d<best){best=d;bx=px;bz=pz}}return[best,bx,bz]}
function hitsBuilding(x,z,r){const ids=grid.get(gk(x,z));if(!ids)return false;for(const id of ids){const b=buildings[id];if(inPoly(x,z,b.p)||nearestEdge(x,z,b.p)[0]<r)return true}return false}
function collide(pos,r,feetY){
  for(let it=0;it<3;it++){
    const ids=grid.get(gk(pos.x,pos.z));if(!ids)return;
    for(const id of ids){const b=buildings[id];if(feetY>b.h-.05)continue;
      const inside=inPoly(pos.x,pos.z,b.p);const [d,px,pz]=nearestEdge(pos.x,pos.z,b.p);
      if(inside||d<r){let nx=pos.x-px,nz=pos.z-pz,l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(inside){nx=-nx;nz=-nz}pos.x=px+nx*r;pos.z=pz+nz*r}}
  }
}
function roofUnder(x,z){const ids=grid.get(gk(x,z));let h=0;if(ids)for(const id of ids){const b=buildings[id];if(b.h>h&&inPoly(x,z,b.p))h=b.h}return h}

// ---------- minimapa ----------
let mapImg,mapScale;
function buildMinimap(){
  const N=1400,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
  const ext=Math.max(D.size[0],D.size[1])+80;mapScale=N/ext;const T=v=>v*mapScale+N/2;
  g.fillStyle='#8a9466';g.fillRect(0,0,N,N);
  const AC={res:'#b9b2a2',com:'#b0a99c',grass:'#86a65a',park:'#6fa64a',wood:'#4f7a34',park_lot:'#8a8680',pitch:'#4f9a3f',pool:'#3ea3cf'};
  for(const [k,p] of D.a){g.fillStyle=AC[k]||'#b9b2a2';g.beginPath();p.forEach((q,i)=>i?g.lineTo(T(q[0]),T(q[1])):g.moveTo(T(q[0]),T(q[1])));g.fill()}
  g.lineCap='round';g.lineJoin='round';
  for(const [p,w,t] of D.r){g.strokeStyle=t==='wate'?'#4d8aa3':(t==='foot'||t==='path'||t==='step')?'#d8d0c0':'#ffffff';g.lineWidth=Math.max(1.2,w*mapScale);g.beginPath();p.forEach((q,i)=>i?g.lineTo(T(q[0]),T(q[1])):g.moveTo(T(q[0]),T(q[1])));g.stroke()}
  g.fillStyle='#c8643c';for(const b of buildings){g.beginPath();b.p.forEach((q,i)=>i?g.lineTo(T(q[0]),T(q[1])):g.moveTo(T(q[0]),T(q[1])));g.fill()}
  g.font='800 22px Inter, sans-serif';g.textAlign='center';
  for(const [name,[x,z]] of D.n){g.fillStyle='rgba(43,32,25,.85)';const w=g.measureText(name).width+14;g.fillRect(T(x)-w/2,T(z)-15,w,28);g.fillStyle='#fff';g.fillText(name,T(x),T(z)+7)}
  mapImg=c;
}
const mapC=$('map'),mg=mapC.getContext('2d');let bigMap=false;
function drawMap(){
  const W=mapC.width=bigMap?720:300,Hh=mapC.height=W;mg.save();mg.fillStyle='#7d8a5c';mg.fillRect(0,0,W,Hh);
  const zoom=bigMap?.5:1.6;mg.translate(W/2,Hh/2);
  if(!bigMap)mg.rotate(player.yaw-Math.PI);
  mg.scale(zoom,zoom);mg.translate(-(player.x*mapScale+mapImg.width/2),-(player.z*mapScale+mapImg.height/2));
  mg.drawImage(mapImg,0,0);mg.restore();
  // jugador
  mg.save();mg.translate(W/2,Hh/2);if(bigMap)mg.rotate(-(player.yaw-Math.PI));
  mg.fillStyle='#ffd24a';mg.strokeStyle='#2b2019';mg.lineWidth=3;mg.beginPath();mg.moveTo(0,-14);mg.lineTo(10,10);mg.lineTo(0,5);mg.lineTo(-10,10);mg.closePath();mg.fill();mg.stroke();mg.restore();
}

// ---------- brújula ----------
const DIRS=['N','·','NE','·','E','·','SE','·','S','·','SO','·','O','·','NO','·'];
$('strip').innerHTML=Array(3).fill(DIRS.map(d=>`<span>${d}</span>`).join('')).join('');
function drawCompass(){ // yaw=0 mira a -z (norte)
  let deg=((-player.yaw*180/Math.PI)%360+360)%360;
  const px=deg/22.5*40;const w=$('compass').clientWidth;
  $('strip').style.transform=`translateX(${w/2-640-px-20}px)`;
}

// ---------- zona y calle ----------
function updateInfo(){
  let best=1e9,zn='—';for(const [name,[x,z]] of D.n){const d=Math.hypot(x-player.x,z-player.z);if(d<best){best=d;zn=name}}
  let bs=1e9,st='';for(const [p,name] of roadsNamed){for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];const dx=b[0]-a[0],dz=b[1]-a[1];const t=Math.max(0,Math.min(1,((player.x-a[0])*dx+(player.z-a[1])*dz)/(dx*dx+dz*dz||1)));const d=Math.hypot(player.x-a[0]-dx*t,player.z-a[1]-dz*t);if(d<bs){bs=d;st=name}}}
  $('zone').textContent=zn;$('street').textContent=bs<25?st:'Calle sin nombre en el mapa';
}

// ---------- controles ----------
const keys={};let run=false,locked=false,joy={x:0,y:0};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyV')toggleFly();if(e.code==='KeyM'){bigMap=!bigMap;mapC.classList.toggle('big',bigMap)}if(e.code==='Space')e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=false);
function toggleFly(){fly=!fly;$('bFly').classList.toggle('on',fly);if(fly){player.y=Math.max(player.y,80);player.pitch=-.6}else{player.vy=0}}
renderer.domElement.addEventListener('click',()=>{if(!isTouch&&!locked){try{const p=renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;$('tip').style.display=locked?'none':''});
addEventListener('mousemove',e=>{if(!locked)return;player.yaw-=e.movementX*.0022;player.pitch=Math.max(-1.5,Math.min(1.5,player.pitch-e.movementY*.0022))});
// táctil
const stick=$('stick'),knob=$('knob');let stickId=null,lookId=null,lx=0,ly=0;
stick.addEventListener('touchstart',e=>{e.preventDefault();stickId=e.changedTouches[0].identifier},{passive:false});
addEventListener('touchmove',e=>{for(const t of e.changedTouches){
  if(t.identifier===stickId){const r=stick.getBoundingClientRect();let dx=t.clientX-(r.left+r.width/2),dy=t.clientY-(r.top+r.height/2);const l=Math.hypot(dx,dy),m=55;if(l>m){dx*=m/l;dy*=m/l}joy.x=dx/m;joy.y=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`}
  else if(t.identifier===lookId){player.yaw-=(t.clientX-lx)*.005;player.pitch=Math.max(-1.5,Math.min(1.5,player.pitch-(t.clientY-ly)*.005));lx=t.clientX;ly=t.clientY}
}},{passive:false});
renderer.domElement.addEventListener('touchstart',e=>{const t=e.changedTouches[0];if(lookId===null){lookId=t.identifier;lx=t.clientX;ly=t.clientY}},{passive:true});
addEventListener('touchend',e=>{for(const t of e.changedTouches){if(t.identifier===stickId){stickId=null;joy.x=joy.y=0;knob.style.transform=''}if(t.identifier===lookId)lookId=null}});
$('bRun').addEventListener('click',()=>{run=!run;$('bRun').classList.toggle('on',run)});
$('bJump').addEventListener('touchstart',e=>{e.preventDefault();keys.Space=true;setTimeout(()=>keys.Space=false,120)},{passive:false});
$('bJump').addEventListener('click',()=>{keys.Space=true;setTimeout(()=>keys.Space=false,120)});
$('bFly').addEventListener('click',toggleFly);
$('map').style.pointerEvents='auto';$('map').addEventListener('click',()=>{bigMap=!bigMap;mapC.classList.toggle('big',bigMap)});

// ---------- bucle ----------
const clock=new THREE.Clock();let infoT=0;
function step(dt){
  let f=0,s=0;
  if(keys.KeyW||keys.ArrowUp)f+=1;if(keys.KeyS||keys.ArrowDown)f-=1;if(keys.KeyD)s+=1;if(keys.KeyA)s-=1;
  if(keys.ArrowLeft)player.yaw+=dt*1.8;if(keys.ArrowRight)player.yaw-=dt*1.8;
  f-=joy.y;s+=joy.x;
  const sprint=run||keys.ShiftLeft||keys.ShiftRight;
  const sp=fly?(sprint?90:40):(sprint?9:4.5);
  const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
  const sy=Math.sin(player.yaw),cy=Math.cos(player.yaw);
  const pos={x:player.x+(-sy*f+cy*s)*sp*dt,z:player.z+(-cy*f-sy*s)*sp*dt};
  if(fly){
    if(keys.Space)player.y+=sp*dt;if(keys.KeyC||keys.ControlLeft)player.y-=sp*dt;
    player.y=Math.max(6,Math.min(900,player.y));
  }else{
    const feet=player.y-1.7;collide(pos,.4,feet);
    const floor=roofUnder(pos.x,pos.z);const fl=feet>=floor-.3?floor:0;
    if(keys.Space&&player.ground){player.vy=5.2;player.ground=false}
    player.vy-=14*dt;let ny=player.y+player.vy*dt;
    if(ny-1.7<=fl){ny=fl+1.7;player.vy=0;player.ground=true}
    player.y=ny;
  }
  const lim=Math.max(D.size[0],D.size[1])/2+300;
  player.x=Math.max(-lim,Math.min(lim,pos.x));player.z=Math.max(-lim,Math.min(lim,pos.z));
}
function frame(){
  const dt=Math.min(clock.getDelta(),.05);
  if(!mapImg){renderer.render(scene,camera);requestAnimationFrame(frame);return}
  step(dt);
  camera.position.set(player.x,player.y,player.z);camera.rotation.set(player.pitch,player.yaw,0);
  sky.position.copy(camera.position);
  sun.position.copy(camera.position).addScaledVector(sunDir,6000);
  dl.position.set(player.x+sunDir.x*300,sunDir.y*300,player.z+sunDir.z*300);dl.target.position.set(player.x,0,player.z);
  for(const c of clouds){c.position.x+=dt*4;if(c.position.x>3500)c.position.x=-3500}
  for(const s of labels){const d=Math.hypot(s.position.x-player.x,s.position.z-player.z);s.visible=s.userData.poi?(d<90&&!fly):(d>70||player.y<20)}
  infoT-=dt;if(infoT<0){infoT=.4;updateInfo()}
  drawMap();drawCompass();
  renderer.render(scene,camera);
  requestAnimationFrame(frame);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});

// ---------- carga ----------
async function load(){
  try{
    const r=await fetch('data.json');const total=+r.headers.get('content-length')||335000;
    const rd=r.body.getReader();const parts=[];let got=0;
    for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;$('bar').firstChild.style.width=Math.min(95,got/total*95)+'%';$('load').textContent=`Cargando el mapa… ${(got/1024|0)} KB`}
    const buf=new Uint8Array(got);let o=0;for(const p of parts){buf.set(p,o);o+=p.length}
    D=JSON.parse(new TextDecoder().decode(buf));
    $('load').textContent='Construyendo casas y calles…';
    await new Promise(r=>setTimeout(r,30));
    build();
    // inicio: Jordán VI Etapa, sobre la vía más cercana
    const six=D.n.find(n=>/VI Etapa/.test(n[0])&&!/VII|VIII/.test(n[0]));let sx=six?six[1][0]:0,sz=six?six[1][1]:0;
    let bd=1e9;for(const [p] of roadsNamed)for(const q of p){const d=Math.hypot(q[0]-sx,q[1]-sz);if(d<bd&&!hitsBuilding(q[0],q[1],1)){bd=d;player.x=q[0];player.z=q[1];const o=p[p.indexOf(q)+1]||p[p.indexOf(q)-1];player.yaw=Math.atan2(-(o[0]-q[0]),-(o[1]-q[1]))}}
    $('bar').firstChild.style.width='100%';$('load').textContent='Listo. Estás en la Jordán VI Etapa.';
    $('start').disabled=false;
  }catch(e){$('load').textContent='No se pudo cargar el mapa: '+e.message}
}
$('start').addEventListener('click',()=>{
  $('intro').style.display='none';$('hud').style.display='block';if(isTouch)$('touch').style.display='block';
  if(!isTouch){try{const p=renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
});
window.__dbg={get player(){return player},step,renderer,scene,camera};
load();
requestAnimationFrame(frame);
}
