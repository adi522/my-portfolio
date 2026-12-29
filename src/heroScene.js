import * as THREE from "three";

/**
 * Particle sphere + wireframe shell for the hero.
 * Returns a dispose function. Renders only while the hero is on screen
 * and the tab is visible, drops particle count on phones, and bails out
 * silently if WebGL is unavailable.
 */
export function createHeroScene(canvas, hero) {
  if (!canvas || !hero) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
  } catch (err) {
    canvas.style.display = "none";
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
  camera.position.z = 6.2;

  const group = new THREE.Group();
  scene.add(group);

  const COUNT = window.innerWidth < 720 ? 1400 : 2600;
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const c1 = new THREE.Color("#6366f1");
  const c2 = new THREE.Color("#22d3ee");
  const c3 = new THREE.Color("#e879f9");

  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = Math.PI * (3 - Math.sqrt(5)) * i;
    const r = 2.05 + (Math.random() - 0.5) * 0.14;
    positions[i * 3] = Math.cos(theta) * radius * r;
    positions[i * 3 + 1] = y * r;
    positions[i * 3 + 2] = Math.sin(theta) * radius * r;

    const t = (y + 1) / 2;
    const col = t < 0.5 ? c1.clone().lerp(c2, t * 2) : c2.clone().lerp(c3, (t - 0.5) * 2);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );
  group.add(points);

  const shellGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.35, 1));
  const shellMat = new THREE.LineBasicMaterial({
    color: 0x8b8ff5,
    transparent: true,
    opacity: 0.13,
  });
  const shell = new THREE.LineSegments(shellGeo, shellMat);
  group.add(shell);

  const glowGeo = new THREE.PlaneGeometry(9, 9);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x4f46e5,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.position.z = -2.5;
  scene.add(glow);

  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let baseOpacity = 0.95;

  const onPointer = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w > 900;
    group.position.y = wide ? 0.1 : 0.45;
    group.scale.setScalar(wide ? 1 : 0.78);
    baseOpacity = wide ? 0.95 : 0.5;
    canvas.style.opacity = String(baseOpacity);
  };
  resize();
  window.addEventListener("resize", resize);

  let visible = true;
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  observer.observe(hero);

  const clock = new THREE.Clock();
  let frame = 0;
  const tick = () => {
    frame = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = clock.getElapsedTime();
    target.x += (pointer.y * 0.35 - target.x) * 0.05;
    target.y += (pointer.x * 0.5 - target.y) * 0.05;
    group.rotation.x = target.x + Math.sin(t * 0.18) * 0.05;
    group.rotation.y = target.y + t * 0.055;
    shell.rotation.z = -t * 0.03;
    const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 800)));
    canvas.style.opacity = String(baseOpacity * (1 - p * 0.9));
    group.scale.setScalar((window.innerWidth > 900 ? 1 : 0.78) * (1 - p * 0.12));
    renderer.render(scene, camera);
  };
  tick();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
    pGeo.dispose();
    shellGeo.dispose();
    shellMat.dispose();
    glowGeo.dispose();
    glowMat.dispose();
    renderer.dispose();
    renderer.forceContextLoss?.();
  };
}
