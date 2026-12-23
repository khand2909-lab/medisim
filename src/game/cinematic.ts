import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

export type ShotId = "corridor" | "approach" | "resus" | "ward" | "clinic" | "run" | "office";

export type MonitorRead = {
  hr: number;
  spo2: number;
  sbp: number;
  dbp: number;
  rr: number;
  temp: number;
  news: number;
  oxygen: boolean;
};

type Pose = { x: number; y: number; z: number; lx: number; ly: number; lz: number; fov: number };

const SHOTS: Record<ShotId, { pose: Pose; duration: number }> = {
  corridor: { pose: { x: 0.18, y: 1.62, z: 0.35, lx: -0.05, ly: 1.38, lz: 14, fov: 56 }, duration: 2.2 },
  approach: { pose: { x: -0.25, y: 1.6, z: 4.15, lx: -4.8, ly: 1.15, lz: 7.9, fov: 52 }, duration: 2.3 },
  resus: { pose: { x: -2.85, y: 1.52, z: 10.55, lx: -5.2, ly: 1.02, lz: 7.45, fov: 48 }, duration: 1.75 },
  ward: { pose: { x: 3.25, y: 1.58, z: 18.65, lx: 5.45, ly: 0.92, lz: 16.05, fov: 50 }, duration: 1.7 },
  clinic: { pose: { x: 4.05, y: 1.5, z: 22.45, lx: 6.25, ly: 1.16, lz: 24.7, fov: 46 }, duration: 1.7 },
  run: { pose: { x: 0.02, y: 1.58, z: 12.7, lx: 0.72, ly: 0.88, lz: 16.15, fov: 68 }, duration: 1.0 },
  office: { pose: { x: -3.85, y: 1.5, z: 22.4, lx: -6.25, ly: 1.16, lz: 24.65, fov: 46 }, duration: 1.8 },
};

const GradeShader = {
  name: "MedsimGrade",
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = (col - 0.5) * 1.04 + 0.5;
      col += vec3(0.028, 0.01, -0.016) * smoothstep(0.3, 0.95, l);
      col += vec3(-0.01, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.4, l));
      float g = (hash(vUv * vec2(1400.0, 800.0) + fract(time * 0.13)) - 0.5) * 0.028;
      col += g;
      float vig = smoothstep(0.92, 0.32, length(vUv - 0.5));
      col *= mix(0.82, 1.0, vig);
      gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
    }
  `,
};

function asset(path: string) {
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
  return `${prefix}${path}`;
}

function std(color: number, roughness: number, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function phys(color: number, roughness: number, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0, ...extra });
}

function meterUv(geo: THREE.BufferGeometry, width: number, height: number, tile = 1.45) {
  const uv = geo.attributes.uv;
  if (!uv) return;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * (width / tile), uv.getY(i) * (height / tile));
  uv.needsUpdate = true;
}

function addMesh(geo: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D, shadow = false) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function limb(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, radius: number, material: THREE.Material) {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const shaft = Math.max(0.02, len - radius * 2);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, shaft, 4, 10), material);
  mesh.position.copy(mid);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeHead(parent: THREE.Object3D, o: { skin: THREE.Material; hair: THREE.Material; closed?: boolean; eye?: number; hairStyle: "short" | "bun" | "thin" }) {
  const g = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.104, 28, 20), o.skin);
  skull.scale.set(0.9, 1.08, 0.96);
  skull.castShadow = true;
  g.add(skull);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), o.skin);
  jaw.scale.set(1.2, 0.62, 0.9);
  jaw.position.set(0, -0.055, 0.028);
  g.add(jaw);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), o.skin);
    ear.scale.set(0.42, 1, 0.65);
    ear.position.set(s * 0.092, -0.008, 0);
    g.add(ear);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), o.skin);
  nose.scale.set(0.8, 0.65, 1.35);
  nose.position.set(0, -0.01, 0.096);
  g.add(nose);
  const lip = std(0x9a534c, 0.42);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.007, 0.008), lip);
  mouth.position.set(0, -0.042, 0.092);
  g.add(mouth);
  if (o.closed) {
    for (const s of [-1, 1]) {
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), o.skin);
      lid.scale.set(1.35, 0.32, 0.55);
      lid.position.set(s * 0.034, 0.02, 0.092);
      g.add(lid);
      const lash = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.0035, 0.005), std(0x3a2c28, 0.6));
      lash.position.set(s * 0.034, 0.027, 0.102);
      g.add(lash);
    }
  } else {
    const white = std(0xf3f6f8, 0.22);
    const irisM = std(o.eye ?? 0x3e5a48, 0.28);
    const pupilM = std(0x0c0c0c, 0.2);
    const glintM = std(0xffffff, 0.05);
    for (const s of [-1, 1]) {
      addMesh(new THREE.SphereGeometry(0.015, 12, 8), white, s * 0.034, 0.02, 0.088, g);
      addMesh(new THREE.SphereGeometry(0.0075, 10, 8), irisM, s * 0.034, 0.02, 0.099, g);
      addMesh(new THREE.SphereGeometry(0.0036, 8, 6), pupilM, s * 0.034, 0.02, 0.104, g);
      addMesh(new THREE.SphereGeometry(0.0022, 6, 4), glintM, s * 0.037, 0.024, 0.106, g);
      const brow = addMesh(new THREE.BoxGeometry(0.03, 0.005, 0.007), o.hair, s * 0.036, 0.05, 0.088, g);
      brow.rotation.z = s * -0.2;
    }
  }
  if (o.hairStyle === "bun") {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), o.hair);
    cap.scale.set(1, 0.58, 1.02);
    cap.position.set(0, 0.05, -0.012);
    g.add(cap);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), o.hair);
    bun.position.set(0, 0.012, -0.095);
    g.add(bun);
  } else if (o.hairStyle === "thin") {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.108, 14, 10), o.hair);
    cap.scale.set(1.02, 0.28, 0.98);
    cap.position.set(0, 0.07, -0.01);
    g.add(cap);
  } else {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), o.hair);
    cap.scale.set(1.0, 0.48, 1.02);
    cap.position.set(0, 0.052, -0.015);
    g.add(cap);
  }
  parent.add(g);
  return g;
}

function standing(parent: THREE.Object3D, o: { x: number; z: number; rotY: number; skin: THREE.Material; cloth: THREE.Material; hair: THREE.Material; shoe: THREE.Material; hairStyle: "short" | "bun" | "thin"; eye?: number; seated?: boolean }) {
  const g = new THREE.Group();
  const hip = o.seated ? 0.58 : 0.92;
  const shoulder = hip + 0.46;
  if (!o.seated) {
    limb(g, new THREE.Vector3(-0.09, 0.08, 0.02), new THREE.Vector3(-0.09, 0.48, 0), 0.058, o.cloth);
    limb(g, new THREE.Vector3(0.09, 0.08, 0.02), new THREE.Vector3(0.09, 0.48, 0), 0.058, o.cloth);
    limb(g, new THREE.Vector3(-0.09, 0.48, 0), new THREE.Vector3(-0.08, hip, 0), 0.072, o.cloth);
    limb(g, new THREE.Vector3(0.09, 0.48, 0), new THREE.Vector3(0.08, hip, 0), 0.072, o.cloth);
    addMesh(new THREE.BoxGeometry(0.1, 0.05, 0.2), o.shoe, -0.09, 0.035, 0.04, g);
    addMesh(new THREE.BoxGeometry(0.1, 0.05, 0.2), o.shoe, 0.09, 0.035, 0.04, g);
  }
  const chest = addMesh(new THREE.CapsuleGeometry(0.15, 0.26, 6, 12), o.cloth, 0, hip + 0.26, 0, g, true);
  addMesh(new THREE.SphereGeometry(0.125, 14, 10), o.cloth, 0, hip, 0, g, true);
  limb(g, new THREE.Vector3(-0.2, shoulder, 0), new THREE.Vector3(-0.24, shoulder - 0.28, 0.04), 0.046, o.cloth);
  limb(g, new THREE.Vector3(0.2, shoulder, 0), new THREE.Vector3(0.24, shoulder - 0.26, 0.05), 0.046, o.cloth);
  limb(g, new THREE.Vector3(-0.24, shoulder - 0.28, 0.04), new THREE.Vector3(-0.18, shoulder - 0.54, 0.06), 0.038, o.skin);
  limb(g, new THREE.Vector3(0.24, shoulder - 0.26, 0.05), new THREE.Vector3(0.16, shoulder - 0.52, 0.08), 0.038, o.skin);
  addMesh(new THREE.SphereGeometry(0.038, 8, 6), o.skin, -0.17, shoulder - 0.56, 0.07, g);
  addMesh(new THREE.SphereGeometry(0.038, 8, 6), o.skin, 0.15, shoulder - 0.54, 0.09, g);
  addMesh(new THREE.CylinderGeometry(0.046, 0.052, 0.08, 10), o.skin, 0, shoulder + 0.08, 0, g);
  const head = makeHead(g, { skin: o.skin, hair: o.hair, hairStyle: o.hairStyle, eye: o.eye });
  head.position.y = shoulder + 0.22;
  g.position.set(o.x, 0, o.z);
  g.rotation.y = o.rotY;
  parent.add(g);
  return { group: g, chest };
}

function patientOnBed(bed: THREE.Object3D, skin: THREE.Material, gown: THREE.Material, hair: THREE.Material, blanket: THREE.Material) {
  const y = 0.8;
  const chest = addMesh(new THREE.CapsuleGeometry(0.16, 0.34, 6, 12), gown, 0, y + 0.02, -0.22, bed, true);
  chest.rotation.x = Math.PI / 2;
  addMesh(new THREE.SphereGeometry(0.15, 14, 10), gown, 0, y, 0.02, bed, true);
  const head = makeHead(bed, { skin, hair, hairStyle: "short", closed: true });
  head.position.set(0, y + 0.22, -0.58);
  head.rotation.x = -0.2;
  head.scale.setScalar(1.12);
  addMesh(new THREE.BoxGeometry(0.46, 0.1, 0.5), gown, 0, y + 0.08, -0.18, bed, true);
  addMesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 8), skin, 0, y + 0.05, -0.48, bed);
  limb(bed, new THREE.Vector3(-0.2, y, -0.28), new THREE.Vector3(-0.34, y - 0.02, 0.02), 0.045, skin);
  limb(bed, new THREE.Vector3(0.2, y, -0.28), new THREE.Vector3(0.32, y - 0.01, 0.0), 0.045, skin);
  limb(bed, new THREE.Vector3(-0.34, y - 0.02, 0.02), new THREE.Vector3(-0.18, y + 0.01, 0.22), 0.038, skin);
  limb(bed, new THREE.Vector3(0.32, y - 0.01, 0.0), new THREE.Vector3(0.16, y + 0.02, 0.2), 0.038, skin);
  addMesh(new THREE.SphereGeometry(0.038, 8, 6), skin, -0.16, y + 0.02, 0.24, bed);
  addMesh(new THREE.SphereGeometry(0.038, 8, 6), skin, 0.15, y + 0.02, 0.22, bed);
  const band = addMesh(new THREE.TorusGeometry(0.028, 0.006, 6, 12), std(0xb4232c, 0.45), -0.2, y + 0.01, 0.16, bed);
  band.rotation.y = Math.PI / 2;
  addMesh(new THREE.BoxGeometry(0.86, 0.07, 1.15), blanket, 0, y + 0.06, 0.48, bed);
  addMesh(new THREE.BoxGeometry(0.22, 0.012, 0.05), std(0xe6d2b8, 0.6), 0.14, y + 0.04, 0.2, bed);
  for (const s of [-1, 1]) {
    const tube = addMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.12, 6), std(0xd7ece4, 0.4), s * 0.03, y + 0.18, -0.58, bed);
    tube.rotation.z = s * 0.9;
    tube.rotation.x = 0.4;
  }
  return chest;
}

function signTexture(title: string, sub: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 168;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#005eb8";
  ctx.fillRect(0, 0, 512, 168);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 72px sans-serif";
  ctx.fillText(title, 28, 86);
  ctx.font = "28px sans-serif";
  ctx.globalAlpha = 0.85;
  ctx.fillText(sub, 28, 132);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function ceilingTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = "#d5d0c6";
  ctx.lineWidth = 6;
  for (let i = 0; i <= 4; i += 1) {
    const p = (i / 4) * 512;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function woodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#8d623f";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 1) {
    const n = Math.sin(y * 0.35) * 8 + Math.sin(y * 0.11) * 14;
    ctx.strokeStyle = `rgba(70,40,22,${0.08 + (y % 9) * 0.01})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y + n * 0.05);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function skyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, "#9eb8cc");
  sky.addColorStop(0.55, "#d5d0c4");
  sky.addColorStop(1, "#b7b1a4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = "#8b928c";
  const blocks: [number, number, number][] = [
    [10, 90, 150],
    [110, 50, 190],
    [180, 110, 120],
    [300, 70, 170],
    [390, 100, 140],
  ];
  for (const [x, w, h] of blocks) ctx.fillRect(x, 320 - h, w, h);
  ctx.fillStyle = "#6f7672";
  ctx.fillRect(0, 250, 512, 70);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function contactTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  g.addColorStop(0, "rgba(0,0,0,0.45)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function heightToNormal(source: HTMLCanvasElement) {
  const w = source.width;
  const h = source.height;
  const src = source.getContext("2d");
  if (!src) return null;
  const img = src.getImageData(0, 0, w, h);
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const octx = out.getContext("2d");
  if (!octx) return null;
  const data = octx.createImageData(w, h);
  const sample = (x: number, y: number) => img.data[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = (sample(x - 1, y) - sample(x + 1, y)) * 2.2;
      const dy = (sample(x, y - 1) - sample(x, y + 1)) * 2.2;
      const i = (y * w + x) * 4;
      data.data[i] = (dx * 0.5 + 0.5) * 255;
      data.data[i + 1] = (dy * 0.5 + 0.5) * 255;
      data.data[i + 2] = 255;
      data.data[i + 3] = 255;
    }
  }
  octx.putImageData(data, 0, 0);
  const tex = new THREE.CanvasTexture(out);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function paintMonitor(ctx: CanvasRenderingContext2D | null, canvas: HTMLCanvasElement, tex: THREE.CanvasTexture, read: MonitorRead | null, phase: number) {
  if (!ctx) return;
  ctx.fillStyle = "#06110d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#1ee07a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  const hr = read?.hr ?? 82;
  for (let i = 0; i < 90; i += 1) {
    const t = i / 89;
    const p = (t * 3.2 + phase) % 1;
    let spike = 0;
    if (p > 0.12 && p < 0.15) spike = -16;
    else if (p >= 0.15 && p < 0.18) spike = 52;
    else if (p >= 0.18 && p < 0.23) spike = -24;
    const x = 10 + t * 492;
    const y = 78 + spike + Math.sin(t * 18 + phase * 6) * 2;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = "#7ec8ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 70; i += 1) {
    const t = i / 69;
    const y = 210 + Math.sin(t * Math.PI * 2 * 3 + phase * 4) * 10 * Math.sin(t * Math.PI);
    const x = 10 + t * 300;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.font = "600 54px sans-serif";
  ctx.fillStyle = hr > 110 ? "#ff5d5d" : "#3dff9a";
  ctx.fillText(read ? String(Math.round(read.hr)) : "—", 18, 168);
  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#8dffe0";
  ctx.fillText("HR", 18, 196);
  ctx.fillStyle = (read?.spo2 ?? 98) < 94 ? "#ff5d5d" : "#8fd0ff";
  ctx.font = "600 54px sans-serif";
  ctx.fillText(read ? String(Math.round(read.spo2)) : "—", 168, 168);
  ctx.font = "22px sans-serif";
  ctx.fillText(read?.oxygen ? "SpO2  O2" : "SpO2", 168, 196);
  ctx.fillStyle = "#f4f7f5";
  ctx.font = "32px sans-serif";
  if (read) {
    ctx.fillText(`${Math.round(read.sbp)}/${Math.round(read.dbp)}`, 18, 270);
    ctx.fillText(`RR ${Math.round(read.rr)}   ${read.temp.toFixed(1)}`, 200, 270);
    ctx.fillStyle = read.news >= 7 ? "#ff8a8a" : "#9dffc8";
    ctx.font = "600 28px sans-serif";
    ctx.fillText(`NEWS ${read.news}`, 360, 160);
  }
  tex.needsUpdate = true;
}

function monitorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex };
}

type Screen = ReturnType<typeof monitorTexture>;

function buildWorld(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const wallMat = std(0xf3eee6, 0.9);
  wallMat.side = THREE.DoubleSide;
  const floorMat = phys(0xb7b1a6, 0.62, { clearcoat: 0.08, clearcoatRoughness: 0.4, metalness: 0.02, envMapIntensity: 0.35 });
  const ceilMat = std(0xf7f4ee, 0.95);
  const dado = std(0xd5e3e0, 0.7);
  const skirting = std(0x5e584f, 0.8);
  const metal = phys(0xc5ccd2, 0.28, { metalness: 0.86, roughness: 0.28, envMapIntensity: 1 });
  const sheet = std(0xf6f3ec, 0.78);
  const gown = std(0x3f86a3, 0.7);
  const blanketMat = std(0x6aa0b4, 0.78);
  const scrubsMat = std(0x0c5c58, 0.72);
  const skinPatient = phys(0xc48462, 0.55, { sheen: 0.45, sheenColor: new THREE.Color(0xffcbb0), sheenRoughness: 0.45, emissive: new THREE.Color(0x2a1810), emissiveIntensity: 0.04 });
  const skinNurse = phys(0x8d5b3c, 0.48, { sheen: 0.7, sheenColor: new THREE.Color(0xffc8a8), sheenRoughness: 0.35, emissive: new THREE.Color(0x3a2418), emissiveIntensity: 0.08 });
  const skinConsult = phys(0xc49674, 0.5, { sheen: 0.5, sheenColor: new THREE.Color(0xffd0b4), sheenRoughness: 0.4, emissive: new THREE.Color(0x3a2a20), emissiveIntensity: 0.06 });
  const hairDark = std(0x1a1412, 0.7);
  const hairGrey = std(0x2a2420, 0.7);
  const hairConsult = std(0x3a342f, 0.6);
  const shoe = std(0xf2f2f0, 0.45);
  const shoeDark = std(0x2a2e30, 0.5);
  const clothDark = std(0x243034, 0.7);
  const shirt = std(0xe7e1d6, 0.7);
  const woodMat = std(0x8a5a38, 0.55);
  const trim = std(0x0e6a72, 0.45);
  const dark = std(0x1c2322, 0.4, 0.3);
  const red = std(0x9c2c2c, 0.48);
  const curtainMat = std(0xc9ddd8, 0.85);
  curtainMat.side = THREE.DoubleSide;

  const floorGeo = new THREE.PlaneGeometry(16.8, 32.6);
  meterUv(floorGeo, 16.8, 32.6, 1.6);
  floorGeo.rotateX(-Math.PI / 2);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.set(0, 0, 15.1);
  floor.receiveShadow = true;
  scene.add(floor);

  const ceilTex = ceilingTexture();
  if (ceilTex) {
    ceilTex.repeat.set(8, 14);
    ceilMat.map = ceilTex;
  }
  const ceilGeo = new THREE.PlaneGeometry(16.2, 32);
  ceilGeo.rotateX(Math.PI / 2);
  const ceil = new THREE.Mesh(ceilGeo, ceilMat);
  ceil.position.set(0, 2.82, 15);
  scene.add(ceil);

  const wood = woodTexture();
  if (wood) {
    wood.repeat.set(2, 1);
    woodMat.map = wood;
  }

  const shadowTex = contactTexture();
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex ?? undefined, transparent: true, depthWrite: false });
  const blob = (x: number, z: number, sx: number, sz: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), shadowMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.012, z);
    scene.add(mesh);
  };

  const wall = (length: number, x: number, z: number, rotY: number) => {
    const geo = new THREE.PlaneGeometry(length, 2.72);
    meterUv(geo, length, 2.72, 1.7);
    const mesh = new THREE.Mesh(geo, wallMat);
    mesh.position.set(x, 1.36, z);
    mesh.rotation.y = rotY;
    mesh.receiveShadow = true;
    scene.add(mesh);
    const runsAlongZ = Math.abs(Math.sin(rotY)) > 0.5;
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(length, 0.1, 0.06), skirting);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.045, 0.05), dado);
    if (runsAlongZ) {
      skirt.rotation.y = Math.PI / 2;
      rail.rotation.y = Math.PI / 2;
    }
    skirt.position.set(x, 0.05, z);
    rail.position.set(x, 1.05, z);
    skirt.receiveShadow = true;
    scene.add(skirt, rail);
  };

  const faceX = Math.PI / 2;
  const faceNegX = -Math.PI / 2;
  const segments: [number, number, number][] = [
    [-2.32, -0.6, 5.85],
    [-2.32, 11.05, 21.05],
    [-2.32, 26.75, 30.4],
    [2.32, -0.6, 13.95],
    [2.32, 19.25, 21.15],
    [2.32, 26.95, 30.4],
  ];
  for (const [x, z0, z1] of segments) wall(z1 - z0, x, (z0 + z1) / 2, x < 0 ? faceX : faceNegX);
  wall(16.4, 0, 30.35, Math.PI);
  wall(16.4, 0, -0.85, 0);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.008, 30), std(0x1c6d72, 0.5));
  stripe.position.set(0, 0.01, 15);
  scene.add(stripe);

  const hang = (title: string, sub: string, z: number) => {
    const tex = signTexture(title, sub);
    if (!tex) return;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.3), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
    plate.position.set(0, 2.38, z);
    plate.rotation.y = Math.PI;
    scene.add(plate);
  };
  hang("RESUS", "Bay 1  ·  majors", 6.15);
  hang("WARD 4", "Acute medical", 15.2);
  hang("CLINIC", "Outpatients", 22.4);

  for (const z of [2.2, 8.6, 13.2, 18.4, 24.2]) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(1.25, 0.04, 0.32),
      new THREE.MeshStandardMaterial({ color: 0xfff6e8, emissive: 0xffe7c4, emissiveIntensity: 0.35, roughness: 0.5 }),
    );
    panel.position.set(0, 2.74, z);
    scene.add(panel);
    const spot = new THREE.SpotLight(0xfff3e2, 3.2, 6.5, 0.85, 0.8, 1.8);
    spot.position.set(0, 2.7, z);
    spot.target.position.set(0, 0, z);
    scene.add(spot, spot.target);
  }

  const sky = skyTexture();
  const windowOn = (x: number, z: number, rotY: number) => {
    const frame = new THREE.Group();
    addMesh(new THREE.BoxGeometry(1.7, 0.06, 0.06), trim, 0, 0.85, 0, frame);
    addMesh(new THREE.BoxGeometry(1.7, 0.06, 0.06), trim, 0, -0.85, 0, frame);
    addMesh(new THREE.BoxGeometry(0.06, 1.76, 0.06), trim, -0.82, 0, 0, frame);
    addMesh(new THREE.BoxGeometry(0.06, 1.76, 0.06), trim, 0.82, 0, 0, frame);
    if (sky) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.6), new THREE.MeshBasicMaterial({ map: sky }));
      pane.position.z = -0.02;
      frame.add(pane);
    }
    for (let i = 0; i < 7; i += 1) {
      const slat = addMesh(new THREE.BoxGeometry(1.5, 0.012, 0.04), std(0xf7f4ee, 0.5), 0, 0.7 - i * 0.22, 0.04, frame);
      slat.rotation.x = -0.5;
    }
    frame.position.set(x, 1.55, z);
    frame.rotation.y = rotY;
    scene.add(frame);
  };

  const bedUnit = (x: number, z: number, nurseX: number, nurseZ: number, nurseRot: number, withMonitor: boolean) => {
    const bed = new THREE.Group();
    addMesh(new RoundedBoxGeometry(0.96, 0.08, 2.05, 2, 0.03), metal, 0, 0.48, 0, bed, true);
    addMesh(new RoundedBoxGeometry(0.9, 0.16, 1.95, 3, 0.04), sheet, 0, 0.58, 0, bed, true);
    addMesh(new RoundedBoxGeometry(0.42, 0.08, 0.28, 2, 0.03), sheet, 0, 0.72, -0.78, bed);
    addMesh(new THREE.BoxGeometry(0.9, 0.55, 0.06), std(0xe7e0d4, 0.6), 0, 0.7, -1.02, bed);
    for (const sx of [-0.42, 0.42]) {
      for (const sz of [-0.85, 0.85]) {
        addMesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 8), metal, sx, 0.24, sz, bed);
        const wheel = addMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 8), dark, sx, 0.05, sz, bed);
        wheel.rotation.z = Math.PI / 2;
      }
    }
    addMesh(new THREE.BoxGeometry(0.02, 0.16, 1.2), metal, 0.46, 0.78, 0.15, bed);
    addMesh(new THREE.BoxGeometry(0.02, 0.16, 1.2), metal, -0.46, 0.78, 0.15, bed);
    const chest = patientOnBed(bed, skinPatient, gown, hairGrey, blanketMat);
    chest.userData.who = "patient";
    bed.position.set(x, 0, z);
    scene.add(bed);
    blob(x, z, 1.3, 2.3);
    const nurse = standing(scene, { x: nurseX, z: nurseZ, rotY: nurseRot, skin: skinNurse, cloth: scrubsMat, hair: hairDark, shoe, hairStyle: "bun", eye: 0x4a3428 });
    nurse.chest.userData.who = "nurse";
    blob(nurseX, nurseZ, 0.7, 0.7);
    const scope = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.008, 6, 16), dark);
    scope.position.set(nurseX, 1.38, nurseZ);
    scope.rotation.x = Math.PI / 2;
    scene.add(scope);

    const pole = new THREE.Group();
    addMesh(new THREE.CylinderGeometry(0.015, 0.015, 1.7, 8), metal, 0, 0.85, 0, pole);
    addMesh(new THREE.SphereGeometry(0.05, 8, 6), std(0xd8efe6, 0.3), 0.08, 1.62, 0, pole);
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.2, 0.04),
      new THREE.MeshPhysicalMaterial({ color: 0xd7f3ea, roughness: 0.15, transmission: 0.35, transparent: true, opacity: 0.85 }),
    );
    bag.position.set(0.08, 1.5, 0);
    pole.add(bag);
    pole.position.set(x - 0.7, 0, z - 0.55);
    scene.add(pole);

    let screen: Screen | null = null;
    let alarm: THREE.Mesh | null = null;
    if (withMonitor) {
      screen = monitorTexture();
      const rig = new THREE.Group();
      addMesh(new RoundedBoxGeometry(0.62, 0.42, 0.05, 2, 0.02), dark, 0, 0, 0, rig);
      const display = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.34), new THREE.MeshBasicMaterial({ map: screen.tex }));
      display.position.z = 0.03;
      rig.add(display);
      alarm = addMesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2200, emissiveIntensity: 0.2 }), 0.26, 0.16, 0.03, rig);
      addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 8), metal, 0, -0.55, 0, rig);
      rig.position.set(x - 0.95, 1.18, z - 0.85);
      scene.add(rig);
      rig.lookAt(SHOTS.resus.pose.x, SHOTS.resus.pose.y, SHOTS.resus.pose.z);
      const cable = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(x - 0.2, 0.9, z - 0.55),
            new THREE.Vector3(x - 0.55, 0.75, z - 0.7),
            new THREE.Vector3(x - 0.95, 1.05, z - 0.85),
          ]),
          16,
          0.006,
          5,
          false,
        ),
        dark,
      );
      scene.add(cable);
    }
    return { chest, nurseChest: nurse.chest, screen, alarm };
  };

  windowOn(-7.55, 8.05, faceX);
  windowOn(7.55, 16.7, faceNegX);
  windowOn(7.55, 24.4, faceNegX);
  windowOn(-7.55, 24.4, faceX);

  const resusRoomZ0 = 5.9;
  const resusRoomZ1 = 11.0;
  wall(resusRoomZ1 - resusRoomZ0, -7.62, (resusRoomZ0 + resusRoomZ1) / 2, faceX);
  wall(5.3, -4.95, resusRoomZ0, 0);
  wall(5.3, -4.95, resusRoomZ1, Math.PI);
  const headwall = addMesh(new THREE.BoxGeometry(1.5, 1.05, 0.06), std(0x2a3334, 0.55), -5.2, 1.25, 6.05, scene);
  headwall.position.z = resusRoomZ0 + 0.12;
  for (const [i, color] of [0xf2f2f2, 0xf0d23a, 0x222222].entries()) {
    addMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), std(color, 0.35, 0.4), -5.55 + i * 0.28, 1.35, resusRoomZ0 + 0.16, scene);
  }

  const resus = bedUnit(-5.2, 8.05, -4.05, 8.45, -2.4, true);
  const bayLight = new THREE.SpotLight(0xfff1dd, 16, 6.5, 0.6, 0.45, 1.4);
  bayLight.position.set(-6.8, 2.55, 7.4);
  bayLight.target.position.set(-5.2, 0.9, 7.6);
  bayLight.castShadow = true;
  bayLight.shadow.mapSize.set(1024, 1024);
  scene.add(bayLight, bayLight.target);

  wall(5.2, 7.62, 16.6, faceNegX);
  wall(5.3, 4.95, 14.05, Math.PI);
  wall(5.3, 4.95, 19.15, 0);
  const ward = bedUnit(5.25, 16.7, 4.4, 17.5, 2.35, false);

  const curtain = (x: number, z: number, rotY: number) => {
    const g = new THREE.Group();
    for (let i = 0; i < 8; i += 1) {
      const fold = addMesh(new THREE.BoxGeometry(0.1, 2.15, 0.025), curtainMat, i * 0.09, 0, Math.sin(i) * 0.03, g);
      fold.position.y = 1.15;
    }
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    scene.add(g);
  };
  curtain(-2.45, 6.3, 0);
  curtain(2.45, 14.4, 0);

  const trolley = new THREE.Group();
  addMesh(new RoundedBoxGeometry(0.7, 0.42, 1.05, 2, 0.04), red, 0, 0.55, 0, trolley, true);
  addMesh(new THREE.BoxGeometry(0.62, 0.08, 0.9), std(0xf2f2f2, 0.5), 0, 0.82, 0, trolley);
  addMesh(new RoundedBoxGeometry(0.28, 0.12, 0.22, 2, 0.02), std(0xe0b000, 0.4), 0.1, 0.92, 0.1, trolley);
  addMesh(new THREE.CylinderGeometry(0.08, 0.08, 0.42, 10), std(0x1d7a3a, 0.4, 0.3), -0.22, 1.05, -0.15, trolley);
  for (const sx of [-0.28, 0.28]) {
    for (const sz of [-0.4, 0.4]) addMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 8), dark, sx, 0.28, sz, trolley);
  }
  trolley.position.set(0.72, 0, 16.05);
  scene.add(trolley);
  blob(0.72, 16.05, 0.9, 1.2);

  const desk = (x: number, z: number, facing: number) => {
    const g = new THREE.Group();
    addMesh(new THREE.BoxGeometry(1.4, 0.06, 0.7), woodMat, 0, 0.76, 0, g, true);
    addMesh(new THREE.BoxGeometry(1.3, 0.7, 0.62), std(0x4a4038, 0.7), 0, 0.38, 0, g);
    addMesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), std(0x2c3336, 0.6), 0, 0.48, facing * 0.7, g);
    addMesh(new THREE.BoxGeometry(0.08, 0.5, 0.46), std(0x2c3336, 0.6), 0, 0.74, facing * 0.88, g);
    g.position.set(x, 0, z);
    scene.add(g);
  };
  desk(6.2, 24.45, -1);
  desk(-6.2, 24.4, -1);
  const consultCloth = shirt;
  standing(scene, { x: 6.35, z: 25.05, rotY: Math.PI, skin: skinConsult, cloth: consultCloth, hair: hairConsult, shoe: shoeDark, hairStyle: "short", eye: 0x6a5030, seated: true });
  standing(scene, { x: -6.35, z: 25.0, rotY: Math.PI, skin: skinConsult, cloth: clothDark, hair: hairConsult, shoe: shoeDark, hairStyle: "short", eye: 0x4a6a58, seated: true });
  for (let i = 0; i < 9; i += 1) {
    addMesh(new THREE.BoxGeometry(0.05, 1.35, 0.02), std(0xf3efe8, 0.5), -7.48, 1.7, 23.55 + i * 0.16, scene);
  }

  wall(5.6, 7.7, 24.4, faceNegX);
  wall(5.5, -7.7, 24.35, faceX);
  wall(5.4, 5.0, 21.25, Math.PI);
  wall(5.4, 5.0, 26.85, 0);
  wall(5.4, -5.0, 21.2, Math.PI);
  wall(5.4, -5.0, 26.75, 0);

  standing(scene, { x: 0.85, z: 11.4, rotY: 0.15, skin: skinNurse, cloth: scrubsMat, hair: hairDark, shoe, hairStyle: "bun" });
  blob(0.85, 11.4, 0.65, 0.65);
  const counter = addMesh(new THREE.BoxGeometry(1.8, 0.9, 0.55), std(0xd9d3c8, 0.7), 1.55, 0.45, 12.4, scene, true);
  counter.receiveShadow = true;

  const gel = addMesh(new THREE.BoxGeometry(0.12, 0.22, 0.08), std(0xf7f7f5, 0.4), -2.2, 1.25, 3.2, scene);
  gel.castShadow = false;

  const applyPhoto = (url: string, material: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial, rx: number, ry: number, tint: number) => {
    const loader = new THREE.TextureLoader();
    loader.load(asset(url), (tex) => {
      const size = 512;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(tex.image as CanvasImageSource, 0, 0, size, size);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      map.repeat.set(rx, ry);
      const normal = heightToNormal(canvas);
      material.map = map;
      material.color.setHex(tint);
      if (normal) {
        normal.anisotropy = map.anisotropy;
        normal.repeat.copy(map.repeat);
        material.normalMap = normal;
        material.normalScale = new THREE.Vector2(0.4, 0.4);
      }
      material.needsUpdate = true;
      tex.dispose();
    });
  };
  applyPhoto("/tex/floor.jpg", floorMat, 1, 1, 0x8f8a82);
  applyPhoto("/tex/wall.jpg", wallMat, 1, 1, 0xe7e0d6);
  applyPhoto("/tex/linen.jpg", blanketMat, 2, 2, 0x9ec6d4);

  return {
    screen: resus.screen,
    alarm: resus.alarm,
    breathers: [resus.chest, resus.nurseChest, ward.chest, ward.nurseChest].filter(Boolean) as THREE.Object3D[],
  };
}

export function mountCinematic(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(canvas.clientWidth || 1280, canvas.clientHeight || 720, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.86;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const scene = new THREE.Scene();
  scene.environment = env;
  scene.background = new THREE.Color(0xb7c0c6);
  scene.fog = new THREE.Fog(0xb7c0c6, 10, 28);

  const camera = new THREE.PerspectiveCamera(56, 1, 0.08, 60);
  scene.add(new THREE.HemisphereLight(0xd7e6f2, 0x8d7a68, 0.16));
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.6);
  sun.position.set(-9, 8, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 32;
  sun.shadow.camera.left = -12;
  sun.shadow.camera.right = 12;
  sun.shadow.camera.top = 12;
  sun.shadow.camera.bottom = -12;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xc9d7e6, 0.08);
  fill.position.set(6, 5, 8);
  scene.add(fill);

  const { screen, alarm, breathers } = buildWorld(scene, renderer);
  if (screen) paintMonitor(screen.ctx, screen.canvas, screen.tex, null, 0);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(canvas.clientWidth || 1280, canvas.clientHeight || 720), 0.06, 0.3, 0.94);
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  let shot: ShotId = "corridor";
  let duration = 2.2;
  let blend = 1;
  let blendStart = 0;
  const from = new THREE.Vector3();
  const fromLook = new THREE.Vector3();
  const to = new THREE.Vector3();
  const toLook = new THREE.Vector3();
  let fromFov = 56;
  let toFov = 56;
  const look = new THREE.Vector3();
  let read: MonitorRead | null = null;
  let alive = true;
  let phase = 0;
  let monitorAcc = 0;
  let lastNow = performance.now();

  function applyPose(pose: Pose, into: THREE.Vector3, intoLook: THREE.Vector3) {
    into.set(pose.x, pose.y, pose.z);
    intoLook.set(pose.lx, pose.ly, pose.lz);
  }

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();

  applyPose(SHOTS.corridor.pose, to, toLook);
  from.copy(to);
  fromLook.copy(toLook);
  camera.position.copy(to);
  camera.lookAt(toLook);

  function frame() {
    if (!alive) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    phase += dt;
    if (blend < 1) {
      blend = Math.min(1, (now - blendStart) / (duration * 1000));
      const k = blend * blend * (3 - 2 * blend);
      camera.position.lerpVectors(from, to, k);
      look.lerpVectors(fromLook, toLook, k);
      camera.fov = fromFov + (toFov - fromFov) * k;
      camera.updateProjectionMatrix();
      camera.lookAt(look);
    } else if (shot === "corridor" || shot === "run") {
      const sway = Math.sin(phase * (shot === "run" ? 2.4 : 0.7));
      camera.position.set(to.x + sway * (shot === "run" ? 0.04 : 0.06), to.y + Math.sin(phase * 1.6) * 0.012, to.z);
      camera.lookAt(toLook.x, toLook.y, toLook.z);
    }
    for (const part of breathers) {
      if (part.userData.baseY === undefined) part.userData.baseY = part.position.y;
      const patient = part.userData.who === "patient";
      const rr = read?.rr ?? (patient ? 16 : 14);
      const rate = patient ? Math.max(1.1, rr / 9) : 1.35;
      const depth = patient ? 0.018 + Math.min(0.045, Math.max(0, rr - 14) / 280) : 0.006;
      const wave = Math.sin(phase * rate + part.position.x);
      part.position.y = (part.userData.baseY as number) + Math.max(0, wave) * depth;
      if (patient) {
        if (part.userData.baseX === undefined) part.userData.baseX = part.scale.x;
        const swell = 1 + wave * (0.03 + Math.min(0.05, Math.max(0, rr - 18) / 200));
        part.scale.x = (part.userData.baseX as number) * swell;
        part.scale.z = (part.userData.baseX as number) * swell;
      }
    }
    if (alarm) {
      const mat = alarm.material as THREE.MeshStandardMaterial;
      const hot = (read?.news ?? 0) >= 5;
      mat.emissiveIntensity = hot ? 0.4 + Math.sin(phase * 6) * 0.6 : 0.05;
    }
    monitorAcc += dt;
    if (screen && monitorAcc > 0.08) {
      monitorAcc = 0;
      paintMonitor(screen.ctx, screen.canvas, screen.tex, read, phase);
    }
    (grade.uniforms.time as { value: number }).value = phase;
    composer.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  const hot = (import.meta as ImportMeta & { hot?: { accept: (cb: () => void) => void } }).hot;
  hot?.accept(() => window.dispatchEvent(new Event("medsim-scene")));

  return {
    setShot(next: ShotId) {
      if (next === shot) return;
      from.copy(camera.position);
      camera.getWorldDirection(fromLook);
      fromLook.add(camera.position);
      const goal = SHOTS[next];
      applyPose(goal.pose, to, toLook);
      fromFov = camera.fov;
      toFov = goal.pose.fov;
      duration = goal.duration;
      blendStart = performance.now();
      blend = 0;
      shot = next;
    },
    setMonitor(next: MonitorRead | null) {
      read = next;
    },
    dispose() {
      alive = false;
      ro.disconnect();
      composer.dispose();
      pmrem.dispose();
      env.dispose();
      renderer.dispose();
    },
  };
}
