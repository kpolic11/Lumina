import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * A small physically-minded camera simulator.
 * Scene units are metres. The camera is a real lens + sensor: field of view from focal length and
 * sensor size, depth of field from the thin-lens circle of confusion, exposure from f-number,
 * shutter and ISO, motion blur by rendering sub-frames during the shutter time, sensor noise
 * from photon (shot) noise and read noise, white balance from colour temperatures.
 */

export type SensorId = 'ff' | 'apsc' | 'm43' | 'phone';
export const SENSORS: Record<SensorId, { w: number; h: number; fwc: number; name: string }> = {
  ff: { w: 36, h: 24, fwc: 9000, name: 'Full frame' },
  apsc: { w: 23.5, h: 15.6, fwc: 4000, name: 'APS-C' },
  m43: { w: 17.3, h: 13, fwc: 2100, name: 'Micro 4/3' },
  phone: { w: 9.8, h: 7.3, fwc: 650, name: '1/1.3″' },
};

export type SimState = {
  N: number; // f-number
  t: number; // shutter, seconds
  iso: number;
  focus: number; // metres
  f: number; // focal length, mm
  sensor: SensorId;
  camK: number; // white balance set on the camera (K)
  lightK: number; // colour of the light in the scene (K)
  sceneEV: number; // brightness of the scene at ISO 100 (EV100)
  camZ: number; // camera distance from the subject, metres
  shake: boolean; // hand-held
  pan: boolean;
  loupe: boolean;
};

export const SUBJECT_Z = -4; // the plaster head stands 4 m from the camera position (camZ = 0)

/** Kelvin → linear RGB (Tanner Helland's fit, then to linear). */
export function kelvin(k: number): [number, number, number] {
  const t = k / 100;
  let r: number, g: number, b: number;
  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }
  const lin = (v: number) => {
    const c = Math.min(255, Math.max(0, v)) / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return [lin(r), lin(g), lin(b)];
}

const lum = (c: [number, number, number]) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
function tint(k: number): THREE.Color {
  const c = kelvin(k);
  const l = lum(c);
  return new THREE.Color(c[0] / l, c[1] / l, c[2] / l);
}

/* ───────────── procedural textures ───────────── */

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function pavingTex() {
  return canvasTex(
    512,
    512,
    (g) => {
      g.fillStyle = '#6d655c';
      g.fillRect(0, 0, 512, 512);
      const rows = 8;
      for (let r = 0; r < rows; r++) {
        const h = 512 / rows;
        let x = r % 2 ? -40 : 0;
        while (x < 512) {
          const w = 70 + rnd() * 60;
          const v = 150 + rnd() * 40;
          g.fillStyle = `rgb(${v + 8},${v},${v - 10})`;
          g.fillRect(x + 3, r * h + 3, w - 6, h - 6);
          for (let k = 0; k < 40; k++) {
            g.fillStyle = `rgba(${rnd() > 0.5 ? '0,0,0' : '255,255,255'},${0.04 + rnd() * 0.05})`;
            g.fillRect(x + 3 + rnd() * (w - 8), r * h + 3 + rnd() * (h - 8), 2 + rnd() * 6, 2 + rnd() * 4);
          }
          x += w;
        }
      }
    },
    [3, 40],
  );
}

function grassTex() {
  return canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = '#3f5a2a';
      g.fillRect(0, 0, 256, 256);
      for (let k = 0; k < 5000; k++) {
        const v = rnd();
        g.fillStyle = v > 0.6 ? 'rgba(120,150,70,0.5)' : v > 0.3 ? 'rgba(40,60,25,0.5)' : 'rgba(90,110,50,0.5)';
        g.fillRect(rnd() * 256, rnd() * 256, 1, 2 + rnd() * 4);
      }
    },
    [20, 120],
  );
}

function signTex(txt: string) {
  return canvasTex(256, 128, (g) => {
    g.fillStyle = '#f2ece0';
    g.fillRect(0, 0, 256, 128);
    g.strokeStyle = '#2b2520';
    g.lineWidth = 8;
    g.strokeRect(4, 4, 248, 120);
    g.fillStyle = '#1f1a16';
    g.font = 'bold 76px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(txt, 128, 68);
  });
}

function hedgeTex() {
  return canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = '#233418';
      g.fillRect(0, 0, 256, 256);
      for (let k = 0; k < 2500; k++) {
        const v = rnd();
        g.fillStyle = v > 0.7 ? 'rgba(110,140,60,0.7)' : v > 0.35 ? 'rgba(50,80,30,0.7)' : 'rgba(20,35,14,0.8)';
        g.beginPath();
        g.ellipse(rnd() * 256, rnd() * 256, 2 + rnd() * 4, 1 + rnd() * 3, rnd() * 3, 0, Math.PI * 2);
        g.fill();
      }
    },
    [12, 2],
  );
}

/* ───────────── post-processing shaders ───────────── */

const quadVS = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const accumFS = /* glsl */ `
uniform sampler2D tSrc; uniform float uW; varying vec2 vUv;
void main() { gl_FragColor = vec4(texture2D(tSrc, vUv).rgb * uW, 1.0); }
`;

const finalFS = /* glsl */ `
precision highp float;
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uRes;
uniform float uNear, uFar;
uniform float uFocus;       // m
uniform float uCocK;        // CoC in pixels = uCocK * |D - S| / D
uniform float uMaxBlur;     // px
uniform float uDiff;        // diffraction blur radius, px
uniform float uExposure;
uniform vec3 uWB;
uniform float uFwc;         // full-well, scaled
uniform float uGain;        // ISO / 100
uniform float uSeed;
uniform float uLoupe;       // 0 or zoom factor
uniform vec2 uLoupeAt;
varying vec2 vUv;

float lin(float d) { float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
float coc(vec2 uv) {
  float D = lin(texture2D(tDepth, uv).x);
  return min(uMaxBlur, uCocK * abs(D - uFocus) / max(D, 0.01) + uDiff);
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32 + uSeed); return fract(p.x * p.y); }
float gauss(vec2 p) {
  float u1 = max(1e-6, hash(p)); float u2 = hash(p + 17.13);
  return sqrt(-2.0 * log(u1)) * cos(6.2831853 * u2);
}
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }

const float GOLDEN = 2.39996323;
vec3 dof(vec2 uv) {
  float D0 = lin(texture2D(tDepth, uv).x);
  float cs = coc(uv);
  vec3 col = texture2D(tColor, uv).rgb;
  if (cs < 0.6) return col;
  float tot = 1.0;
  float radius = 0.7;
  for (float ang = 0.0; ang < 400.0; ang += GOLDEN) {
    if (radius >= uMaxBlur) break;
    vec2 tc = uv + vec2(cos(ang), sin(ang)) * radius / uRes;
    vec3 sc = texture2D(tColor, tc).rgb;
    float D = lin(texture2D(tDepth, tc).x);
    float ss = coc(tc);
    if (D > D0) ss = clamp(ss, 0.0, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    col += mix(col / tot, sc, m);
    tot += 1.0;
    radius += 0.55 / radius;
    radius = max(radius, 0.7);
  }
  return col / tot;
}

void main() {
  vec2 uv = vUv;
  if (uLoupe > 0.0) uv = uLoupeAt + (vUv - 0.5) / uLoupe;
  vec3 c = dof(uv) * uExposure;
  // sensor: photons (shot noise) + read noise, amplified by ISO
  vec2 px = floor(uv * uRes * max(uLoupe, 1.0));
  vec3 e = c * uFwc / uGain;
  vec3 n = vec3(gauss(px), gauss(px + 3.1), gauss(px + 7.7));
  float lumN = gauss(px + 11.9);
  e += (0.55 * vec3(lumN) + 0.45 * n) * sqrt(max(e, 0.0) + 9.0);
  c = max(e * uGain / uFwc, 0.0);
  c *= uWB;
  c = aces(c * 0.85);
  gl_FragColor = vec4(srgb(c), 1.0);
}
`;

/* ───────────── the engine ───────────── */

export class CameraSimEngine {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1.5, 0.1, 400);
  rt: THREE.WebGLRenderTarget;
  acc: THREE.WebGLRenderTarget;
  post: THREE.Scene;
  postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  finalMat: THREE.ShaderMaterial;
  accMat: THREE.ShaderMaterial;
  quad: THREE.Mesh;
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  sky: THREE.Mesh;
  bulbs: THREE.Mesh[] = [];
  bulbMat!: THREE.MeshBasicMaterial;
  wheel = new THREE.Group();
  ready = false;
  w = 0;
  h = 0;
  onReady: () => void;

  constructor(canvas: HTMLCanvasElement, onReady: () => void) {
    this.onReady = onReady;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const mk = (depth: boolean) => {
      const r = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: depth ? 4 : 0 });
      if (depth) r.depthTexture = new THREE.DepthTexture(4, 4, THREE.FloatType);
      return r;
    };
    this.rt = mk(true);
    this.acc = mk(false);

    this.finalMat = new THREE.ShaderMaterial({
      vertexShader: quadVS,
      fragmentShader: finalFS,
      uniforms: {
        tColor: { value: this.acc.texture },
        tDepth: { value: this.rt.depthTexture },
        uRes: { value: new THREE.Vector2() },
        uNear: { value: this.camera.near },
        uFar: { value: this.camera.far },
        uFocus: { value: 4 },
        uCocK: { value: 0 },
        uMaxBlur: { value: 20 },
        uDiff: { value: 0 },
        uExposure: { value: 1 },
        uWB: { value: new THREE.Vector3(1, 1, 1) },
        uFwc: { value: 9000 },
        uGain: { value: 1 },
        uSeed: { value: 0 },
        uLoupe: { value: 0 },
        uLoupeAt: { value: new THREE.Vector2(0.5, 0.5) },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.accMat = new THREE.ShaderMaterial({
      vertexShader: quadVS,
      fragmentShader: accumFS,
      uniforms: { tSrc: { value: null }, uW: { value: 1 } },
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      transparent: true,
    });
    this.post = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.finalMat);
    this.post.add(this.quad);

    /* lights */
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.position.set(-6, 9, 4);
    this.sun.target.position.set(0, 0, SUBJECT_Z);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -8;
    sc.right = 8;
    sc.top = 10;
    sc.bottom = -30;
    sc.near = 1;
    sc.far = 60;
    this.sun.shadow.bias = -0.0003;
    this.sun.shadow.normalBias = 0.02;
    this.sun.shadow.radius = 3;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbfd4ff, 0x4a3f30, 1);
    this.scene.add(this.hemi);

    /* sky dome */
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(300, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uTop: { value: new THREE.Color(0.25, 0.42, 0.85) }, uHor: { value: new THREE.Color(0.85, 0.85, 0.9) }, uK: { value: 1 } },
        vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 uTop; uniform vec3 uHor; uniform float uK; varying vec3 vP; void main(){ float h = clamp(vP.y, 0.0, 1.0); gl_FragColor = vec4(mix(uHor, uTop, pow(h, 0.6)) * uK, 1.0); }',
      }),
    );
    this.scene.add(this.sky);

    this.build();
  }

  build() {
    const S = this.scene;
    seed = 7;
    // ground: grass, with a paved path running away from the camera
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(80, 400), new THREE.MeshStandardMaterial({ map: grassTex(), roughness: 1 }));
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(0, -0.001, -190);
    grass.receiveShadow = true;
    S.add(grass);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(3, 120), new THREE.MeshStandardMaterial({ map: pavingTex(), roughness: 0.95 }));
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, 0, -55);
    path.receiveShadow = true;
    S.add(path);

    // hedges far away
    const hedgeMat = new THREE.MeshStandardMaterial({ map: hedgeTex(), roughness: 1 });
    for (const x of [-9, 9]) {
      const hdg = new THREE.Mesh(new THREE.BoxGeometry(6, 2.4, 70), hedgeMat);
      hdg.position.set(x, 1.2, -45);
      hdg.castShadow = hdg.receiveShadow = true;
      S.add(hdg);
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(40, 3.2, 2), hedgeMat);
    back.position.set(0, 1.6, -60);
    back.receiveShadow = true;
    S.add(back);

    // trees (simple but shaded): trunks + clustered foliage spheres
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 1 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3d5a26, roughness: 1 });
    const tree = (x: number, z: number, s: number) => {
      const g = new THREE.Group();
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 2.6 * s, 10), trunkMat);
      tr.position.y = 1.3 * s;
      g.add(tr);
      for (let k = 0; k < 14; k++) {
        const r = (0.5 + rnd() * 0.5) * s;
        const geo = new THREE.IcosahedronGeometry(r, 3);
        const pos = geo.attributes.position;
        for (let v = 0; v < pos.count; v++) {
          const px = pos.getX(v), py = pos.getY(v), pz = pos.getZ(v);
          const nse = 1 + 0.22 * Math.sin(px * 9.1 + pz * 4.3) * Math.cos(py * 7.7 + px * 3.1) + 0.1 * Math.sin(pz * 17 + py * 13);
          pos.setXYZ(v, px * nse, py * nse, pz * nse);
        }
        geo.computeVertexNormals();
        const mat = leafMat.clone();
        mat.color.offsetHSL((rnd() - 0.5) * 0.04, (rnd() - 0.5) * 0.15, (rnd() - 0.5) * 0.08);
        const b = new THREE.Mesh(geo, mat);
        b.position.set((rnd() - 0.5) * 1.8 * s, (2.8 + rnd() * 1.6) * s, (rnd() - 0.5) * 1.8 * s);
        g.add(b);
      }
      g.traverse((o) => ((o as THREE.Mesh).castShadow = (o as THREE.Mesh).receiveShadow = true));
      g.position.set(x, 0, z);
      S.add(g);
    };
    tree(-5.5, -18, 1.2);
    tree(6, -26, 1.4);
    tree(-6.5, -36, 1.5);
    tree(5, -44, 1.3);
    tree(-3.5, -52, 1.2);

    // distance posts: number = metres from the camera's starting point
    const postMat = new THREE.MeshStandardMaterial({ color: 0x7a5c3e, roughness: 0.9 });
    [1.5, 2.5, 6, 10, 16, 25].forEach((d, i) => {
      const x = i % 2 ? 1.9 : -1.9;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.1, 0.09), postMat);
      post.position.set(x, 0.55, -d);
      post.castShadow = post.receiveShadow = true;
      S.add(post);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), new THREE.MeshStandardMaterial({ map: signTex(`${d} m`), roughness: 0.8 }));
      sign.position.set(x, 1.0, -d + 0.05);
      sign.castShadow = true;
      S.add(sign);
    });

    // string lights between two poles, far behind the subject
    this.bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.75, 0.45) });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2c2a28, roughness: 0.7 });
    for (const [z, x0, x1] of [
      [-14, -3.2, 3.2],
      [-20, -3.4, 3.4],
    ] as [number, number, number][]) {
      for (const x of [x0, x1]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 3.2, 8), poleMat);
        p.position.set(x, 1.6, z);
        p.castShadow = true;
        S.add(p);
      }
      const n = 16;
      for (let k = 0; k <= n; k++) {
        const u = k / n;
        const x = x0 + (x1 - x0) * u;
        const y = 3.1 - 0.7 * Math.sin(Math.PI * u);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), this.bulbMat);
        b.position.set(x, y, z);
        S.add(b);
        this.bulbs.push(b);
      }
    }

    // pedestal + the head (subject)
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), new THREE.MeshStandardMaterial({ color: 0xb3a998, roughness: 0.9 }));
    ped.position.set(0, 0.575, SUBJECT_Z);
    ped.castShadow = ped.receiveShadow = true;
    S.add(ped);

    // a pinwheel on a stick, to show motion
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.28, 8), new THREE.MeshStandardMaterial({ color: 0xdedad2 }));
    stick.position.set(0.75, 0.64, SUBJECT_Z + 0.4);
    stick.castShadow = true;
    S.add(stick);
    const cols = [0xd8402f, 0xf2c230, 0x2f7fd8, 0x3aa357];
    for (let k = 0; k < 4; k++) {
      const blade = new THREE.Mesh(new THREE.CircleGeometry(0.12, 3, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: cols[k], roughness: 0.6, side: THREE.DoubleSide }));
      blade.rotation.z = (k * Math.PI) / 2;
      blade.castShadow = true;
      this.wheel.add(blade);
    }
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), new THREE.MeshStandardMaterial({ color: 0xeeeeee }));
    this.wheel.add(hub);
    this.wheel.position.set(0.75, 1.3, SUBJECT_Z + 0.42);
    S.add(this.wheel);

    new GLTFLoader().load(`${import.meta.env.BASE_URL}models/head.glb`, (g) => {
      const head = g.scene;
      head.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          m.castShadow = m.receiveShadow = true;
          m.material = new THREE.MeshStandardMaterial({ color: 0xebe4d8, roughness: 0.7 });
        }
      });
      const box = new THREE.Box3().setFromObject(head);
      const size = box.getSize(new THREE.Vector3());
      const s = 0.42 / size.y; // a life-size bust
      head.scale.setScalar(s);
      const c = box.getCenter(new THREE.Vector3()).multiplyScalar(s);
      head.position.set(-c.x, 1.15 + 0.21 - c.y, SUBJECT_Z - c.z);
      S.add(head);
      this.ready = true;
      this.onReady();
    });
  }

  resize(w: number, h: number) {
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    this.w = Math.round(w * dpr);
    this.h = Math.round(h * dpr);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(this.w, this.h, false);
    this.rt.setSize(this.w, this.h);
    this.acc.setSize(this.w, this.h);
    (this.finalMat.uniforms.uRes.value as THREE.Vector2).set(this.w, this.h);
  }

  /** set up the scene's light for the given brightness and colour */
  private light(st: SimState) {
    const k = Math.pow(2, st.sceneEV - 15);
    const sunOn = st.sceneEV >= 14;
    const c = tint(st.lightK);
    this.sun.color.copy(c);
    this.sun.intensity = sunOn ? 2.6 * k : 0;
    this.hemi.color.copy(c).lerp(new THREE.Color(0.75, 0.85, 1.1), sunOn ? 0.5 : 0.2);
    this.hemi.intensity = (sunOn ? 0.55 : 6.0) * k;
    const sm = this.sky.material as THREE.ShaderMaterial;
    sm.uniforms.uK.value = (sunOn ? 1.15 : 1.6) * k;
    (sm.uniforms.uTop.value as THREE.Color).set(st.sceneEV >= 13 ? 0x4a72c8 : st.sceneEV >= 11 ? 0x8a94a6 : 0x34405e);
    (sm.uniforms.uHor.value as THREE.Color).copy(c).lerp(new THREE.Color(0.62, 0.72, 0.9), st.sceneEV >= 13 ? 0.55 : 0.2).multiplyScalar(0.9);
    // bulbs: fixed absolute brightness (≈ a few hundred cd/m² in this scale)
    this.bulbMat.color.setRGB(1.0, 0.72, 0.42).multiplyScalar(6.0 * Math.pow(2, Math.max(0, st.sceneEV - 12) * 0.5));
  }

  render(st: SimState, opts: { time?: number } = {}) {
    if (!this.ready || !this.w) return;
    const R = this.renderer;
    const sen = SENSORS[st.sensor];
    // camera: field of view from focal length and sensor height
    this.camera.aspect = this.w / this.h;
    const sensH = sen.w / this.camera.aspect;
    this.camera.fov = (2 * Math.atan(sensH / (2 * st.f)) * 180) / Math.PI;
    this.camera.updateProjectionMatrix();
    const camZ = st.camZ;
    const base = new THREE.Vector3(0, 1.45, camZ);
    const target = new THREE.Vector3(0, 1.3, SUBJECT_Z);
    this.light(st);

    // exposure: grey card under full sun at EV 15 ≈ 0.18 when the camera is set to EV 15
    const camEV = Math.log2((st.N * st.N) / st.t) - Math.log2(st.iso / 100);
    const exposure = 0.18 * 1.35 * Math.pow(2, 15 - camEV);

    // motion during the exposure: sub-frames
    const time = opts.time ?? 0;
    const omega = Math.PI * 2 * 1.6; // pinwheel, rev/s
    const moving = st.t >= 1 / 2000;
    const shakeAmp = st.shake ? Math.max(0, st.t * (st.f / 50) * 0.012) : 0; // radians-ish
    const K = !moving ? 1 : Math.min(24, Math.max(2, Math.ceil(Math.log2(st.t * 4000) * 3)));
    R.setRenderTarget(this.acc);
    R.setClearColor(0x000000, 1);
    R.clear();
    this.accMat.uniforms.tSrc.value = this.rt.texture;
    this.accMat.uniforms.uW.value = 1 / K;
    const accQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.accMat);
    const accScene = new THREE.Scene();
    accScene.add(accQuad);
    for (let k = 0; k < K; k++) {
      const u = K === 1 ? 0 : k / (K - 1) - 0.5;
      this.wheel.rotation.z = -(time + u * st.t) * omega;
      this.camera.position.copy(base);
      this.camera.lookAt(target);
      if (shakeAmp > 0) {
        // a hand-held wobble: a smooth random path during the exposure
        const a = shakeAmp * Math.sin(u * 5.1 + 1.3);
        const b = shakeAmp * Math.cos(u * 3.7 + 0.4) * 0.7;
        this.camera.rotateY(a);
        this.camera.rotateX(b);
      }
      R.setRenderTarget(this.rt);
      R.setClearColor(0x000000, 1);
      R.clear();
      R.render(this.scene, this.camera);
      R.setRenderTarget(this.acc);
      R.autoClear = false;
      R.render(accScene, this.postCam);
      R.autoClear = true;
    }
    accQuad.geometry.dispose();

    // depth of field: CoC (px) = A f / (S − f) · |D − S| / D, converted to pixels
    const f = st.f / 1000;
    const A = f / st.N;
    const S = Math.max(st.focus, f * 1.01);
    const cocSensorPerUnit = (A * f) / (S - f); // metres on the sensor, times |D−S|/D
    const pxPerM = this.w / (sen.w / 1000);
    const U = this.finalMat.uniforms;
    U.uFocus.value = S;
    U.uCocK.value = (cocSensorPerUnit * pxPerM) / 2; // radius
    U.uMaxBlur.value = Math.max(6, this.w / 28);
    // diffraction: Airy disc radius 1.22 λ N on the sensor
    U.uDiff.value = ((1.22 * 0.00055 * st.N) / 1000) * pxPerM * (st.loupe ? 1 : 0.6);
    U.uExposure.value = exposure;
    const wbCam = kelvin(st.camK);
    const wbRef = kelvin(6500);
    const wb = [wbRef[0] / wbCam[0], wbRef[1] / wbCam[1], wbRef[2] / wbCam[2]];
    const wl = lum(wb as [number, number, number]);
    (U.uWB.value as THREE.Vector3).set(wb[0] / wl, wb[1] / wl, wb[2] / wl);
    U.uFwc.value = sen.fwc;
    U.uGain.value = st.iso / 100;
    U.uSeed.value = (time * 13.37) % 7;
    U.uLoupe.value = st.loupe ? 4 : 0;
    (U.uLoupeAt.value as THREE.Vector2).set(0.5, 0.6);
    R.setRenderTarget(null);
    R.render(this.post, this.postCam);
  }

  /** luminance histogram of what is on screen (64 bins) and clipped fractions */
  histogram(canvas: HTMLCanvasElement): { bins: number[]; lo: number; hi: number } {
    const c = document.createElement('canvas');
    c.width = 120;
    c.height = 80;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(canvas, 0, 0, 120, 80);
    const d = g.getImageData(0, 0, 120, 80).data;
    const bins = new Array(64).fill(0);
    let lo = 0;
    let hi = 0;
    for (let i = 0; i < d.length; i += 4) {
      const y = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      bins[Math.min(63, Math.floor(y / 4))]++;
      if (Math.max(d[i], d[i + 1], d[i + 2]) >= 252) hi++;
      if (y <= 3) lo++;
    }
    const n = d.length / 4;
    return { bins: bins.map((b) => b / n), lo: lo / n, hi: hi / n };
  }

  dispose() {
    this.renderer.dispose();
    this.rt.dispose();
    this.acc.dispose();
  }
}

/* ───────────── optics helpers (for read-outs) ───────────── */

export function dofLimits(st: SimState): { near: number; far: number; H: number } {
  const sen = SENSORS[st.sensor];
  const c = Math.hypot(sen.w, sen.h) / 1500 / 1000; // circle of confusion, m
  const f = st.f / 1000;
  const H = (f * f) / (st.N * c) + f;
  const s = st.focus;
  const near = (s * (H - f)) / (H + s - 2 * f);
  const far = s >= H ? Infinity : (s * (H - f)) / (H - s);
  return { near, far, H };
}

export const camEV = (st: SimState) => Math.log2((st.N * st.N) / st.t) - Math.log2(st.iso / 100);
