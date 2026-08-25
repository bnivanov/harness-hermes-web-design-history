import * as THREE from "three";
import { MOVEMENTS } from "./data.js";

const TAU = Math.PI * 2;

function hexToRgb(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function helixPoint(i, count, t = 0) {
  const u = (i + t) / Math.max(1, count - 1);
  const angle = u * TAU * 1.85 + Math.PI * 0.25;
  const radius = 7.2;
  const y = (0.5 - u) * 28;
  return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

function makeRelicTexture(m) {
  const w = 768;
  const h = 1024;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  const [r, g, b] = hexToRgb(m.paper);
  ctx.fillStyle = m.paper;
  ctx.fillRect(0, 0, w, h);

  // Era-coded field, not a logo clone
  switch (m.id) {
    case "swiss": {
      ctx.fillStyle = "#111";
      for (let x = 48; x < w; x += 56) {
        ctx.fillRect(x, 0, 1, h);
      }
      for (let y = 48; y < h; y += 56) {
        ctx.fillRect(0, y, w, 1);
      }
      ctx.fillStyle = m.accent;
      ctx.fillRect(48, 48, 168, 168);
      break;
    }
    case "parc-gui": {
      ctx.fillStyle = "#bdb8ae";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      ctx.fillRect(80, 120, 520, 360);
      ctx.strokeStyle = "#111";
      ctx.lineWidth = 4;
      ctx.strokeRect(80, 120, 520, 360);
      ctx.fillStyle = "#111";
      ctx.fillRect(80, 120, 520, 36);
      break;
    }
    case "desktop-publishing": {
      ctx.fillStyle = m.paper;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = m.accent;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(90, 180, 420, 18);
      ctx.globalAlpha = 1;
      ctx.fillStyle = m.ink;
      for (let i = 0; i < 14; i++) {
        ctx.fillRect(90, 240 + i * 28, 500 - (i % 4) * 40, 8);
      }
      break;
    }
    case "mosaic-web": {
      ctx.fillStyle = "#c0c0c0";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#0000ee";
      ctx.fillRect(64, 200, 420, 8);
      ctx.fillStyle = "#000";
      for (let i = 0; i < 10; i++) ctx.fillRect(64, 240 + i * 22, 560, 4);
      break;
    }
    case "web1-maximalism": {
      ctx.fillStyle = "#000033";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = i % 2 ? "#ff00aa" : "#ffff66";
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 0, TAU);
        ctx.fill();
      }
      break;
    }
    case "flash-cinema": {
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#3a3a3a";
      ctx.strokeRect(32, 32, w - 64, h - 64);
      ctx.strokeStyle = m.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(80, h * 0.7);
      ctx.bezierCurveTo(200, 120, 500, 900, 680, 220);
      ctx.stroke();
      break;
    }
    case "web2-gloss": {
      const grd = ctx.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, "#c5d8f0");
      grd.addColorStop(1, "#e8eef7");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);
      const btn = ctx.createLinearGradient(0, 430, 0, 530);
      btn.addColorStop(0, "#7ee08f");
      btn.addColorStop(1, "#2fa84a");
      ctx.fillStyle = btn;
      ctx.beginPath();
      ctx.roundRect(220, 430, 320, 88, 44);
      ctx.fill();
      break;
    }
    case "mobile-skeuo": {
      ctx.fillStyle = "#c4b49a";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#1f6b3a";
      ctx.fillRect(0, 620, w, 404);
      ctx.strokeStyle = "#8a6a3b";
      ctx.lineWidth = 3;
      for (let y = 40; y < 600; y += 18) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      break;
    }
    case "responsive": {
      ctx.fillStyle = m.paper;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = m.accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(80, 160, 240, 520);
      ctx.strokeRect(360, 280, 180, 400);
      ctx.strokeRect(580, 400, 120, 280);
      break;
    }
    case "flat-metro": {
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, w, h);
      const tiles = ["#00a4ef", "#7fba00", "#f25022", "#ffb900"];
      tiles.forEach((col, i) => {
        ctx.fillStyle = col;
        const x = 48 + (i % 2) * 340;
        const y = 160 + Math.floor(i / 2) * 340;
        ctx.fillRect(x, y, 320, 320);
      });
      break;
    }
    case "material": {
      ctx.fillStyle = "#fafafa";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(0,0,0,.22)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;
      ctx.fillRect(90, 180, 580, 360);
      ctx.shadowColor = "transparent";
      ctx.fillStyle = m.accent;
      ctx.beginPath();
      ctx.arc(620, 780, 56, 0, TAU);
      ctx.fill();
      break;
    }
    case "brutalism": {
      ctx.fillStyle = "#efefef";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = m.accent;
      ctx.fillRect(0, 220, w, 220);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, 16);
      ctx.fillRect(40, 700, 200, 12);
      break;
    }
    case "design-systems": {
      ctx.fillStyle = m.paper;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i === 3 ? m.accent : i % 2 ? "#fff" : "#e4e4e7";
        ctx.fillRect(64, 80 + i * 108, w - 128, 88);
      }
      break;
    }
    case "variable-kinetic": {
      ctx.fillStyle = m.paper;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = m.ink;
      ctx.font = "900 220px Georgia";
      ctx.fillText("Aa", 80, 420);
      ctx.globalAlpha = 0.35;
      ctx.font = "200 220px Georgia";
      ctx.fillText("Aa", 80, 700);
      ctx.globalAlpha = 1;
      break;
    }
    case "dark-glass": {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#07080c");
      g.addColorStop(1, "#1a2230");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(90, 220, 580, 420);
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.strokeRect(90, 220, 580, 420);
      break;
    }
    case "immersive-webgl": {
      ctx.fillStyle = "#0c0a08";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = m.accent;
      ctx.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 40 + i * 28, 0, TAU);
        ctx.stroke();
      }
      break;
    }
    case "new-ugly": {
      ctx.fillStyle = "#c8f542";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#ff4d9a";
      ctx.lineWidth = 14;
      ctx.font = "900 280px Arial";
      ctx.strokeText("OK", 70, 520);
      ctx.fillStyle = "#0a0a0a";
      ctx.font = "italic 80px Georgia";
      ctx.fillText("ok", 380, 720);
      break;
    }
    case "bento-spatial": {
      ctx.fillStyle = "#f6f5f2";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#e7e4dc";
      const cells = [
        [48, 80, 460, 360],
        [528, 80, 192, 170],
        [528, 270, 192, 170],
        [48, 460, 220, 220],
        [288, 460, 432, 220],
        [48, 700, 672, 240],
      ];
      cells.forEach(([x, y, cw, ch]) => {
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 28);
        ctx.fill();
        ctx.stroke();
      });
      break;
    }
    default: {
      ctx.fillStyle = m.paper;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = m.accent;
      ctx.fillRect(0, h - 220, w, 220);
    }
  }

  ctx.fillStyle = m.ink;
  ctx.globalAlpha = 0.92;
  ctx.font = "600 22px sans-serif";
  ctx.fillText(String(m.yearStart), 48, h - 88);
  ctx.font = "500 28px serif";
  ctx.fillText(m.short.toUpperCase(), 48, h - 48);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const bgVert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const bgFrag = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec3 uA;
uniform vec3 uB;
uniform vec2 uRes;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0,0.0));
  float c = hash(i + vec2(0.0,1.0));
  float d = hash(i + vec2(1.0,1.0));
  vec2 u = f*f*(3.0-2.0*f);
  return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float n = noise(p * 2.2 + uTime * 0.03);
  float n2 = noise(p * 6.0 - uTime * 0.02);
  float v = length(p);
  vec3 col = mix(uA, uB, n * 0.55 + uv.y * 0.35);
  col += 0.035 * n2;
  col *= 1.0 - v * 0.55;
  float scan = sin(gl_FragCoord.y * 1.5) * 0.015;
  col -= scan;
  float g = hash(gl_FragCoord.xy + uTime) * 0.045;
  col += g;
  gl_FragColor = vec4(col, 1.0);
}`;

export class ArchiveScene {
  constructor(canvas, onSelect) {
    this.canvas = canvas;
    this.onSelect = onSelect;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.index = 0;
    this.targetIndex = 0;
    this.progress = 0;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-2, -2);
    this.relics = [];
    this.clock = new THREE.Clock();
    this.alive = true;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0c0a08, 0.032);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 120);
    this.camera.position.set(0, 2, 16);

    this.camPos = new THREE.Vector3(0, 2, 16);
    this.camLook = new THREE.Vector3(0, 0, 0);

    this._bg();
    this._lights();
    this._dust();
    this._helix();
    this._spine();

    window.addEventListener("resize", this._resize);
    canvas.addEventListener("pointermove", this._onMove);
    canvas.addEventListener("click", this._onClick);

    this.renderer.setAnimationLoop(this._tick);
  }

  _bg() {
    const geo = new THREE.PlaneGeometry(2, 2);
    this.bgUniforms = {
      uTime: { value: 0 },
      uA: { value: new THREE.Color("#0c0a08") },
      uB: { value: new THREE.Color("#1a120c") },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: bgVert,
      fragmentShader: bgFrag,
      uniforms: this.bgUniforms,
      depthWrite: false,
      depthTest: false,
    });
    this.bg = new THREE.Mesh(geo, mat);
    this.bg.frustumCulled = false;
    this.bg.renderOrder = -10;
    this.scene.add(this.bg);
  }

  _lights() {
    this.scene.add(new THREE.AmbientLight(0xfff1e0, 0.45));
    const key = new THREE.DirectionalLight(0xffe6c8, 1.15);
    key.position.set(6, 10, 8);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0x88a0ff, 0.25);
    fill.position.set(-8, -4, -6);
    this.scene.add(fill);
    this.rim = new THREE.PointLight(0xc45c26, 8, 40, 2);
    this.scene.add(this.rim);
  }

  _dust() {
    const count = this.reduced ? 400 : 1800;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
      const warm = Math.random();
      col[i * 3] = 0.85 + warm * 0.15;
      col[i * 3 + 1] = 0.75 + warm * 0.1;
      col[i * 3 + 2] = 0.55;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    this.dust = new THREE.Points(geo, mat);
    this.scene.add(this.dust);
  }

  _helix() {
    const group = new THREE.Group();
    MOVEMENTS.forEach((m, i) => {
      const tex = makeRelicTexture(m);
      const geo = new THREE.PlaneGeometry(2.3, 3.05);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.42,
        metalness: 0.08,
        emissive: new THREE.Color(m.accent),
        emissiveIntensity: 0.04,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const frame = new THREE.Mesh(
        new THREE.PlaneGeometry(2.42, 3.17),
        new THREE.MeshBasicMaterial({ color: 0x1a1612, side: THREE.BackSide })
      );
      frame.position.z = -0.01;

      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.06, 0.06),
        new THREE.MeshStandardMaterial({
          color: m.accent,
          emissive: m.accent,
          emissiveIntensity: 0.7,
          roughness: 0.3,
        })
      );
      bar.position.set(0, -1.62, 0.02);

      const g = new THREE.Group();
      g.add(frame, mesh, bar);
      const p = helixPoint(i, MOVEMENTS.length);
      g.position.copy(p);
      g.lookAt(0, p.y, 0);
      g.userData = { index: i, id: m.id };
      group.add(g);
      this.relics.push(g);
    });
    this.helix = group;
    this.scene.add(group);
  }

  _spine() {
    const pts = [];
    const n = 160;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const idx = u * (MOVEMENTS.length - 1);
      pts.push(helixPoint(idx, MOVEMENTS.length));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 220, 0.018, 6, false);
    const mat = new THREE.MeshBasicMaterial({ color: 0xc45c26, transparent: true, opacity: 0.55 });
    this.scene.add(new THREE.Mesh(geo, mat));
  }

  setIndex(i, instant = false) {
    const next = Math.max(0, Math.min(MOVEMENTS.length - 1, i));
    this.targetIndex = next;
    if (instant || this.reduced) {
      this.index = next;
      this.progress = next;
    }
  }

  _cameraFor(t) {
    const count = MOVEMENTS.length;
    const look = helixPoint(t, count);
    const angle = (t / Math.max(1, count - 1)) * TAU * 1.85 + Math.PI * 0.25;
    const dist = 7.4;
    const pos = new THREE.Vector3(
      Math.cos(angle) * (7.2 + dist) * 0.35 + Math.cos(angle + Math.PI * 0.5) * 4.6,
      look.y + 0.35,
      Math.sin(angle) * (7.2 + dist) * 0.35 + Math.sin(angle + Math.PI * 0.5) * 4.6
    );
    return { pos, look };
  }

  _tick = () => {
    if (!this.alive) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    this.bgUniforms.uTime.value = t;

    const lerp = this.reduced ? 1 : 1 - Math.pow(0.001, dt);
    this.progress += (this.targetIndex - this.progress) * (this.reduced ? 1 : 0.08);
    this.index = Math.round(this.progress);

    const cam = this._cameraFor(this.progress);
    this.camPos.lerp(cam.pos, this.reduced ? 1 : 0.07);
    this.camLook.lerp(cam.look, this.reduced ? 1 : 0.09);
    const breathe = this.reduced ? 0 : Math.sin(t * 0.35) * 0.05;
    this.camera.position.copy(this.camPos);
    this.camera.position.y += breathe;
    this.camera.lookAt(this.camLook);

    const active = MOVEMENTS[this.index];
    if (active) {
      this.rim.color.set(active.accent);
      this.rim.position.copy(this.relics[this.index].position);
      this.bgUniforms.uB.value.lerp(new THREE.Color(active.paper).multiplyScalar(0.18), 0.04);
    }

    this.relics.forEach((g, i) => {
      const d = Math.abs(i - this.progress);
      const live = d < 0.55;
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, live ? 1.08 : 0.92, 0.08));
      g.children[1].material.emissiveIntensity = live ? 0.14 : 0.03;
      if (!this.reduced) g.rotation.z = Math.sin(t * 0.4 + i) * 0.015;
    });

    if (this.dust && !this.reduced) {
      this.dust.rotation.y = t * 0.012;
    }

    this.renderer.render(this.scene, this.camera);
  };

  _resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.bgUniforms.uRes.value.set(w, h);
  };

  _onMove = (e) => {
    const r = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.relics, true);
    this.canvas.style.cursor = hits.length ? "pointer" : "default";
  };

  _onClick = () => {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.relics, true);
    if (!hits.length) return;
    let obj = hits[0].object;
    while (obj && obj.userData.id == null) obj = obj.parent;
    if (obj && obj.userData.id != null) this.onSelect(obj.userData.index);
  };

  dispose() {
    this.alive = false;
    this.renderer.setAnimationLoop(null);
    window.removeEventListener("resize", this._resize);
    this.canvas.removeEventListener("pointermove", this._onMove);
    this.canvas.removeEventListener("click", this._onClick);
    this.renderer.dispose();
  }
}
