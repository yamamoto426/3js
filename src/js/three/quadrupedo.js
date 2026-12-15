import * as THREE from './vendor/three.module.js';

const DERECHA = -Math.PI / 2.6;               // de frente a la camara, mirando a la derecha
const IZQUIERDA = -(Math.PI - Math.PI / 2.6); // de frente a la camara, mirando a la izquierda

export const ESPECIES_3D = {
  leopardo: {
    cuerpo: 0xf59e0b, mancha: 0x78350f, panza: 0xfef3c7,
    largo: 0.7, grosor: 0.42, patas: 0.7, cabezaR: 0.42, hocico: 0.2,
    orejas: 'conicas', manchas: true,
    cola: { segmentos: 3, largoSeg: 0.32, grosor: 0.07, puntaOscura: true }
  },
  capibara: {
    cuerpo: 0x92400e, mancha: 0x451a03, panza: 0xd6d3d1,
    largo: 0.8, grosor: 0.52, patas: 0.38, cabezaR: 0.4, hocico: 0.26, hocicoCaja: true,
    orejas: 'pequenas', cola: null
  },
  pitbull: {
    cuerpo: 0x64748b, mancha: 0x1e293b, panza: 0xf8fafc,
    largo: 0.7, grosor: 0.48, patas: 0.5, cabezaR: 0.44, hocico: 0.24,
    orejas: 'caidas',
    cola: { segmentos: 2, largoSeg: 0.3, grosor: 0.06, puntaOscura: false }
  },
  pinscher: {
    cuerpo: 0x1c1917, mancha: 0xb45309, panza: 0xd97706,
    largo: 0.6, grosor: 0.32, patas: 0.62, cabezaR: 0.34, hocico: 0.18,
    orejas: 'puntiagudas', escala: 0.85,
    cola: { segmentos: 2, largoSeg: 0.2, grosor: 0.045, puntaOscura: false }
  },
  oso: {
    cuerpo: 0x18181b, mancha: 0xfacc15, panza: 0x52525b, pata: 0x18181b,
    largo: 0.65, grosor: 0.56, patas: 0.45, cabezaR: 0.46, hocico: 0.22,
    orejas: 'redondas', anteojos: true, cola: null
  },
  fuegoreal: {
    cuerpo: 0xf97316, mancha: 0x991b1b, panza: 0xfef3c7,
    largo: 0.72, grosor: 0.43, patas: 0.58, cabezaR: 0.43, hocico: 0.2,
    orejas: 'conicas', cuernos: true, cresta: 0xdc2626,
    cola: { segmentos: 3, largoSeg: 0.3, grosor: 0.08, puntaOscura: true }
  },
  verdiluz: {
    cuerpo: 0x22c55e, mancha: 0x0f766e, panza: 0xecfccb,
    largo: 0.58, grosor: 0.34, patas: 0.45, cabezaR: 0.35, hocico: 0.15,
    orejas: 'conicas', alas: true, cresta: 0xa3e635, escala: 0.92,
    cola: { segmentos: 2, largoSeg: 0.28, grosor: 0.045, puntaOscura: false }
  },
  musgolar: {
    cuerpo: 0x365b42, mancha: 0x1f3b2d, panza: 0xb7c99b,
    largo: 0.8, grosor: 0.62, patas: 0.42, cabezaR: 0.48, hocico: 0.24,
    orejas: 'redondas', placas: true, cresta: 0x84a96b, cola: null
  },
  crabrasa: {
    cuerpo: 0xea580c, mancha: 0x9a3412, panza: 0xfde68a,
    largo: 0.7, grosor: 0.5, patas: 0.38, cabezaR: 0.38, hocico: 0.14,
    orejas: 'pequenas', pinzas: true, cola: null
  },
  aquadrilo: {
    cuerpo: 0x0891b2, mancha: 0x164e63, panza: 0xcffafe,
    largo: 0.78, grosor: 0.42, patas: 0.46, cabezaR: 0.43, hocico: 0.23,
    orejas: 'conicas', aletas: true, cresta: 0x67e8f9,
    cola: { segmentos: 3, largoSeg: 0.34, grosor: 0.075, puntaOscura: false }
  },
  capiflor: {
    cuerpo: 0xb77936, mancha: 0x704522, panza: 0xf5deb3,
    largo: 0.82, grosor: 0.5, patas: 0.4, cabezaR: 0.4, hocico: 0.27,
    orejas: 'pequenas', hojas: true, cola: null
  }
};

export const tiene3D = (id) => id in ESPECIES_3D;

const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.8, metalness: 0.05, ...extra });

function malla(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}


function crearCriaturaEspecial(id, stage) {
  const aves = {
    condor: { cuerpo:0x303944, pecho:0xe5e7eb, ala:0x171d27, pico:0xf2b84b, cresta:0xb91c1c, cola:0x252b35 },
    guacamaya: { cuerpo:0xe43d30, pecho:0xf4d34f, ala:0x168b58, pico:0x252525, cresta:0x2585cf, cola:0x1e8b59 },
    loro: { cuerpo:0x28a745, pecho:0xf3d34a, ala:0x16834a, pico:0xf28c28, cresta:0x1676c5, cola:0x20a65a }
  };
  const mamiferos = {
    titi: { cuerpo:0x8b542f, cara:0xf0d5ad, oreja:0x4b2d25 },
    conejo: { cuerpo:0xe8e1d7, cara:0xf8c8d0, oreja:0xe9a5b2 }
  };
  const data = aves[id] || mamiferos[id];
  if (!data) return null;
  const g = new THREE.Group();
  g.scale.setScalar(0.82 + stage * 0.1);
  const material = (c, extra={}) => mat(c, extra);
  const body = material(data.cuerpo), light = material(data.pecho || data.cara);
  const dark = material(data.ala || data.oreja || 0x4b2d25);
  const eye = material(0x101827, { roughness:0.25 });
  const sphere = (parent, sx, sy, sz, x,y,z,m) => {
    const mesh = malla(new THREE.SphereGeometry(1,12,10),m,x,y,z);
    mesh.scale.set(sx,sy,sz); parent.add(mesh); return mesh;
  };
  let head;
  if (aves[id]) {
    // Silueta aviar: pecho redondeado, cuello, cabeza, pico, alas articuladas y cola plumada.
    sphere(g,0.48,0.62,0.38,0,0.82,0,body);
    sphere(g,0.38,0.42,0.34,0,0.72,0.24,light);
    head = new THREE.Group(); head.position.set(0,1.43,0.08); g.add(head);
    sphere(head,0.34,0.34,0.32,0,0,0,body);
    sphere(head,0.12,0.09,0.12,0.02,-0.13,0.28,light);
    const beak = malla(new THREE.ConeGeometry(id === 'condor' ? 0.13 : 0.12,0.34,6),material(data.pico),0,-0.12,0.39);
    beak.rotation.x=Math.PI/2; head.add(beak);
    [-1,1].forEach(side=>{
      sphere(head,0.055,0.07,0.045,side*0.2,0.04,0.27,eye);
      const wing = new THREE.Group(); wing.position.set(side*0.38,0.92,0);
      sphere(wing,0.18,0.46,0.12,0,-0.02,0,dark).rotation.z=side*0.22;
      for(let i=0;i<3;i++) sphere(wing,0.09,0.27,0.075,side*(0.08+i*0.08),-0.25,-0.015,material(data.cresta));
      g.add(wing); wing.userData.side=side; (g.userData.wings ||= []).push(wing);
    });
    for(let i=0;i<5;i++){
      const feather=sphere(g,0.09,0.42,0.07,-0.08+i*0.08,0.55,-0.43,material(data.cola));
      feather.rotation.z=-0.35+i*0.17;
    }
    [-1,1].forEach(side=>{
      const leg=malla(new THREE.CylinderGeometry(0.045,0.04,0.38,7),material(0x9b6b37),side*0.14,0.2,0.02);
      g.add(leg);
      for(let toe=-1;toe<=1;toe++) sphere(g,0.045,0.035,0.13,side*0.14+toe*0.07,0.03,0.13,material(0x9b6b37));
    });
    if(data.cresta) sphere(head,0.16,0.1,0.1,0,0.3,-0.02,material(data.cresta));
  } else {
    // Tití: máscara facial clara y cola larga; conejo: orejas altas con interior rosado.
    sphere(g,0.43,0.46,0.34,0,0.62,0,body);
    head = new THREE.Group(); head.position.set(0,1.18,0.12); g.add(head);
    sphere(head,0.39,0.38,0.34,0,0,0,body);
    sphere(head,0.25,0.22,0.12,0,-0.08,0.27,light);
    [-1,1].forEach(side=>{
      sphere(head,0.055,0.07,0.04,side*0.17,0.06,0.29,eye);
      if(id==='titi'){
        sphere(head,0.16,0.17,0.08,side*0.37,0.03,0,body);
        sphere(head,0.1,0.11,0.04,side*0.39,0.03,0.06,light);
      } else {
        const ear=new THREE.Group(); ear.position.set(side*0.19,0.29,0);
        const outer=malla(new THREE.CapsuleGeometry(0.105,0.48,4,8),body,0,0.27,0); outer.rotation.z=-side*0.12; ear.add(outer);
        const inner=malla(new THREE.CapsuleGeometry(0.055,0.39,4,8),material(data.oreja),0,0.27,0.085); inner.rotation.z=-side*0.12; ear.add(inner);
        head.add(ear); (g.userData.ears ||= []).push(ear);
      }
    });
    if(id==='titi'){
      const tail=malla(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.25,0.55,-0.2),new THREE.Vector3(-0.62,0.25,-0.3),new THREE.Vector3(-0.82,0.55,-0.4),new THREE.Vector3(-1.0,0.9,-0.35)]).getPoints(18).reduce((arr,p,i,a)=>{if(i) arr.push(p);return arr;},[]).length ? new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.25,0.55,-0.2),new THREE.Vector3(-0.62,0.25,-0.3),new THREE.Vector3(-0.82,0.55,-0.4),new THREE.Vector3(-1.0,0.9,-0.35)]),24,0.055,7,false) : new THREE.SphereGeometry(0.1),dark);
      g.add(tail);
    } else sphere(g,0.13,0.13,0.13,-0.45,0.62,-0.04,light);
    for(let i=0;i<4;i++){
      const leg=malla(new THREE.CapsuleGeometry(0.075,0.28,3,6),body,(i<2?-.25:.25),0.22,(i%2?-.22:.22));
      g.add(leg);
    }
  }
  let clock=0;
  return { grupo:g, mirar:()=>{}, duracion:()=>1,
    actualizar(anim,t,tiempo,animo){
      clock=tiempo;
      g.position.y=Math.sin(tiempo*2.2)*0.035 + (anim==='entrenar'?Math.abs(Math.sin(t*12))*0.15:0);
      if(head) { head.rotation.z=animo==='triste'?-0.12:Math.sin(tiempo*1.3)*0.025; }
      (g.userData.wings||[]).forEach((w)=>{w.rotation.z=w.userData.side*(Math.sin(tiempo*5)*0.12+(anim==='entrenar'?0.5:0));});
      (g.userData.ears||[]).forEach((e,i)=>{e.rotation.z=Math.sin(tiempo*2+i)*0.025;});
    }
  };
}

export function crearCuadrupedo(id, { stage = 1 } = {}) {
  const especial = crearCriaturaEspecial(id, stage);
  if (especial) return especial;
  const e = ESPECIES_3D[id];
  if (!e) return null;

  const grupo = new THREE.Group();
  grupo.scale.setScalar((0.7 + stage * 0.12) * (e.escala ?? 1)); // crece con cada fase
  let rotBase = DERECHA;
  grupo.rotation.y = rotBase;

  const mCuerpo = mat(e.cuerpo);
  const mMancha = mat(e.mancha);
  const mPanza = mat(e.panza);
  const mPata = mat(e.pata ?? e.mancha);
  const mOjo = mat(0x0f172a, { flatShading: false });

  const caderaY = e.patas + 0.05;
  const torsoY = caderaY + 0.2;

  // Torso
  const torso = new THREE.Group();
  torso.position.y = torsoY;
  const tronco = malla(new THREE.CapsuleGeometry(e.grosor, e.largo, 4, 8), mCuerpo);
  tronco.rotation.z = Math.PI / 2;
  torso.add(tronco);
  torso.add(malla(new THREE.SphereGeometry(e.grosor * 0.72, 8, 6), mPanza, 0, -e.grosor * 0.43, 0));
  if (e.manchas) {
    [[-0.35, 0.3, 0.3], [0.1, 0.38, 0.2], [0.4, 0.28, -0.25], [-0.15, 0.32, -0.3], [0.3, 0.1, 0.38]]
      .forEach(([x, y, z]) => torso.add(malla(new THREE.SphereGeometry(0.075, 6, 4), mMancha, x, y, z)));
  }
  grupo.add(torso);

  // Cabeza
  const r = e.cabezaR;
  const cabezaX = e.largo / 2 + e.grosor + r * 0.3;
  const cabezaY0 = torsoY + e.grosor * 0.6 + r * 0.35;
  const cabeza = new THREE.Group();
  cabeza.position.set(cabezaX, cabezaY0, 0);
  cabeza.add(malla(new THREE.SphereGeometry(r, 10, 8), mCuerpo));

  const hx = r * 0.71;
  const geoHocico = e.hocicoCaja
    ? new THREE.BoxGeometry(e.hocico * 1.5, e.hocico * 1.1, e.hocico * 1.5)
    : new THREE.SphereGeometry(e.hocico, 8, 6);
  cabeza.add(malla(geoHocico, mPanza, hx, -r * 0.24, 0));
  cabeza.add(malla(new THREE.SphereGeometry(0.05, 6, 4), mat(0x0f172a), hx + e.hocico * 0.9, -r * 0.07, 0));

  for (const lado of [1, -1]) {
    let oreja;
    switch (e.orejas) {
      case 'conicas':
        oreja = malla(new THREE.ConeGeometry(0.14, 0.22, 5), mCuerpo, -r * 0.12, r * 0.95, lado * r * 0.6);
        break;
      case 'puntiagudas':
        oreja = malla(new THREE.ConeGeometry(0.1, 0.32, 4), mCuerpo, -r * 0.1, r * 1.05, lado * r * 0.55);
        break;
      case 'caidas':
        oreja = malla(new THREE.BoxGeometry(0.1, 0.24, 0.14), mMancha, -r * 0.05, r * 0.45, lado * r * 0.9);
        oreja.rotation.x = lado * 0.5;
        break;
      case 'pequenas':
        oreja = malla(new THREE.SphereGeometry(0.07, 6, 4), mMancha, -r * 0.1, r * 0.8, lado * r * 0.6);
        break;
      default: // redondas
        oreja = malla(new THREE.SphereGeometry(0.13, 6, 4), mCuerpo, -r * 0.1, r * 0.85, lado * r * 0.65);
    }
    cabeza.add(oreja);
    cabeza.add(malla(new THREE.SphereGeometry(0.065, 8, 6), mOjo, r * 0.76, r * 0.24, lado * r * 0.4));
    if (e.anteojos) {
      const aro = malla(new THREE.TorusGeometry(0.1, 0.025, 6, 10), mMancha, r * 0.74, r * 0.24, lado * r * 0.4);
      aro.rotation.y = Math.PI / 2;
      cabeza.add(aro);
    }
  }
  if (e.cuernos) {
    [-1, 1].forEach((lado) => cabeza.add(malla(
      new THREE.ConeGeometry(0.095, 0.28, 6), mMancha,
      -r * 0.18, r * 1.02, lado * r * 0.55
    )));
  }
  if (e.cresta) {
    const crestaMat = mat(e.cresta || 0x84a96b);
    for (let i = 0; i < 3; i++) {
      cabeza.add(malla(new THREE.ConeGeometry(0.09, 0.2, 5), crestaMat,
        -r * 0.35 + i * 0.17, r * 0.9, 0));
    }
  }
  grupo.add(cabeza);

  // Apéndices de especie: alas, aletas, pinzas y placas dorsales.
  if (e.alas || e.aletas) {
    const apendice = mat(e.mancha);
    [-1, 1].forEach((lado) => {
      const ala = malla(new THREE.SphereGeometry(0.24, 8, 6), apendice,
        -0.05, torsoY + 0.12, lado * (e.grosor + 0.18));
      ala.scale.set(1.25, 0.18, 1.8);
      ala.rotation.x = lado * 0.2;
      grupo.add(ala);
    });
  }
  if (e.pinzas) {
    [-1, 1].forEach((lado) => {
      const brazo = malla(new THREE.CylinderGeometry(0.055, 0.07, 0.34, 7), mMancha,
        cabezaX * 0.35, caderaY + 0.16, lado * (e.grosor + 0.18));
      brazo.rotation.z = -0.55;
      grupo.add(brazo);
      const pinza = malla(new THREE.TorusGeometry(0.12, 0.055, 6, 8, Math.PI * 1.45), mCuerpo,
        cabezaX * 0.48, caderaY + 0.34, lado * (e.grosor + 0.24));
      pinza.rotation.y = lado * 0.4;
      grupo.add(pinza);
    });
  }
  if (e.placas) {
    for (let i = 0; i < 5; i++) {
      grupo.add(malla(new THREE.ConeGeometry(0.13, 0.25, 5), mMancha,
        0.34 - i * 0.17, torsoY + e.grosor * 0.75, 0));
    }
  }
  if (e.hojas) {
    const hojaMat = mat(0x65a30d);
    [-1, 1].forEach((lado) => {
      const hoja = malla(new THREE.SphereGeometry(0.18, 7, 5), hojaMat,
        -0.1, torsoY + 0.35, lado * 0.28);
      hoja.scale.set(0.45, 1.5, 0.25);
      hoja.rotation.z = lado * -0.45;
      grupo.add(hoja);
    });
  }

  // Patas (pivote en la cadera)
  const patas = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => {
    const g = new THREE.Group();
    g.position.set(x * e.largo * 0.7, caderaY, z * e.grosor * 0.6);
    g.add(malla(new THREE.CylinderGeometry(0.11, 0.09, e.patas, 6), mCuerpo, 0, -e.patas / 2, 0));
    g.add(malla(new THREE.SphereGeometry(0.12, 6, 4), mPata, 0, -e.patas - 0.02, 0.03));
    grupo.add(g);
    return g;
  });

  // Cola (segmentos encadenados para que ondule)
  const cola = [];
  if (e.cola) {
    const { segmentos, largoSeg, grosor: gc, puntaOscura } = e.cola;
    let padre = grupo;
    for (let i = 0; i < segmentos; i++) {
      const seg = new THREE.Group();
      seg.position.set(i === 0 ? -(e.largo / 2 + e.grosor) * 0.95 : -largoSeg * 0.95, i === 0 ? torsoY + 0.05 : 0, 0);
      const f = 1 - i * 0.15;
      const usaMancha = puntaOscura && i === segmentos - 1;
      const parte = malla(new THREE.CylinderGeometry(gc * f, gc * 1.2 * f, largoSeg, 6), usaMancha ? mMancha : mCuerpo, -largoSeg / 2, 0, 0);
      parte.rotation.z = Math.PI / 2;
      seg.add(parte);
      padre.add(seg);
      cola.push(seg);
      padre = seg;
    }
  }

  // Fase 3+: collar dorado. Fase 5: aura.
  if (stage >= 3) {
    const collar = malla(new THREE.TorusGeometry(e.grosor * 0.8, 0.06, 6, 12), mat(0xeab308, { metalness: 0.6, roughness: 0.3 }), cabezaX * 0.65, torsoY + 0.25, 0);
    collar.rotation.y = Math.PI / 2;
    grupo.add(collar);
  }
  let aura = null;
  if (stage >= 5) {
    aura = new THREE.PointLight(0xfef08a, 1.4, 4);
    aura.position.set(0, 1.4, 0);
    grupo.add(aura);
  }

  const DUR = { comer: 1.6, curar: 1.4, entrenar: 0.9, acariciar: 1.0, evolucionar: 1.2 };
  const ease = (t) => t * t * (3 - 2 * t);

  function actualizar(anim, t, tiempo, animo) {
    // Base: respiracion y cola, siempre activas
    const lento = animo === 'enfermo' ? 0.5 : (animo === 'triste' ? 0.7 : 1);
    const resp = Math.sin(tiempo * 2.2 * lento) * 0.02;
    torso.position.y = torsoY + resp;
    torso.scale.set(1, 1 + resp, 1);
    cola.forEach((s, i) => {
      s.rotation.y = Math.sin(tiempo * 2.4 * lento - i * 0.7) * 0.28;
      s.rotation.z = Math.sin(tiempo * 1.6 * lento - i * 0.5) * 0.12 + (animo === 'triste' ? -0.35 : 0);
    });
    cabeza.scale.y = 1;
    patas.forEach((p) => { p.rotation.z = 0; });

    // Postura por animo (desplazamientos respecto a la cabeza en reposo)
    let dy = 0, rotZ = 0;
    if (animo === 'enfermo') { dy = -0.25; rotZ = -0.5; }
    else if (animo === 'triste') { dy = -0.15; rotZ = -0.25; }
    else if (animo === 'furioso') { rotZ = 0.15; }

    let salto = 0, avance = 0, giro = 0, brillo = 0;
    const k = Math.min(1, t / (DUR[anim] || 1));

    switch (anim) {
      case 'comer': {
        const bajada = Math.sin(Math.min(1, k * 1.6) * Math.PI * 0.5) * (k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15);
        dy = -0.55 * bajada;
        rotZ = -0.5 * Math.sin(k * Math.PI);
        cabeza.scale.y = 1 + Math.sin(t * 22) * 0.05 * Math.sin(k * Math.PI);
        break;
      }
      case 'curar':
        salto = Math.abs(Math.sin(k * Math.PI * 2)) * 0.12;
        brillo = Math.sin(k * Math.PI);
        break;
      case 'entrenar':
        avance = Math.sin(ease(k) * Math.PI) * 0.5;
        rotZ = 0.3 * Math.sin(k * Math.PI);
        patas.forEach((p, i) => { p.rotation.z = Math.sin(t * 28 + i * Math.PI) * 0.6 * Math.sin(k * Math.PI); });
        break;
      case 'acariciar':
        salto = Math.abs(Math.sin(k * Math.PI * 2)) * 0.22;
        torso.scale.set(1 + 0.05 * Math.sin(k * Math.PI * 4), 1 - 0.05 * Math.sin(k * Math.PI * 4), 1);
        break;
      case 'evolucionar':
        giro = ease(k) * Math.PI * 2;
        salto = Math.sin(k * Math.PI) * 0.4;
        brillo = Math.sin(k * Math.PI);
        break;
    }

    cabeza.position.y = cabezaY0 + dy;
    cabeza.rotation.z = rotZ;
    grupo.position.y = salto;
    grupo.position.x = avance;
    grupo.rotation.y = rotBase + giro;

    // Color por animo + brillo de la accion
    const tinte = animo === 'enfermo' ? 0x65a30d : (animo === 'furioso' ? 0xb91c1c : e.cuerpo);
    mCuerpo.color.setHex(tinte);
    mCuerpo.emissive.setHex(anim === 'curar' ? 0x22c55e : (anim === 'evolucionar' ? 0xfacc15 : 0x000000));
    mCuerpo.emissiveIntensity = brillo * 0.7;
    if (aura) aura.intensity = 1.2 + Math.sin(tiempo * 3) * 0.4;
  }

  return {
    grupo,
    actualizar,
    duracion: (n) => DUR[n] || 1,
    mirar: (izq) => { rotBase = izq ? IZQUIERDA : DERECHA; }
  };
}
