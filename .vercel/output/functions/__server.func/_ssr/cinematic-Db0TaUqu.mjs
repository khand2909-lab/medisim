import { A as SpotLight, C as MeshStandardMaterial, D as SRGBColorSpace, E as RepeatWrapping, F as Vector3, M as TorusGeometry, N as TubeGeometry, O as Scene, P as Vector2, S as MeshPhysicalMaterial, T as PlaneGeometry, _ as Fog, a as OutputPass, b as Mesh, c as PMREMGenerator, d as CanvasTexture, f as CapsuleGeometry, g as DirectionalLight, h as CylinderGeometry, i as RenderPass, j as TextureLoader, k as SphereGeometry, l as WebGLRenderer, m as Color, n as RoomEnvironment, o as EffectComposer, p as CatmullRomCurve3, r as UnrealBloomPass, s as ShaderPass, t as RoundedBoxGeometry, u as BoxGeometry, v as Group, w as PerspectiveCamera, x as MeshBasicMaterial, y as HemisphereLight } from "../_libs/three.mjs";
import { n as previewPathPrefix } from "./router-DJorAWvg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/cinematic-Db0TaUqu.js
var SHOTS = {
	corridor: {
		pose: {
			x: .18,
			y: 1.62,
			z: .35,
			lx: -.05,
			ly: 1.38,
			lz: 14,
			fov: 56
		},
		duration: 2.2
	},
	approach: {
		pose: {
			x: -.25,
			y: 1.6,
			z: 4.15,
			lx: -4.8,
			ly: 1.15,
			lz: 7.9,
			fov: 52
		},
		duration: 2.3
	},
	resus: {
		pose: {
			x: -2.85,
			y: 1.52,
			z: 10.55,
			lx: -5.2,
			ly: 1.02,
			lz: 7.45,
			fov: 48
		},
		duration: 1.75
	},
	ward: {
		pose: {
			x: 3.25,
			y: 1.58,
			z: 18.65,
			lx: 5.45,
			ly: .92,
			lz: 16.05,
			fov: 50
		},
		duration: 1.7
	},
	clinic: {
		pose: {
			x: 4.05,
			y: 1.5,
			z: 22.45,
			lx: 6.25,
			ly: 1.16,
			lz: 24.7,
			fov: 46
		},
		duration: 1.7
	},
	run: {
		pose: {
			x: .02,
			y: 1.58,
			z: 12.7,
			lx: .72,
			ly: .88,
			lz: 16.15,
			fov: 68
		},
		duration: 1
	},
	office: {
		pose: {
			x: -3.85,
			y: 1.5,
			z: 22.4,
			lx: -6.25,
			ly: 1.16,
			lz: 24.65,
			fov: 46
		},
		duration: 1.8
	}
};
var GradeShader = {
	name: "MedsimGrade",
	uniforms: {
		tDiffuse: { value: null },
		time: { value: 0 }
	},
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
  `
};
function asset(path) {
	if (typeof window === "undefined") return path;
	return `${previewPathPrefix(window.location.hostname, window.location.pathname) ?? ""}${path}`;
}
function std(color, roughness, metalness = 0) {
	return new MeshStandardMaterial({
		color,
		roughness,
		metalness
	});
}
function phys(color, roughness, extra = {}) {
	return new MeshPhysicalMaterial({
		color,
		roughness,
		metalness: 0,
		...extra
	});
}
function meterUv(geo, width, height, tile = 1.45) {
	const uv = geo.attributes.uv;
	if (!uv) return;
	for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * (width / tile), uv.getY(i) * (height / tile));
	uv.needsUpdate = true;
}
function addMesh(geo, material, x, y, z, parent, shadow = false) {
	const mesh = new Mesh(geo, material);
	mesh.position.set(x, y, z);
	mesh.castShadow = shadow;
	mesh.receiveShadow = true;
	parent.add(mesh);
	return mesh;
}
function limb(parent, a, b, radius, material) {
	const dir = b.clone().sub(a);
	const len = dir.length();
	const mid = a.clone().add(b).multiplyScalar(.5);
	const shaft = Math.max(.02, len - radius * 2);
	const mesh = new Mesh(new CapsuleGeometry(radius, shaft, 4, 10), material);
	mesh.position.copy(mid);
	mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
	mesh.castShadow = true;
	mesh.receiveShadow = true;
	parent.add(mesh);
	return mesh;
}
function makeHead(parent, o) {
	const g = new Group();
	const skull = new Mesh(new SphereGeometry(.104, 28, 20), o.skin);
	skull.scale.set(.9, 1.08, .96);
	skull.castShadow = true;
	g.add(skull);
	const jaw = new Mesh(new SphereGeometry(.052, 14, 10), o.skin);
	jaw.scale.set(1.2, .62, .9);
	jaw.position.set(0, -.055, .028);
	g.add(jaw);
	for (const s of [-1, 1]) {
		const ear = new Mesh(new SphereGeometry(.02, 8, 6), o.skin);
		ear.scale.set(.42, 1, .65);
		ear.position.set(s * .092, -.008, 0);
		g.add(ear);
	}
	const nose = new Mesh(new SphereGeometry(.016, 10, 8), o.skin);
	nose.scale.set(.8, .65, 1.35);
	nose.position.set(0, -.01, .096);
	g.add(nose);
	const lip = std(0x9a534c, .42);
	const mouth = new Mesh(new BoxGeometry(.034, .007, .008), lip);
	mouth.position.set(0, -.042, .092);
	g.add(mouth);
	if (o.closed) for (const s of [-1, 1]) {
		const lid = new Mesh(new SphereGeometry(.018, 10, 8), o.skin);
		lid.scale.set(1.35, .32, .55);
		lid.position.set(s * .034, .02, .092);
		g.add(lid);
		const lash = new Mesh(new BoxGeometry(.032, .0035, .005), std(3812392, .6));
		lash.position.set(s * .034, .027, .102);
		g.add(lash);
	}
	else {
		const white = std(0xf3f6f8, .22);
		const irisM = std(o.eye ?? 4086344, .28);
		const pupilM = std(789516, .2);
		const glintM = std(0xffffff, .05);
		for (const s of [-1, 1]) {
			addMesh(new SphereGeometry(.015, 12, 8), white, s * .034, .02, .088, g);
			addMesh(new SphereGeometry(.0075, 10, 8), irisM, s * .034, .02, .099, g);
			addMesh(new SphereGeometry(.0036, 8, 6), pupilM, s * .034, .02, .104, g);
			addMesh(new SphereGeometry(.0022, 6, 4), glintM, s * .037, .024, .106, g);
			const brow = addMesh(new BoxGeometry(.03, .005, .007), o.hair, s * .036, .05, .088, g);
			brow.rotation.z = s * -.2;
		}
	}
	if (o.hairStyle === "bun") {
		const cap = new Mesh(new SphereGeometry(.11, 16, 12), o.hair);
		cap.scale.set(1, .58, 1.02);
		cap.position.set(0, .05, -.012);
		g.add(cap);
		const bun = new Mesh(new SphereGeometry(.042, 12, 10), o.hair);
		bun.position.set(0, .012, -.095);
		g.add(bun);
	} else if (o.hairStyle === "thin") {
		const cap = new Mesh(new SphereGeometry(.108, 14, 10), o.hair);
		cap.scale.set(1.02, .28, .98);
		cap.position.set(0, .07, -.01);
		g.add(cap);
	} else {
		const cap = new Mesh(new SphereGeometry(.11, 16, 12), o.hair);
		cap.scale.set(1, .48, 1.02);
		cap.position.set(0, .052, -.015);
		g.add(cap);
	}
	parent.add(g);
	return g;
}
function standing(parent, o) {
	const g = new Group();
	const hip = o.seated ? .58 : .92;
	const shoulder = hip + .46;
	if (!o.seated) {
		limb(g, new Vector3(-.09, .08, .02), new Vector3(-.09, .48, 0), .058, o.cloth);
		limb(g, new Vector3(.09, .08, .02), new Vector3(.09, .48, 0), .058, o.cloth);
		limb(g, new Vector3(-.09, .48, 0), new Vector3(-.08, hip, 0), .072, o.cloth);
		limb(g, new Vector3(.09, .48, 0), new Vector3(.08, hip, 0), .072, o.cloth);
		addMesh(new BoxGeometry(.1, .05, .2), o.shoe, -.09, .035, .04, g);
		addMesh(new BoxGeometry(.1, .05, .2), o.shoe, .09, .035, .04, g);
	}
	const chest = addMesh(new CapsuleGeometry(.15, .26, 6, 12), o.cloth, 0, hip + .26, 0, g, true);
	addMesh(new SphereGeometry(.125, 14, 10), o.cloth, 0, hip, 0, g, true);
	limb(g, new Vector3(-.2, shoulder, 0), new Vector3(-.24, shoulder - .28, .04), .046, o.cloth);
	limb(g, new Vector3(.2, shoulder, 0), new Vector3(.24, shoulder - .26, .05), .046, o.cloth);
	limb(g, new Vector3(-.24, shoulder - .28, .04), new Vector3(-.18, shoulder - .54, .06), .038, o.skin);
	limb(g, new Vector3(.24, shoulder - .26, .05), new Vector3(.16, shoulder - .52, .08), .038, o.skin);
	addMesh(new SphereGeometry(.038, 8, 6), o.skin, -.17, shoulder - .56, .07, g);
	addMesh(new SphereGeometry(.038, 8, 6), o.skin, .15, shoulder - .54, .09, g);
	addMesh(new CylinderGeometry(.046, .052, .08, 10), o.skin, 0, shoulder + .08, 0, g);
	const head = makeHead(g, {
		skin: o.skin,
		hair: o.hair,
		hairStyle: o.hairStyle,
		eye: o.eye
	});
	head.position.y = shoulder + .22;
	g.position.set(o.x, 0, o.z);
	g.rotation.y = o.rotY;
	parent.add(g);
	return {
		group: g,
		chest
	};
}
function patientOnBed(bed, skin, gown, hair, blanket) {
	const y = .8;
	const chest = addMesh(new CapsuleGeometry(.16, .34, 6, 12), gown, 0, .8200000000000001, -.22, bed, true);
	chest.rotation.x = Math.PI / 2;
	addMesh(new SphereGeometry(.15, 14, 10), gown, 0, y, .02, bed, true);
	const head = makeHead(bed, {
		skin,
		hair,
		hairStyle: "short",
		closed: true
	});
	head.position.set(0, 1.02, -.58);
	head.rotation.x = -.2;
	head.scale.setScalar(1.12);
	addMesh(new BoxGeometry(.46, .1, .5), gown, 0, .88, -.18, bed, true);
	addMesh(new CylinderGeometry(.045, .05, .08, 8), skin, 0, .8500000000000001, -.48, bed);
	limb(bed, new Vector3(-.2, y, -.28), new Vector3(-.34, .78, .02), .045, skin);
	limb(bed, new Vector3(.2, y, -.28), new Vector3(.32, .79, 0), .045, skin);
	limb(bed, new Vector3(-.34, .78, .02), new Vector3(-.18, .81, .22), .038, skin);
	limb(bed, new Vector3(.32, .79, 0), new Vector3(.16, .8200000000000001, .2), .038, skin);
	addMesh(new SphereGeometry(.038, 8, 6), skin, -.16, .8200000000000001, .24, bed);
	addMesh(new SphereGeometry(.038, 8, 6), skin, .15, .8200000000000001, .22, bed);
	const band = addMesh(new TorusGeometry(.028, .006, 6, 12), std(0xb4232c, .45), -.2, .81, .16, bed);
	band.rotation.y = Math.PI / 2;
	addMesh(new BoxGeometry(.86, .07, 1.15), blanket, 0, .8600000000000001, .48, bed);
	addMesh(new BoxGeometry(.22, .012, .05), std(0xe6d2b8, .6), .14, .8400000000000001, .2, bed);
	for (const s of [-1, 1]) {
		const tube = addMesh(new CylinderGeometry(.004, .004, .12, 6), std(0xd7ece4, .4), s * .03, .98, -.58, bed);
		tube.rotation.z = s * .9;
		tube.rotation.x = .4;
	}
	return chest;
}
function signTexture(title, sub) {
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
	ctx.globalAlpha = .85;
	ctx.fillText(sub, 28, 132);
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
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
		const p = i / 4 * 512;
		ctx.beginPath();
		ctx.moveTo(p, 0);
		ctx.lineTo(p, 512);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(0, p);
		ctx.lineTo(512, p);
		ctx.stroke();
	}
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = tex.wrapT = RepeatWrapping;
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
		const n = Math.sin(y * .35) * 8 + Math.sin(y * .11) * 14;
		ctx.strokeStyle = `rgba(70,40,22,${.08 + y % 9 * .01})`;
		ctx.beginPath();
		ctx.moveTo(0, y);
		ctx.lineTo(256, y + n * .05);
		ctx.stroke();
	}
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = tex.wrapT = RepeatWrapping;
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
	sky.addColorStop(.55, "#d5d0c4");
	sky.addColorStop(1, "#b7b1a4");
	ctx.fillStyle = sky;
	ctx.fillRect(0, 0, 512, 320);
	ctx.fillStyle = "#8b928c";
	for (const [x, w, h] of [
		[
			10,
			90,
			150
		],
		[
			110,
			50,
			190
		],
		[
			180,
			110,
			120
		],
		[
			300,
			70,
			170
		],
		[
			390,
			100,
			140
		]
	]) ctx.fillRect(x, 320 - h, w, h);
	ctx.fillStyle = "#6f7672";
	ctx.fillRect(0, 250, 512, 70);
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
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
	return new CanvasTexture(canvas);
}
function heightToNormal(source) {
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
	const sample = (x, y) => img.data[((y + h) % h * w + (x + w) % w) * 4] / 255;
	for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
		const dx = (sample(x - 1, y) - sample(x + 1, y)) * 2.2;
		const dy = (sample(x, y - 1) - sample(x, y + 1)) * 2.2;
		const i = (y * w + x) * 4;
		data.data[i] = (dx * .5 + .5) * 255;
		data.data[i + 1] = (dy * .5 + .5) * 255;
		data.data[i + 2] = 255;
		data.data[i + 3] = 255;
	}
	octx.putImageData(data, 0, 0);
	const tex = new CanvasTexture(out);
	tex.wrapS = tex.wrapT = RepeatWrapping;
	return tex;
}
function paintMonitor(ctx, canvas, tex, read, phase) {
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
		if (p > .12 && p < .15) spike = -16;
		else if (p >= .15 && p < .18) spike = 52;
		else if (p >= .18 && p < .23) spike = -24;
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
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	return {
		canvas,
		ctx,
		tex
	};
}
function buildWorld(scene, renderer) {
	const wallMat = std(0xf3eee6, .9);
	wallMat.side = 2;
	const floorMat = phys(0xb7b1a6, .62, {
		clearcoat: .08,
		clearcoatRoughness: .4,
		metalness: .02,
		envMapIntensity: .35
	});
	const ceilMat = std(0xf7f4ee, .95);
	const dado = std(0xd5e3e0, .7);
	const skirting = std(6182991, .8);
	const metal = phys(0xc5ccd2, .28, {
		metalness: .86,
		roughness: .28,
		envMapIntensity: 1
	});
	const sheet = std(0xf6f3ec, .78);
	const gown = std(4163235, .7);
	const blanketMat = std(6987956, .78);
	const scrubsMat = std(810072, .72);
	const skinPatient = phys(0xc48462, .55, {
		sheen: .45,
		sheenColor: new Color(0xffcbb0),
		sheenRoughness: .45,
		emissive: new Color(2758672),
		emissiveIntensity: .04
	});
	const skinNurse = phys(9263932, .48, {
		sheen: .7,
		sheenColor: new Color(0xffc8a8),
		sheenRoughness: .35,
		emissive: new Color(3810328),
		emissiveIntensity: .08
	});
	const skinConsult = phys(0xc49674, .5, {
		sheen: .5,
		sheenColor: new Color(0xffd0b4),
		sheenRoughness: .4,
		emissive: new Color(3811872),
		emissiveIntensity: .06
	});
	const hairDark = std(1709074, .7);
	const hairGrey = std(2761760, .7);
	const hairConsult = std(3814447, .6);
	const shoe = std(0xf2f2f0, .45);
	const shoeDark = std(2764336, .5);
	const clothDark = std(2371636, .7);
	const shirt = std(0xe7e1d6, .7);
	const woodMat = std(9067064, .55);
	const trim = std(944754, .45);
	const dark = std(1844002, .4, .3);
	const red = std(0x9c2c2c, .48);
	const curtainMat = std(0xc9ddd8, .85);
	curtainMat.side = 2;
	const floorGeo = new PlaneGeometry(16.8, 32.6);
	meterUv(floorGeo, 16.8, 32.6, 1.6);
	floorGeo.rotateX(-Math.PI / 2);
	const floor = new Mesh(floorGeo, floorMat);
	floor.position.set(0, 0, 15.1);
	floor.receiveShadow = true;
	scene.add(floor);
	const ceilTex = ceilingTexture();
	if (ceilTex) {
		ceilTex.repeat.set(8, 14);
		ceilMat.map = ceilTex;
	}
	const ceilGeo = new PlaneGeometry(16.2, 32);
	ceilGeo.rotateX(Math.PI / 2);
	const ceil = new Mesh(ceilGeo, ceilMat);
	ceil.position.set(0, 2.82, 15);
	scene.add(ceil);
	const wood = woodTexture();
	if (wood) {
		wood.repeat.set(2, 1);
		woodMat.map = wood;
	}
	const shadowTex = contactTexture();
	const shadowMat = new MeshBasicMaterial({
		map: shadowTex ?? void 0,
		transparent: true,
		depthWrite: false
	});
	const blob = (x, z, sx, sz) => {
		const mesh = new Mesh(new PlaneGeometry(sx, sz), shadowMat);
		mesh.rotation.x = -Math.PI / 2;
		mesh.position.set(x, .012, z);
		scene.add(mesh);
	};
	const wall = (length, x, z, rotY) => {
		const geo = new PlaneGeometry(length, 2.72);
		meterUv(geo, length, 2.72, 1.7);
		const mesh = new Mesh(geo, wallMat);
		mesh.position.set(x, 1.36, z);
		mesh.rotation.y = rotY;
		mesh.receiveShadow = true;
		scene.add(mesh);
		const runsAlongZ = Math.abs(Math.sin(rotY)) > .5;
		const skirt = new Mesh(new BoxGeometry(length, .1, .06), skirting);
		const rail = new Mesh(new BoxGeometry(length, .045, .05), dado);
		if (runsAlongZ) {
			skirt.rotation.y = Math.PI / 2;
			rail.rotation.y = Math.PI / 2;
		}
		skirt.position.set(x, .05, z);
		rail.position.set(x, 1.05, z);
		skirt.receiveShadow = true;
		scene.add(skirt, rail);
	};
	const faceX = Math.PI / 2;
	const faceNegX = -Math.PI / 2;
	for (const [x, z0, z1] of [
		[
			-2.32,
			-.6,
			5.85
		],
		[
			-2.32,
			11.05,
			21.05
		],
		[
			-2.32,
			26.75,
			30.4
		],
		[
			2.32,
			-.6,
			13.95
		],
		[
			2.32,
			19.25,
			21.15
		],
		[
			2.32,
			26.95,
			30.4
		]
	]) wall(z1 - z0, x, (z0 + z1) / 2, x < 0 ? faceX : faceNegX);
	wall(16.4, 0, 30.35, Math.PI);
	wall(16.4, 0, -.85, 0);
	const stripe = new Mesh(new BoxGeometry(.1, .008, 30), std(1863026, .5));
	stripe.position.set(0, .01, 15);
	scene.add(stripe);
	const hang = (title, sub, z) => {
		const tex = signTexture(title, sub);
		if (!tex) return;
		const plate = new Mesh(new PlaneGeometry(.92, .3), new MeshBasicMaterial({
			map: tex,
			side: 2
		}));
		plate.position.set(0, 2.38, z);
		plate.rotation.y = Math.PI;
		scene.add(plate);
	};
	hang("RESUS", "Bay 1  ·  majors", 6.15);
	hang("WARD 4", "Acute medical", 15.2);
	hang("CLINIC", "Outpatients", 22.4);
	for (const z of [
		2.2,
		8.6,
		13.2,
		18.4,
		24.2
	]) {
		const panel = new Mesh(new BoxGeometry(1.25, .04, .32), new MeshStandardMaterial({
			color: 0xfff6e8,
			emissive: 0xffe7c4,
			emissiveIntensity: .35,
			roughness: .5
		}));
		panel.position.set(0, 2.74, z);
		scene.add(panel);
		const spot = new SpotLight(0xfff3e2, 3.2, 6.5, .85, .8, 1.8);
		spot.position.set(0, 2.7, z);
		spot.target.position.set(0, 0, z);
		scene.add(spot, spot.target);
	}
	const sky = skyTexture();
	const windowOn = (x, z, rotY) => {
		const frame = new Group();
		addMesh(new BoxGeometry(1.7, .06, .06), trim, 0, .85, 0, frame);
		addMesh(new BoxGeometry(1.7, .06, .06), trim, 0, -.85, 0, frame);
		addMesh(new BoxGeometry(.06, 1.76, .06), trim, -.82, 0, 0, frame);
		addMesh(new BoxGeometry(.06, 1.76, .06), trim, .82, 0, 0, frame);
		if (sky) {
			const pane = new Mesh(new PlaneGeometry(1.55, 1.6), new MeshBasicMaterial({ map: sky }));
			pane.position.z = -.02;
			frame.add(pane);
		}
		for (let i = 0; i < 7; i += 1) {
			const slat = addMesh(new BoxGeometry(1.5, .012, .04), std(0xf7f4ee, .5), 0, .7 - i * .22, .04, frame);
			slat.rotation.x = -.5;
		}
		frame.position.set(x, 1.55, z);
		frame.rotation.y = rotY;
		scene.add(frame);
	};
	const bedUnit = (x, z, nurseX, nurseZ, nurseRot, withMonitor) => {
		const bed = new Group();
		addMesh(new RoundedBoxGeometry(.96, .08, 2.05, 2, .03), metal, 0, .48, 0, bed, true);
		addMesh(new RoundedBoxGeometry(.9, .16, 1.95, 3, .04), sheet, 0, .58, 0, bed, true);
		addMesh(new RoundedBoxGeometry(.42, .08, .28, 2, .03), sheet, 0, .72, -.78, bed);
		addMesh(new BoxGeometry(.9, .55, .06), std(0xe7e0d4, .6), 0, .7, -1.02, bed);
		for (const sx of [-.42, .42]) for (const sz of [-.85, .85]) {
			addMesh(new CylinderGeometry(.03, .03, .42, 8), metal, sx, .24, sz, bed);
			const wheel = addMesh(new CylinderGeometry(.05, .05, .03, 8), dark, sx, .05, sz, bed);
			wheel.rotation.z = Math.PI / 2;
		}
		addMesh(new BoxGeometry(.02, .16, 1.2), metal, .46, .78, .15, bed);
		addMesh(new BoxGeometry(.02, .16, 1.2), metal, -.46, .78, .15, bed);
		const chest = patientOnBed(bed, skinPatient, gown, hairGrey, blanketMat);
		chest.userData.who = "patient";
		bed.position.set(x, 0, z);
		scene.add(bed);
		blob(x, z, 1.3, 2.3);
		const nurse = standing(scene, {
			x: nurseX,
			z: nurseZ,
			rotY: nurseRot,
			skin: skinNurse,
			cloth: scrubsMat,
			hair: hairDark,
			shoe,
			hairStyle: "bun",
			eye: 4863016
		});
		nurse.chest.userData.who = "nurse";
		blob(nurseX, nurseZ, .7, .7);
		const scope = new Mesh(new TorusGeometry(.09, .008, 6, 16), dark);
		scope.position.set(nurseX, 1.38, nurseZ);
		scope.rotation.x = Math.PI / 2;
		scene.add(scope);
		const pole = new Group();
		addMesh(new CylinderGeometry(.015, .015, 1.7, 8), metal, 0, .85, 0, pole);
		addMesh(new SphereGeometry(.05, 8, 6), std(0xd8efe6, .3), .08, 1.62, 0, pole);
		const bag = new Mesh(new BoxGeometry(.12, .2, .04), new MeshPhysicalMaterial({
			color: 0xd7f3ea,
			roughness: .15,
			transmission: .35,
			transparent: true,
			opacity: .85
		}));
		bag.position.set(.08, 1.5, 0);
		pole.add(bag);
		pole.position.set(x - .7, 0, z - .55);
		scene.add(pole);
		let screen = null;
		let alarm = null;
		if (withMonitor) {
			screen = monitorTexture();
			const rig = new Group();
			addMesh(new RoundedBoxGeometry(.62, .42, .05, 2, .02), dark, 0, 0, 0, rig);
			const display = new Mesh(new PlaneGeometry(.56, .34), new MeshBasicMaterial({ map: screen.tex }));
			display.position.z = .03;
			rig.add(display);
			alarm = addMesh(new SphereGeometry(.018, 8, 6), new MeshStandardMaterial({
				color: 5570560,
				emissive: 0xff2200,
				emissiveIntensity: .2
			}), .26, .16, .03, rig);
			addMesh(new CylinderGeometry(.02, .02, .9, 8), metal, 0, -.55, 0, rig);
			rig.position.set(x - .95, 1.18, z - .85);
			scene.add(rig);
			rig.lookAt(SHOTS.resus.pose.x, SHOTS.resus.pose.y, SHOTS.resus.pose.z);
			const cable = new Mesh(new TubeGeometry(new CatmullRomCurve3([
				new Vector3(x - .2, .9, z - .55),
				new Vector3(x - .55, .75, z - .7),
				new Vector3(x - .95, 1.05, z - .85)
			]), 16, .006, 5, false), dark);
			scene.add(cable);
		}
		return {
			chest,
			nurseChest: nurse.chest,
			screen,
			alarm
		};
	};
	windowOn(-7.55, 8.05, faceX);
	windowOn(7.55, 16.7, faceNegX);
	windowOn(7.55, 24.4, faceNegX);
	windowOn(-7.55, 24.4, faceX);
	const resusRoomZ0 = 5.9;
	const resusRoomZ1 = 11;
	wall(5.1, -7.62, 8.45, faceX);
	wall(5.3, -4.95, resusRoomZ0, 0);
	wall(5.3, -4.95, resusRoomZ1, Math.PI);
	const headwall = addMesh(new BoxGeometry(1.5, 1.05, .06), std(2765620, .55), -5.2, 1.25, 6.05, scene);
	headwall.position.z = 6.0200000000000005;
	for (const [i, color] of [
		0xf2f2f2,
		0xf0d23a,
		2236962
	].entries()) addMesh(new CylinderGeometry(.045, .045, .04, 12), std(color, .35, .4), -5.55 + i * .28, 1.35, 6.0600000000000005, scene);
	const resus = bedUnit(-5.2, 8.05, -4.05, 8.45, -2.4, true);
	const bayLight = new SpotLight(0xfff1dd, 16, 6.5, .6, .45, 1.4);
	bayLight.position.set(-6.8, 2.55, 7.4);
	bayLight.target.position.set(-5.2, .9, 7.6);
	bayLight.castShadow = true;
	bayLight.shadow.mapSize.set(1024, 1024);
	scene.add(bayLight, bayLight.target);
	wall(5.2, 7.62, 16.6, faceNegX);
	wall(5.3, 4.95, 14.05, Math.PI);
	wall(5.3, 4.95, 19.15, 0);
	const ward = bedUnit(5.25, 16.7, 4.4, 17.5, 2.35, false);
	const curtain = (x, z, rotY) => {
		const g = new Group();
		for (let i = 0; i < 8; i += 1) {
			const fold = addMesh(new BoxGeometry(.1, 2.15, .025), curtainMat, i * .09, 0, Math.sin(i) * .03, g);
			fold.position.y = 1.15;
		}
		g.position.set(x, 0, z);
		g.rotation.y = rotY;
		scene.add(g);
	};
	curtain(-2.45, 6.3, 0);
	curtain(2.45, 14.4, 0);
	const trolley = new Group();
	addMesh(new RoundedBoxGeometry(.7, .42, 1.05, 2, .04), red, 0, .55, 0, trolley, true);
	addMesh(new BoxGeometry(.62, .08, .9), std(0xf2f2f2, .5), 0, .82, 0, trolley);
	addMesh(new RoundedBoxGeometry(.28, .12, .22, 2, .02), std(0xe0b000, .4), .1, .92, .1, trolley);
	addMesh(new CylinderGeometry(.08, .08, .42, 10), std(1931834, .4, .3), -.22, 1.05, -.15, trolley);
	for (const sx of [-.28, .28]) for (const sz of [-.4, .4]) addMesh(new CylinderGeometry(.04, .04, .08, 8), dark, sx, .28, sz, trolley);
	trolley.position.set(.72, 0, 16.05);
	scene.add(trolley);
	blob(.72, 16.05, .9, 1.2);
	const desk = (x, z, facing) => {
		const g = new Group();
		addMesh(new BoxGeometry(1.4, .06, .7), woodMat, 0, .76, 0, g, true);
		addMesh(new BoxGeometry(1.3, .7, .62), std(4866104, .7), 0, .38, 0, g);
		addMesh(new BoxGeometry(.46, .08, .46), std(2896694, .6), 0, .48, facing * .7, g);
		addMesh(new BoxGeometry(.08, .5, .46), std(2896694, .6), 0, .74, facing * .88, g);
		g.position.set(x, 0, z);
		scene.add(g);
	};
	desk(6.2, 24.45, -1);
	desk(-6.2, 24.4, -1);
	standing(scene, {
		x: 6.35,
		z: 25.05,
		rotY: Math.PI,
		skin: skinConsult,
		cloth: shirt,
		hair: hairConsult,
		shoe: shoeDark,
		hairStyle: "short",
		eye: 6967344,
		seated: true
	});
	standing(scene, {
		x: -6.35,
		z: 25,
		rotY: Math.PI,
		skin: skinConsult,
		cloth: clothDark,
		hair: hairConsult,
		shoe: shoeDark,
		hairStyle: "short",
		eye: 4876888,
		seated: true
	});
	for (let i = 0; i < 9; i += 1) addMesh(new BoxGeometry(.05, 1.35, .02), std(0xf3efe8, .5), -7.48, 1.7, 23.55 + i * .16, scene);
	wall(5.6, 7.7, 24.4, faceNegX);
	wall(5.5, -7.7, 24.35, faceX);
	wall(5.4, 5, 21.25, Math.PI);
	wall(5.4, 5, 26.85, 0);
	wall(5.4, -5, 21.2, Math.PI);
	wall(5.4, -5, 26.75, 0);
	standing(scene, {
		x: .85,
		z: 11.4,
		rotY: .15,
		skin: skinNurse,
		cloth: scrubsMat,
		hair: hairDark,
		shoe,
		hairStyle: "bun"
	});
	blob(.85, 11.4, .65, .65);
	const counter = addMesh(new BoxGeometry(1.8, .9, .55), std(0xd9d3c8, .7), 1.55, .45, 12.4, scene, true);
	counter.receiveShadow = true;
	const gel = addMesh(new BoxGeometry(.12, .22, .08), std(0xf7f7f5, .4), -2.2, 1.25, 3.2, scene);
	gel.castShadow = false;
	const applyPhoto = (url, material, rx, ry, tint) => {
		new TextureLoader().load(asset(url), (tex) => {
			const size = 512;
			const canvas = document.createElement("canvas");
			canvas.width = size;
			canvas.height = size;
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			ctx.drawImage(tex.image, 0, 0, size, size);
			const map = new CanvasTexture(canvas);
			map.colorSpace = SRGBColorSpace;
			map.wrapS = map.wrapT = RepeatWrapping;
			map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
			map.repeat.set(rx, ry);
			const normal = heightToNormal(canvas);
			material.map = map;
			material.color.setHex(tint);
			if (normal) {
				normal.anisotropy = map.anisotropy;
				normal.repeat.copy(map.repeat);
				material.normalMap = normal;
				material.normalScale = new Vector2(.4, .4);
			}
			material.needsUpdate = true;
			tex.dispose();
		});
	};
	applyPhoto("/tex/floor.jpg", floorMat, 1, 1, 9407106);
	applyPhoto("/tex/wall.jpg", wallMat, 1, 1, 0xe7e0d6);
	applyPhoto("/tex/linen.jpg", blanketMat, 2, 2, 0x9ec6d4);
	return {
		screen: resus.screen,
		alarm: resus.alarm,
		breathers: [
			resus.chest,
			resus.nurseChest,
			ward.chest,
			ward.nurseChest
		].filter(Boolean)
	};
}
function mountCinematic(canvas) {
	const renderer = new WebGLRenderer({
		canvas,
		antialias: false,
		powerPreference: "high-performance"
	});
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
	renderer.setSize(canvas.clientWidth || 1280, canvas.clientHeight || 720, false);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = 4;
	renderer.toneMappingExposure = .86;
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = 1;
	const pmrem = new PMREMGenerator(renderer);
	const env = pmrem.fromScene(new RoomEnvironment(), .04).texture;
	const scene = new Scene();
	scene.environment = env;
	scene.background = new Color(0xb7c0c6);
	scene.fog = new Fog(0xb7c0c6, 10, 28);
	const camera = new PerspectiveCamera(56, 1, .08, 60);
	scene.add(new HemisphereLight(0xd7e6f2, 9271912, .16));
	const sun = new DirectionalLight(0xfff0dc, 2.6);
	sun.position.set(-9, 8, 6);
	sun.castShadow = true;
	sun.shadow.mapSize.set(1024, 1024);
	sun.shadow.camera.near = .5;
	sun.shadow.camera.far = 32;
	sun.shadow.camera.left = -12;
	sun.shadow.camera.right = 12;
	sun.shadow.camera.top = 12;
	sun.shadow.camera.bottom = -12;
	sun.shadow.bias = -4e-4;
	scene.add(sun);
	const fill = new DirectionalLight(0xc9d7e6, .08);
	fill.position.set(6, 5, 8);
	scene.add(fill);
	const { screen, alarm, breathers } = buildWorld(scene, renderer);
	if (screen) paintMonitor(screen.ctx, screen.canvas, screen.tex, null, 0);
	const composer = new EffectComposer(renderer);
	composer.addPass(new RenderPass(scene, camera));
	const bloom = new UnrealBloomPass(new Vector2(canvas.clientWidth || 1280, canvas.clientHeight || 720), .06, .3, .94);
	composer.addPass(bloom);
	const grade = new ShaderPass(GradeShader);
	composer.addPass(grade);
	composer.addPass(new OutputPass());
	let shot = "corridor";
	let duration = 2.2;
	let blend = 1;
	let blendStart = 0;
	const from = new Vector3();
	const fromLook = new Vector3();
	const to = new Vector3();
	const toLook = new Vector3();
	let fromFov = 56;
	let toFov = 56;
	const look = new Vector3();
	let read = null;
	let alive = true;
	let phase = 0;
	let monitorAcc = 0;
	let lastNow = performance.now();
	function applyPose(pose, into, intoLook) {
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
		const dt = Math.min(.05, (now - lastNow) / 1e3);
		lastNow = now;
		phase += dt;
		if (blend < 1) {
			blend = Math.min(1, (now - blendStart) / (duration * 1e3));
			const k = blend * blend * (3 - 2 * blend);
			camera.position.lerpVectors(from, to, k);
			look.lerpVectors(fromLook, toLook, k);
			camera.fov = fromFov + (toFov - fromFov) * k;
			camera.updateProjectionMatrix();
			camera.lookAt(look);
		} else if (shot === "corridor" || shot === "run") {
			const sway = Math.sin(phase * (shot === "run" ? 2.4 : .7));
			camera.position.set(to.x + sway * (shot === "run" ? .04 : .06), to.y + Math.sin(phase * 1.6) * .012, to.z);
			camera.lookAt(toLook.x, toLook.y, toLook.z);
		}
		for (const part of breathers) {
			if (part.userData.baseY === void 0) part.userData.baseY = part.position.y;
			const patient = part.userData.who === "patient";
			const rr = read?.rr ?? (patient ? 16 : 14);
			const rate = patient ? Math.max(1.1, rr / 9) : 1.35;
			const depth = patient ? .018 + Math.min(.045, Math.max(0, rr - 14) / 280) : .006;
			const wave = Math.sin(phase * rate + part.position.x);
			part.position.y = part.userData.baseY + Math.max(0, wave) * depth;
			if (patient) {
				if (part.userData.baseX === void 0) part.userData.baseX = part.scale.x;
				const swell = 1 + wave * (.03 + Math.min(.05, Math.max(0, rr - 18) / 200));
				part.scale.x = part.userData.baseX * swell;
				part.scale.z = part.userData.baseX * swell;
			}
		}
		if (alarm) {
			const mat = alarm.material;
			mat.emissiveIntensity = (read?.news ?? 0) >= 5 ? .4 + Math.sin(phase * 6) * .6 : .05;
		}
		monitorAcc += dt;
		if (screen && monitorAcc > .08) {
			monitorAcc = 0;
			paintMonitor(screen.ctx, screen.canvas, screen.tex, read, phase);
		}
		grade.uniforms.time.value = phase;
		composer.render();
		requestAnimationFrame(frame);
	}
	requestAnimationFrame(frame);
	return {
		setShot(next) {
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
		setMonitor(next) {
			read = next;
		},
		dispose() {
			alive = false;
			ro.disconnect();
			composer.dispose();
			pmrem.dispose();
			env.dispose();
			renderer.dispose();
		}
	};
}
export { mountCinematic };
