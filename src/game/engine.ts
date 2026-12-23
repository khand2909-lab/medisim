import * as THREE from "three";
import { isDown, moveAxes, setProbe } from "@/game/input";

export type SpawnId = "corridor" | "gp";
export type Place = "ed" | "gp";

type Wall = { minX: number; maxX: number; minZ: number; maxZ: number };

const WALLS: Wall[] = [
  { minX: -2.75, maxX: -2.35, minZ: -4.1, maxZ: -1.2 },
  { minX: -2.75, maxX: -2.35, minZ: 1.9, maxZ: 6.0 },
  { minX: 2.35, maxX: 2.75, minZ: -4.1, maxZ: -1.2 },
  { minX: 2.35, maxX: 2.75, minZ: 1.9, maxZ: 6.0 },
  { minX: -11.3, maxX: -1.45, minZ: -4.25, maxZ: -3.85 },
  { minX: 1.45, maxX: 11.3, minZ: -4.25, maxZ: -3.85 },
  { minX: -8.35, maxX: -6.05, minZ: -0.5, maxZ: 0.9 },
  { minX: -1.15, maxX: 1.15, minZ: 4.85, maxZ: 6.35 },
];

const BEDS = {
  ed: { x: -7.2, z: 0.2 },
  gp: { x: 7.5, z: 0.15 },
};

let paintMonitor: ((lines: string[]) => void) | null = null;

export function pushMonitor(lines: string[]) {
  paintMonitor?.(lines);
}

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function resolve(x: number, z: number) {
  const radius = 0.34;
  let px = clamp(x, -11.15, 11.15);
  let pz = clamp(z, -13.05, 7.15);
  for (const wall of WALLS) {
    const minX = wall.minX - radius;
    const maxX = wall.maxX + radius;
    const minZ = wall.minZ - radius;
    const maxZ = wall.maxZ + radius;
    if (px > minX && px < maxX && pz > minZ && pz < maxZ) {
      const left = px - minX;
      const right = maxX - px;
      const near = pz - minZ;
      const far = maxZ - pz;
      const min = Math.min(left, right, near, far);
      if (min === left) px = minX;
      else if (min === right) px = maxX;
      else if (min === near) pz = minZ;
      else pz = maxZ;
    }
  }
  return { x: px, z: pz };
}

export function mountHospital(
  canvas: HTMLCanvasElement,
  opts: {
    spawn: SpawnId;
    onNear: (place: Place | null) => void;
    onInteract: (place: Place) => void;
    onError: (message: string) => void;
  },
) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch {
    opts.onError("This browser could not start the 3D ward. The case notes still work.");
    return () => {};
  }
  if (!renderer.getContext()) {
    opts.onError("WebGL is unavailable. Use the case panel — it does not need 3D.");
    renderer.dispose();
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#d5ebe6");
  scene.fog = new THREE.Fog("#d5ebe6", 20, 46);

  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 80);
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const matCache = new Map<number, THREE.MeshStandardMaterial>();

  function material(color: number, emissive = 0) {
    const key = color + emissive * 17;
    const cached = matCache.get(key);
    if (cached) return cached;
    const created = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.86,
      metalness: 0.02,
      emissive,
      emissiveIntensity: emissive ? 0.45 : 0,
    });
    matCache.set(key, created);
    materials.push(created);
    return created;
  }

  function box(w: number, h: number, d: number, color: number, x: number, y: number, z: number, emissive = 0) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material(color, emissive));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  function standing(top: number, skin: number, hair: number, legs: number) {
    const group = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.26), material(top));
    torso.position.y = 1.05;
    torso.castShadow = true;
    group.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), material(skin));
    head.position.y = 1.52;
    head.castShadow = true;
    group.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.168, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), material(hair));
    cap.position.y = 1.56;
    group.add(cap);
    const eyeGeo = new THREE.SphereGeometry(0.022, 8, 8);
    geometries.push(eyeGeo);
    const eyeMat = material(0x1c2428);
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(side * 0.055, 1.54, 0.13);
      group.add(eye);
    }
    const hipL = new THREE.Group();
    const hipR = new THREE.Group();
    hipL.position.set(-0.12, 0.74, 0);
    hipR.position.set(0.12, 0.74, 0);
    const legGeo = new THREE.BoxGeometry(0.13, 0.46, 0.14);
    geometries.push(legGeo);
    const legMat = material(legs);
    const legL = new THREE.Mesh(legGeo, legMat);
    const legR = new THREE.Mesh(legGeo, legMat);
    legL.position.y = -0.23;
    legR.position.y = -0.23;
    legL.castShadow = true;
    legR.castShadow = true;
    hipL.add(legL);
    hipR.add(legR);
    group.add(hipL, hipR);
    const armGeo = new THREE.BoxGeometry(0.1, 0.46, 0.1);
    geometries.push(armGeo);
    const armMat = material(top);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(armGeo, armMat);
      arm.position.set(side * 0.32, 1.02, 0);
      arm.castShadow = true;
      group.add(arm);
    }
    geometries.push(torso.geometry, head.geometry, cap.geometry);
    return { group, hipL, hipR };
  }

  box(24, 0.2, 22, 0xd7e0dc, 0, -0.1, -3);
  box(8.4, 0.04, 9.6, 0xd5ebe7, -6.9, 0.02, 0.8);
  box(8.4, 0.04, 9.6, 0xe7f0ea, 6.9, 0.02, 0.8);
  box(16, 0.04, 8.4, 0xe4ece8, 0, 0.02, -8.6);
  box(4.6, 0.04, 12, 0xf4f7f5, 0, 0.03, 1.2);

  const wallColor = 0xf7f6f2;
  const teal = 0x0e7c72;
  box(0.28, 2.8, 22, wallColor, -11.4, 1.4, -3);
  box(0.28, 2.8, 22, wallColor, 11.4, 1.4, -3);
  box(23, 2.8, 0.28, wallColor, 0, 1.4, 7.3);
  box(23, 2.8, 0.28, wallColor, 0, 1.4, -13.2);
  box(0.28, 2.8, 2.8, wallColor, -2.55, 1.4, -2.65);
  box(0.28, 2.8, 4.0, wallColor, -2.55, 1.4, 3.95);
  box(0.28, 2.8, 2.8, wallColor, 2.55, 1.4, -2.65);
  box(0.28, 2.8, 4.0, wallColor, 2.55, 1.4, 3.95);
  box(9.6, 2.8, 0.28, wallColor, -6.4, 1.4, -4.05);
  box(9.6, 2.8, 0.28, wallColor, 6.4, 1.4, -4.05);
  box(0.18, 2.2, 0.08, teal, -2.38, 1.5, 0.35);
  box(0.18, 2.2, 0.08, teal, 2.38, 1.5, 0.35);

  for (const side of [-1, 1]) {
    box(0.12, 1.5, 2.2, 0xb7dfe6, side * 11.22, 1.7, -8, 0x8fc8d4);
    box(0.12, 1.5, 2.2, 0xb7dfe6, side * 11.22, 1.7, 2.2, 0x8fc8d4);
  }

  box(2.1, 0.28, 0.95, 0xe7e2da, -7.2, 0.62, 0.2);
  box(2.1, 0.12, 0.95, 0xf7f4ef, -7.2, 0.8, 0.2);
  box(0.12, 0.7, 0.9, 0xd9d3cb, -8.15, 0.35, 0.2);
  box(0.12, 0.7, 0.9, 0xd9d3cb, -6.25, 0.35, 0.2);
  const patient = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.42), material(0xd7ebe4));
  body.position.set(-7.15, 1.02, 0.2);
  const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), material(0xc68642));
  pHead.position.set(-6.52, 1.12, 0.2);
  patient.add(body, pHead);
  geometries.push(body.geometry, pHead.geometry);
  scene.add(patient);
  box(0.35, 1.15, 0.35, 0xc5ced1, -5.7, 0.7, 1.15);
  const screenGeo = new THREE.PlaneGeometry(0.62, 0.42);
  geometries.push(screenGeo);
  const screenCanvas = document.createElement("canvas");
  screenCanvas.width = 256;
  screenCanvas.height = 160;
  const screenCtx = screenCanvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  textures.push(screenTex);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  materials.push(screenMat);
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(-5.7, 1.35, 1.34);
  scene.add(screen);
  box(0.45, 0.35, 0.35, 0x2a3336, -5.7, 1.15, 1.15);

  function paint(lines: string[]) {
    if (!screenCtx) return;
    screenCtx.fillStyle = "#12352f";
    screenCtx.fillRect(0, 0, 256, 160);
    screenCtx.fillStyle = "#b6f2c8";
    screenCtx.font = "600 22px sans-serif";
    lines.slice(0, 6).forEach((line, index) => {
      screenCtx.fillText(line, 12, 28 + index * 24);
    });
    screenTex.needsUpdate = true;
  }
  paintMonitor = paint;
  paint(["HR --", "BP --", "SpO2 --"]);

  for (const [index, x] of [-4, 0, 4].entries()) {
    box(1.7, 0.22, 0.8, 0xe7e2da, x, 0.55, -9);
    box(1.7, 0.1, 0.8, 0xf7f4ef, x, 0.7, -9);
    const sleeper = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.36), material(index === 1 ? 0xf0d2b4 : 0xd5e4ea));
    sleeper.position.set(x, 0.9, -9);
    scene.add(sleeper);
    geometries.push(sleeper.geometry);
  }

  box(1.4, 0.75, 0.7, 0xb08968, 0, 0.4, 5.6);
  box(0.7, 0.08, 0.5, 0x2c3336, 0, 0.82, 5.45);

  box(1.5, 0.08, 0.7, 0xb08968, 7.4, 0.78, -0.7);
  box(0.45, 0.5, 0.45, 0xc4a574, 6.3, 0.28, 1.15);
  const clinic = standing(0xe7d7c8, 0x8d5524, 0x2a2118, 0x3d4c59);
  clinic.group.position.set(7.5, 0, 0.15);
  clinic.group.rotation.y = Math.PI * 0.15;
  scene.add(clinic.group);

  const nurse = standing(0x148f86, 0xe0ac69, 0x3b2718, 0x148f86);
  nurse.group.position.set(-4.3, 0, 1.55);
  nurse.group.rotation.y = Math.PI * 0.85;
  scene.add(nurse.group);

  const doctor = standing(0xf7f7f5, 0xd7a57a, 0x4a3428, 0x2f3d4a);
  const spawn = opts.spawn === "gp" ? { x: 6.2, z: 2.55, yaw: -0.47 } : { x: 0, z: 2.6, yaw: 0 };
  doctor.group.position.set(spawn.x, 0, spawn.z);
  scene.add(doctor.group);

  const hemi = new THREE.HemisphereLight(0xe7f4f1, 0xd9c8ae, 0.85);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff8ef, 1.15);
  sun.position.set(10, 18, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  scene.add(sun);

  function sign(text: string, x: number, z: number) {
    const board = document.createElement("canvas");
    board.width = 256;
    board.height = 96;
    const ctx = board.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0e7c72";
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = "#f3f6f5";
    ctx.font = "600 40px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 50);
    const texture = new THREE.CanvasTexture(board);
    textures.push(texture);
    const spriteMat = new THREE.SpriteMaterial({ map: texture });
    materials.push(spriteMat);
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(x, 2.25, z);
    sprite.scale.set(1.7, 0.64, 1);
    scene.add(sprite);
  }
  sign("EMERGENCY", -6.2, 3.3);
  sign("WARD", 0, -5.1);
  sign("CLINIC", 6.6, 3.3);

  let camYaw = spawn.yaw;
  let camPitch = 0.42;
  let charYaw = spawn.yaw;
  let px = spawn.x;
  let pz = spawn.z;
  let phase = 0;
  let near: Place | null = null;
  let wasE = false;
  const camPos = new THREE.Vector3();
  const timer = new THREE.Timer();
  timer.connect(document);

  function resize() {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth || canvas.clientWidth || 1;
    const height = parent?.clientHeight || canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();
  const observer = new ResizeObserver(resize);
  if (canvas.parentElement) observer.observe(canvas.parentElement);

  let dragging = false;
  function onDown(event: PointerEvent) {
    if (event.button !== 0) return;
    dragging = true;
    canvas.setPointerCapture(event.pointerId);
  }
  function onPointer(event: PointerEvent) {
    if (!dragging) return;
    camYaw -= event.movementX * 0.005;
    camPitch = clamp(camPitch + event.movementY * 0.003, 0.18, 1.05);
  }
  function onUp() {
    dragging = false;
  }
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onPointer);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  let raf = 0;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    timer.update(now);
    const dt = Math.min(0.05, timer.getDelta());
    const axes = moveAxes();
    const sprint = isDown("ShiftLeft") || isDown("ShiftRight");
    const fx = -Math.sin(camYaw);
    const fz = -Math.cos(camYaw);
    const rx = Math.cos(camYaw);
    const rz = -Math.sin(camYaw);
    let mx = axes.x * rx + axes.y * fx;
    let mz = axes.x * rz + axes.y * fz;
    const length = Math.hypot(mx, mz);
    if (length > 1) {
      mx /= length;
      mz /= length;
    }
    const moving = length > 0.08;
    const speed = (sprint ? 6 : 3.6) * (moving ? Math.min(1, length) : 0);
    const beforeX = px;
    const beforeZ = pz;
    const next = resolve(px + mx * speed * dt, pz + mz * speed * dt);
    px = next.x;
    pz = next.z;
    const actual = dt > 0 ? Math.hypot(px - beforeX, pz - beforeZ) / dt : 0;
    if (moving) {
      const desired = Math.atan2(-mx, -mz);
      const diff = Math.atan2(Math.sin(desired - charYaw), Math.cos(desired - charYaw));
      const step = 7 * dt;
      charYaw += Math.abs(diff) <= step ? diff : Math.sign(diff) * step;
    }
    doctor.group.position.set(px, 0, pz);
    doctor.group.rotation.set(0, charYaw + Math.PI, 0);
    phase += dt * (6 + actual);
    const swing = moving ? Math.sin(phase) * Math.min(0.65, actual * 0.18) : 0;
    doctor.hipL.rotation.x = swing;
    doctor.hipR.rotation.x = -swing;
    nurse.group.position.y = Math.sin(now * 0.002) * 0.02;

    const horiz = Math.cos(camPitch);
    const dist = 5.1;
    const targetX = px + Math.sin(camYaw) * dist * horiz;
    const targetY = 1.05 + Math.sin(camPitch) * dist;
    const targetZ = pz + Math.cos(camYaw) * dist * horiz;
    const blend = 1 - Math.exp(-8 * Math.max(dt, 0.008));
    if (camPos.lengthSq() === 0) camPos.set(targetX, targetY, targetZ);
    camPos.x += (targetX - camPos.x) * blend;
    camPos.y += (targetY - camPos.y) * blend;
    camPos.z += (targetZ - camPos.z) * blend;
    camera.position.copy(camPos);
    camera.lookAt(px, 1.15, pz);

    const edDist = Math.hypot(px - BEDS.ed.x, pz - BEDS.ed.z);
    const gpDist = Math.hypot(px - BEDS.gp.x, pz - BEDS.gp.z);
    const nextNear: Place | null = edDist < 3.3 ? "ed" : gpDist < 3.3 ? "gp" : null;
    if (nextNear !== near) {
      near = nextNear;
      opts.onNear(near);
    }
    const pressed = isDown("KeyE");
    if (pressed && !wasE && near) opts.onInteract(near);
    wasE = pressed;
    setProbe(charYaw, actual);
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onPointer);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    observer.disconnect();
    timer.dispose();
    if (paintMonitor === paint) paintMonitor = null;
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((item) => item.dispose());
    textures.forEach((texture) => texture.dispose());
    renderer.dispose();
    setProbe(0, 0);
  };
}
