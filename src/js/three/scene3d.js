import * as THREE from './vendor/three.module.js';
import { crearCuadrupedo, tiene3D } from './quadrupedo.js';

const contenedor = document.getElementById('pet3d');
const sprite = document.getElementById('pet-sprite');
const estado = () => (window.getEstado ? window.getEstado() : null);

// El juego usa normal/happy/sad/angry; el 3D usa su propio vocabulario
function animoDe(est) {
  if (!est) return 'normal';
  if (est.hp < 35) return 'enfermo';
  return { sad: 'triste', angry: 'furioso', happy: 'feliz' }[est.mood] || 'normal';
}

function webglDisponible() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) { return false; }
}

if (contenedor && webglDisponible()) {
  try {
    iniciar();
  } catch (error) {
    contenedor.classList.remove('activo');
    contenedor.replaceChildren();
    if (sprite) sprite.style.display = '';
    console.warn('MONSTER-CO: no se pudo iniciar WebGL; se usa el sprite 2D.', error);
  }
} else if (sprite) {
  sprite.style.display = '';
}

function iniciar() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedor.appendChild(renderer.domElement);

  // El canvas sigue el tamaño real del contenedor en móviles y escritorio.
  // Evita estirar un render fijo de 160x150 cuando el CSS cambia de escala.
  const camaraAspecto = { width: 160, height: 150 };
  function ajustarRender() {
    const rect = contenedor.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width || 160));
    const height = Math.max(1, Math.round(rect.height || 150));
    if (width === camaraAspecto.width && height === camaraAspecto.height) return;
    camaraAspecto.width = width;
    camaraAspecto.height = height;
    renderer.setSize(width, height, false);
    camara.aspect = width / height;
    camara.updateProjectionMatrix();
  }

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(35, 160 / 150, 0.1, 50);
  camara.position.set(0, 1.5, 5.2);
  camara.lookAt(0, 0.9, 0);
  ajustarRender();
  const resizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(ajustarRender)
    : null;
  if (resizeObserver) resizeObserver.observe(contenedor);
  else window.addEventListener('resize', ajustarRender, { passive: true });

  escena.add(new THREE.HemisphereLight(0xfff4d6, 0x1e293b, 0.9));
  const sol = new THREE.DirectionalLight(0xffffff, 1.6);
  sol.position.set(3, 5, 4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(512, 512);
  escena.add(sol);
  const contra = new THREE.DirectionalLight(0x38bdf8, 0.6);
  contra.position.set(-4, 2, -3);
  escena.add(contra);

  const suelo = new THREE.Mesh(
    new THREE.CircleGeometry(2, 32),
    new THREE.ShadowMaterial({ opacity: 0.35 })
  );
  suelo.rotation.x = -Math.PI / 2;
  suelo.receiveShadow = true;
  escena.add(suelo);

  let monster = null;
  let animActual = 'idle';
  let tAnim = 0;
  let miraIzq = false;
  let animationFrameId = null;
  let visible = !document.hidden;

  function liberarMonsterAnterior() {
    if (!monster) return;
    escena.remove(monster.grupo);
    monster.grupo.traverse((objeto) => {
      if (objeto.geometry) objeto.geometry.dispose();
      if (objeto.material) {
        const materiales = Array.isArray(objeto.material) ? objeto.material : [objeto.material];
        materiales.forEach((material) => material.dispose());
      }
    });
    monster = null;
  }

  function montar() {
    liberarMonsterAnterior();
    const est = estado();
    const id = est ? est.species : 'leopardo';
    if (tiene3D(id)) {
      monster = crearCuadrupedo(id, { stage: est ? est.stage : 1 });
      monster.mirar(miraIzq);
      escena.add(monster.grupo);
    }
    // Sin modelo 3D para esta especie: vuelve el sprite SVG
    contenedor.classList.toggle('activo', !!monster);
    if (sprite) sprite.style.display = monster ? 'none' : '';
    if (monster) iniciarBucle();
    else detenerBucle();
  }
  montar();

  window.pet3d = {
    play(nombre) { animActual = nombre; tAnim = 0; },
    remontar: montar,
    mirarIzquierda(si) { miraIzq = !!si; if (monster) monster.mirar(miraIzq); }
  };

  const reloj = new THREE.Clock();

  function bucle() {
    animationFrameId = null;
    if (!visible || !monster) return;

    const dt = reloj.getDelta();
    tAnim += dt;
    const est = estado();
    monster.actualizar(animActual, tAnim, reloj.elapsedTime, animoDe(est));
    if (animActual !== 'idle' && tAnim > monster.duracion(animActual)) {
      animActual = 'idle';
      tAnim = 0;
    }
    renderer.render(escena, camara);
    animationFrameId = requestAnimationFrame(bucle);
  }

  function iniciarBucle() {
    if (visible && monster && animationFrameId === null) {
      animationFrameId = requestAnimationFrame(bucle);
    }
  }

  function detenerBucle() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible) iniciarBucle();
    else detenerBucle();
  });

  window.addEventListener('pagehide', () => {
    detenerBucle();
    if (resizeObserver) resizeObserver.disconnect();
    else window.removeEventListener('resize', ajustarRender);
  }, { once: true });
  // Si el navegador restaura la página desde BFCache, reanudar el render.
  window.addEventListener('pageshow', () => {
    visible = !document.hidden;
    if (visible) iniciarBucle();
  });

}
