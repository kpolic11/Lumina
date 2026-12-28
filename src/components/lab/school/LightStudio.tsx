import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useLanguage } from '../../../i18n/LanguageContext';
import { PlasterHead } from '../rich/PlasterHead';

/**
 * A small real studio: a scanned plaster head in front of a grey wall, lit by one lamp.
 * The lamp is an area light approximated by several shadow-casting spot lights spread over
 * a disc, so a big source gives soft shadow edges for real and a bare bulb gives hard ones.
 *
 * az: 0° = next to the camera, 90° = at the subject's left (frame right), 180° = behind.
 * el: height of the lamp in degrees.
 * size: 0 bare bulb … 4 big softbox.
 */

const N_SAMPLES = 12;
const RIM = { dir: { value: new THREE.Vector3() }, k: { value: 0 } };
const DIST = 9; // lamp distance from the head (≈ 1.5 m in this scene's scale)
const RADII = [0, 0.7, 1.6, 2.8, 4.2]; // source radius for each size

type Preset = { k: string; az: number; el: number; size: number };

const TXT = {
  el: {
    title: '3 · Παίξε με το φως',
    sub: 'Σύρε τη λάμπα γύρω από το κεφάλι (κάτοψη) ή πάνω-κάτω (πλάγια όψη). Άλλαξε το μέγεθος της πηγής και κοίτα τις σκιές.',
    top: 'Κάτοψη · από πού',
    side: 'Πλάγια όψη · πόσο ψηλά',
    size: 'Μέγεθος πηγής',
    sizes: ['Γυμνή λάμπα', 'Μικρός προβολέας', 'Ομπρέλα', 'Softbox', 'Μεγάλο παράθυρο'],
    hard: 'Σκληρό',
    soft: 'Μαλακό',
    cam: 'μηχανή',
    presets: 'Δοκίμασε',
    p: { front: 'Μπροστινό', side: 'Πλάγιο', back: 'Κόντρα', rem: 'Rembrandt', top: 'Από πάνω', below: 'Από κάτω' } as Record<string, string>,
    loading: 'Φορτώνει το στούντιο…',
    credit: '3D σάρωση κεφαλιού: Lee Perry-Smith (Infinite Realities) · CC BY 3.0',
    look: 'Τι να κοιτάξεις',
    deg: (az: number, el: number) => `${az}° γύρω · ${el > 0 ? '+' : ''}${el}° ύψος`,
  },
  en: {
    title: '3 · Play with the light',
    sub: 'Drag the lamp around the head (top view) or up and down (side view). Change the size of the source and watch the shadows.',
    top: 'Top view · where from',
    side: 'Side view · how high',
    size: 'Source size',
    sizes: ['Bare bulb', 'Small spot', 'Umbrella', 'Softbox', 'Big window'],
    hard: 'Hard',
    soft: 'Soft',
    cam: 'camera',
    presets: 'Try',
    p: { front: 'Front', side: 'Side', back: 'Back', rem: 'Rembrandt', top: 'From above', below: 'From below' } as Record<string, string>,
    loading: 'Loading the studio…',
    credit: '3D head scan: Lee Perry-Smith (Infinite Realities) · CC BY 3.0',
    look: 'What to look at',
    deg: (az: number, el: number) => `${az}° around · ${el > 0 ? '+' : ''}${el}° height`,
  },
};

const PRESETS: Preset[] = [
  { k: 'front', az: 0, el: 8, size: 2 },
  { k: 'side', az: 90, el: 5, size: 1 },
  { k: 'back', az: 165, el: 20, size: 1 },
  { k: 'rem', az: 60, el: 42, size: 1 },
  { k: 'top', az: 10, el: 78, size: 1 },
  { k: 'below', az: 5, el: -40, size: 1 },
];

function describe(lang: 'el' | 'en', az: number, el: number, size: number): { name: string; look: string } {
  const el_ = lang === 'el';
  const soft = size >= 3;
  const hard = size <= 1;
  const edge = hard
    ? el_ ? ' Η σκιά έχει κοφτό όριο, γιατί η πηγή είναι μικρή.' : ' The shadow edge is sharp, because the source is small.'
    : soft
      ? el_ ? ' Η σκιά σβήνει σιγά-σιγά, γιατί η πηγή είναι μεγάλη.' : ' The shadow fades gradually, because the source is large.'
      : '';
  if (el <= -20)
    return { name: el_ ? 'Από κάτω' : 'From below', look: (el_ ? 'Οι σκιές πάνε προς τα πάνω, πάνω από τη μύτη και τα φρύδια. Δεν το βλέπουμε ποτέ στη φύση, γι’ αυτό μοιάζει τρομακτικό.' : 'Shadows go upwards, above the nose and the brows. We never see this in nature, so it looks scary.') + edge };
  if (el >= 65)
    return { name: el_ ? 'Από πάνω' : 'From above', look: (el_ ? 'Τα μάτια χάνονται σε σκοτεινές κόγχες και η σκιά της μύτης πέφτει πάνω στα χείλη, όπως στον ήλιο του μεσημεριού.' : 'The eyes sink into dark sockets and the nose shadow falls on the lips, like the midday sun.') + edge };
  if (az >= 125)
    return { name: el_ ? 'Κόντρα' : 'Back light', look: (el_ ? 'Το πρόσωπο είναι στη σκιά. Φωτίζεται μόνο μια λεπτή γραμμή στο περίγραμμα, στο κεφάλι και στους ώμους: έτσι ξεχωρίζει το θέμα από το φόντο. Με φωτεινό φόντο γίνεται σιλουέτα.' : 'The face is in shadow. Only a thin line on the outline, on the head and shoulders, is lit: that separates subject from background. With a bright background it becomes a silhouette.') + edge };
  if (az >= 75)
    return { name: el_ ? 'Πλάγιο' : 'Side light', look: (el_ ? 'Η μισή πλευρά φωτίζεται και η άλλη σκοτεινιάζει, με τη γραμμή να περνά από τη μύτη. Το πρόσωπο αποκτά όγκο και δράμα.' : 'One half is lit and the other goes dark, with the line passing along the nose. The face gains volume and drama.') + edge };
  if (az >= 30 && el >= 20)
    return { name: 'Rembrandt', look: (el_ ? 'Η σκιά της μύτης ενώνεται με τη σκιά του μάγουλου και αφήνει ένα μικρό φωτεινό τρίγωνο κάτω από το μάτι της σκοτεινής πλευράς.' : 'The nose shadow joins the cheek shadow and leaves a small bright triangle under the eye on the dark side.') + edge };
  if (az >= 15)
    return { name: el_ ? 'Θηλιά (λοξό)' : 'Loop (angled)', look: (el_ ? 'Η μύτη ρίχνει μια μικρή σκιά λοξά προς το μάγουλο. Το πιο συνηθισμένο, «κολακευτικό» φως για πορτρέτο.' : 'The nose casts a small shadow angled towards the cheek. The most common, flattering portrait light.') + edge };
  return { name: el_ ? 'Μπροστινό' : 'Front light', look: (el_ ? 'Σχεδόν καθόλου σκιές στο πρόσωπο: φαίνεται επίπεδο, χωρίς όγκο. Η σκιά πέφτει ακριβώς πίσω από το κεφάλι.' : 'Almost no shadows on the face: it looks flat, without volume. The shadow falls right behind the head.') + edge };
}

/* ───────────── the 3D scene ───────────── */

type Scene = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  lights: THREE.SpotLight[];
  bulb: THREE.Mesh;
  ready: boolean;
};

function makeScene(canvas: HTMLCanvasElement, onReady: () => void): Scene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  } catch {
    return null;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0d0c0b');
  const camera = new THREE.PerspectiveCamera(26, 4 / 5, 0.1, 100);
  camera.position.set(0, 0.9, 16);
  camera.lookAt(0, 0.5, 0);

  // a little light bouncing around the room, so shadows are not pure black
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x26221e, 0.12));

  // the wall behind
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ color: 0x8d8780, roughness: 1 }));
  wall.position.set(0, 0, -11);
  wall.receiveShadow = true;
  scene.add(wall);
  const lights: THREE.SpotLight[] = [];
  for (let k = 0; k < N_SAMPLES; k++) {
    const l = new THREE.SpotLight(0xfff1de, 0, 0, Math.PI / 5, 0.6, 0);
    l.castShadow = true;
    l.shadow.mapSize.set(1024, 1024);
    l.shadow.bias = -0.0004;
    l.shadow.normalBias = 0.02;
    l.shadow.camera.near = 2;
    l.shadow.camera.far = 40;
    l.target.position.set(0, 0, 0);
    scene.add(l, l.target);
    lights.push(l);
  }
  // the lamp itself, visible when it is in frame (behind the head)
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff6e8 }));
  scene.add(bulb);

  const S: Scene = { renderer, scene, camera, lights, bulb, ready: false };
  new GLTFLoader().load(`${import.meta.env.BASE_URL}models/head.glb`, (g) => {
    const head = g.scene;
    head.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = m.receiveShadow = true;
        const mat = new THREE.MeshStandardMaterial({ color: 0xece4d8, roughness: 0.6, metalness: 0 });
        // a light behind the subject grazes its edges: add that rim, which shadow maps cannot show on an open scan
        mat.onBeforeCompile = (sh) => {
          sh.uniforms.uRimDir = RIM.dir;
          sh.uniforms.uRim = RIM.k;
          sh.fragmentShader = sh.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform vec3 uRimDir;\nuniform float uRim;')
            .replace(
              '#include <emissivemap_fragment>',
              `#include <emissivemap_fragment>
              {
                vec3 vd = normalize(vViewPosition);
                float edge = smoothstep(0.42, 0.04, dot(normal, vd));
                vec2 nxy = normal.xy; float nl = length(nxy);
                vec2 lxy = uRimDir.xy; float ll = length(lxy);
                float facing = (nl > 0.001 && ll > 0.001) ? pow(clamp(dot(nxy / nl, lxy / ll) * 0.7 + 0.3, 0.0, 1.0), 1.5) : 0.5;
                totalEmissiveRadiance += vec3(1.0, 0.95, 0.86) * uRim * edge * facing;
              }`,
            );
        };
        m.material = mat;
      }
    });
    // scale the scan to ~ 7 units tall, centred
    const box = new THREE.Box3().setFromObject(head);
    const size = box.getSize(new THREE.Vector3());
    const s = 7 / size.y;
    head.scale.setScalar(s);
    const c = box.getCenter(new THREE.Vector3()).multiplyScalar(s);
    head.position.set(-c.x, -c.y + 0.3, -c.z);
    scene.add(head);
    S.ready = true;
    onReady();
  });
  return S;
}

function place(S: Scene, az: number, el: number, size: number) {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  // x: towards frame right … the subject's left is frame right, so 90° puts the lamp at frame right
  const dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  const centre = dir.clone().multiplyScalar(DIST);
  const up = Math.abs(dir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const b1 = new THREE.Vector3().crossVectors(dir, up).normalize();
  const b2 = new THREE.Vector3().crossVectors(dir, b1).normalize();
  const r = RADII[size];
  const n = r === 0 ? 1 : N_SAMPLES;
  // a little brighter for larger sources: in real life you open up, here we keep the exposure similar
  const total = az >= 110 ? 3.2 : 1.9; // a backlight is usually set brighter, so the rim reads
  S.lights.forEach((l, k) => {
    if (k >= n) {
      l.intensity = 0;
      l.castShadow = false;
      return;
    }
    l.castShadow = true;
    const t = n === 1 ? 0 : Math.sqrt((k + 0.5) / n);
    const ang = k * 2.39996;
    const p = centre.clone().addScaledVector(b1, r * t * Math.cos(ang)).addScaledVector(b2, r * t * Math.sin(ang));
    l.position.copy(p);
    l.intensity = (total * DIST * DIST) / n / 1.0;
    l.decay = 2;
    l.shadow.radius = 2 + size * 1.6;
  });
  // rim strength grows as the lamp goes behind the head; direction in view space
  RIM.k.value = dir.z < 0 ? Math.min(1, -dir.z * 1.3) * 2.6 : 0;
  RIM.dir.value.copy(dir).transformDirection(S.camera.matrixWorldInverse);
  S.bulb.position.copy(centre);
  S.bulb.scale.setScalar(0.6 + r * 0.25);
  // only visible when it is behind the head (in reality it would be out of frame otherwise)
  S.bulb.visible = dir.z < -0.3;
}

/* ───────────── controls ───────────── */

const TopMap: React.FC<{ az: number; size: number; cam: string; onAz: (v: number) => void }> = ({ az, size, cam, onAz }) => {
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const C = { x: 90, y: 80 };
  const R = 58;
  const a = (az * Math.PI) / 180;
  // seen from above with the camera at the bottom: the subject's left (frame right) is to the right
  const lx = C.x + R * Math.sin(a);
  const ly = C.y + R * Math.cos(a);
  const move = (e: React.PointerEvent) => {
    if (!drag.current || !ref.current) return;
    const bb = ref.current.getBoundingClientRect();
    const x = ((e.clientX - bb.left) / bb.width) * 180 - C.x;
    const y = ((e.clientY - bb.top) / bb.height) * 170 - C.y;
    let d = (Math.atan2(x, y) * 180) / Math.PI; // 0 = towards the camera
    d = Math.round(Math.abs(d) / 5) * 5;
    onAz(Math.min(180, d));
  };
  const len = 6 + size * 7;
  const px = Math.cos(a);
  const py = -Math.sin(a);
  return (
    <svg
      ref={ref}
      viewBox="0 0 180 170"
      className="w-full touch-none select-none cursor-grab active:cursor-grabbing"
      onPointerDown={(e) => {
        drag.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        move(e);
      }}
      onPointerMove={move}
      onPointerUp={() => (drag.current = false)}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={180}
      aria-valuenow={az}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onAz(Math.min(180, az + 5));
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onAz(Math.max(0, az - 5));
      }}
    >
      <rect x="0" y="0" width="180" height="170" rx="12" fill="#151311" />
      {/* zones */}
      <path d={`M${C.x} ${C.y} L${C.x + R * Math.sin(Math.PI / 6)} ${C.y + R * Math.cos(Math.PI / 6)} A${R} ${R} 0 0 0 ${C.x} ${C.y + R} Z`} fill="#f5c76b" opacity="0.07" />
      <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#57534e" strokeDasharray="3 4" />
      <text x={C.x} y={C.y - R - 4} textAnchor="middle" fontSize="8" fill="#78716c">180°</text>
      <text x={C.x + R + 4} y={C.y + 3} fontSize="8" fill="#78716c">90°</text>
      {/* wall */}
      <rect x="20" y="6" width="140" height="4" fill="#57534e" />
      {/* head from above, nose towards the camera */}
      <ellipse cx={C.x} cy={C.y} rx="12" ry="14" fill="#e7dfd2" />
      <path d={`M${C.x - 3.5} ${C.y + 12} L${C.x} ${C.y + 19} L${C.x + 3.5} ${C.y + 12} Z`} fill="#e7dfd2" />
      {/* camera */}
      <rect x={C.x - 11} y="150" width="22" height="13" rx="2.5" fill="#d6d3d1" />
      <circle cx={C.x} cy="156.5" r="4" fill="#1c1917" />
      <text x={C.x + 15} y="160" fontSize="8" fill="#a8a29e">{cam}</text>
      {/* beam */}
      <path d={`M${lx + px * len} ${ly + py * len} L${C.x + px * 12} ${C.y + py * 12} L${C.x - px * 12} ${C.y - py * 12} L${lx - px * len} ${ly - py * len} Z`} fill="#f5c76b" opacity="0.16" />
      {/* the lamp: a bar whose length is the source size */}
      <line x1={lx + px * len} y1={ly + py * len} x2={lx - px * len} y2={ly - py * len} stroke="#f5c76b" strokeWidth={size === 0 ? 0 : 6} strokeLinecap="round" />
      <circle cx={lx} cy={ly} r={size === 0 ? 6 : 4} fill="#fff1d0" stroke="#f5c76b" strokeWidth="2" />
      <circle cx={lx} cy={ly} r="16" fill="transparent" />
    </svg>
  );
};

const SideMap: React.FC<{ el: number; onEl: (v: number) => void }> = ({ el, onEl }) => {
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const C = { x: 70, y: 85 };
  const R = 58;
  const e = (el * Math.PI) / 180;
  const lx = C.x + R * Math.cos(e);
  const ly = C.y - R * Math.sin(e);
  const move = (ev: React.PointerEvent) => {
    if (!drag.current || !ref.current) return;
    const bb = ref.current.getBoundingClientRect();
    const x = ((ev.clientX - bb.left) / bb.width) * 150 - C.x;
    const y = C.y - ((ev.clientY - bb.top) / bb.height) * 170;
    let d = (Math.atan2(y, Math.max(1, x)) * 180) / Math.PI;
    d = Math.max(-45, Math.min(85, Math.round(d / 5) * 5));
    onEl(d);
  };
  return (
    <svg
      ref={ref}
      viewBox="0 0 150 170"
      className="w-full touch-none select-none cursor-grab active:cursor-grabbing"
      onPointerDown={(ev) => {
        drag.current = true;
        (ev.target as Element).setPointerCapture?.(ev.pointerId);
        move(ev);
      }}
      onPointerMove={move}
      onPointerUp={() => (drag.current = false)}
      role="slider"
      aria-valuemin={-45}
      aria-valuemax={85}
      aria-valuenow={el}
      tabIndex={0}
      onKeyDown={(k) => {
        if (k.key === 'ArrowUp' || k.key === 'ArrowRight') onEl(Math.min(85, el + 5));
        if (k.key === 'ArrowDown' || k.key === 'ArrowLeft') onEl(Math.max(-45, el - 5));
      }}
    >
      <rect x="0" y="0" width="150" height="170" rx="12" fill="#151311" />
      <path d={`M${C.x} ${C.y - R} A${R} ${R} 0 0 1 ${C.x + R * Math.cos(-Math.PI / 4)} ${C.y + R * Math.sin(Math.PI / 4)}`} fill="none" stroke="#57534e" strokeDasharray="3 4" />
      <line x1={C.x} y1={C.y} x2={C.x + R + 8} y2={C.y} stroke="#44403c" strokeDasharray="2 3" />
      {/* head in profile, facing the camera side */}
      <g transform={`translate(${C.x - 28} ${C.y - 25}) scale(0.56)`}>
        <path
          d="M40 10 C58 6 74 16 76 34 L77 40 C76 43 75 44 76 46 L84 57 L77 59 C78 61 78 63 77 64 C78 66 77 68 75 69 C76 73 74 77 68 78 L58 79 C54 79 52 82 52 88 L54 104 C70 108 86 114 92 130 L-6 130 C0 114 14 108 30 104 L32 84 C22 78 18 60 20 40 C22 22 30 12 40 10 Z"
          fill="#e7dfd2"
        />
        <path d="M38 44 C36 50 38 56 42 58" fill="none" stroke="#b8ad9c" strokeWidth="2" />
      </g>
      <line x1={lx} y1={ly} x2={C.x + 14} y2={C.y - 2} stroke="#f5c76b" strokeOpacity="0.5" strokeDasharray="3 3" />
      <circle cx={lx} cy={ly} r="6" fill="#fff1d0" stroke="#f5c76b" strokeWidth="2" />
      <circle cx={lx} cy={ly} r="16" fill="transparent" />
    </svg>
  );
};

/* ───────────── component ───────────── */

export const LightStudio: React.FC = () => {
  const { lang } = useLanguage();
  const L = lang === 'en' ? 'en' : 'el';
  const T = TXT[L];
  const canvas = useRef<HTMLCanvasElement>(null);
  const S = useRef<Scene | null>(null);
  const [ready, setReady] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const [az, setAz] = useState(45);
  const [el, setEl] = useState(35);
  const [size, setSize] = useState(1);

  const draw = useCallback(() => {
    const s = S.current;
    if (!s || !s.ready) return;
    place(s, az, el, size);
    s.renderer.render(s.scene, s.camera);
  }, [az, el, size]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const s = makeScene(c, () => setReady(true));
    if (!s) {
      setNoGL(true);
      return;
    }
    S.current = s;
    const fit = () => {
      const w = c.clientWidth;
      if (!w) return;
      s.renderer.setSize(w, Math.round((w * 5) / 4), false);
      if (s.ready) {
        s.renderer.render(s.scene, s.camera);
      }
    };
    const ro = new ResizeObserver(() => {
      fit();
      window.dispatchEvent(new Event('lumina-studio-redraw'));
    });
    ro.observe(c);
    fit();
    return () => {
      ro.disconnect();
      s.renderer.dispose();
      S.current = null;
    };
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(draw);
    const h = () => requestAnimationFrame(draw);
    window.addEventListener('lumina-studio-redraw', h);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('lumina-studio-redraw', h);
    };
  }, [draw, ready]);

  const d = describe(L, az, el, size);
  const isPreset = (p: Preset) => p.az === az && p.el === el && p.size === size;

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-950 p-4 sm:p-5">
      <h5 className="font-display font-bold text-lg text-stone-100">{T.title}</h5>
      <p className="text-sm text-stone-400 mt-1">{T.sub}</p>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={T.presets}>
        {PRESETS.map((p) => (
          <button
            key={p.k}
            onClick={() => {
              setAz(p.az);
              setEl(p.el);
              setSize(p.size);
            }}
            className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${isPreset(p) ? 'bg-amber-600 border-amber-600 text-white' : 'border-stone-700 text-stone-300 hover:border-amber-500'}`}
          >
            {T.p[p.k]}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start">
        <div className="relative rounded-xl overflow-hidden bg-black aspect-[4/5]">
          {noGL ? (
            <PlasterHead az={az} el={el} size={size} label={d.name} />
          ) : (
            <canvas ref={canvas} className="absolute inset-0 w-full h-full" role="img" aria-label={d.name} />
          )}
          {!ready && !noGL && <div className="absolute inset-0 flex items-center justify-center text-sm text-white/70">{T.loading}</div>}
          <span className="absolute left-3 top-3 px-2.5 py-1 rounded-md bg-black/65 text-white text-sm font-semibold">{d.name}</span>
          <span className="absolute right-3 top-3 px-2 py-1 rounded-md bg-black/55 text-white/80 text-[11px] font-mono">{T.deg(az, el)}</span>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{T.top}</p>
              <TopMap az={az} size={size} cam={T.cam} onAz={setAz} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{T.side}</p>
              <SideMap el={el} onEl={setEl} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-stone-400">{T.size}</span>
              <span className="font-semibold text-amber-400">{T.sizes[size]}</span>
            </div>
            <input type="range" min={0} max={4} step={1} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-amber-500 mt-1" aria-label={T.size} />
            <div className="flex justify-between text-[11px] text-stone-500">
              <span>{T.hard}</span>
              <span>{T.soft}</span>
            </div>
          </div>
          <div className="rounded-xl bg-stone-900 border border-stone-800 p-3">
            <p className="text-[10px] uppercase tracking-[0.12em] text-amber-500">{T.look}</p>
            <p className="text-sm text-stone-200 leading-relaxed mt-1">{d.look}</p>
          </div>
        </div>
      </div>
      <p className="text-[10px] text-stone-500 mt-3">{T.credit}</p>
    </section>
  );
};

export default LightStudio;
