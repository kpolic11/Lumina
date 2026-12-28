import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { exampleUrl } from '../lab/school/Examples';
import { kelvin } from '../lab/school/sim/kelvin';
import { Panel } from './Calculators';

type L = 'el' | 'en';
const tr = (l: L, el: string, en: string) => (l === 'en' ? en : el);

export const PHOTOS: { src: string; w: number; h: number; credit: string }[] = [
  { src: '01_p13_277.jpg', w: 1100, h: 733, credit: 'Damian Denis · Unsplash' },
  { src: '03_p20_392.jpg', w: 1100, h: 734, credit: 'Sebastien Gabriel · Unsplash' },
  { src: '01_p27_459.jpg', w: 1100, h: 733, credit: 'Andrew Svk · Unsplash' },
  { src: '02_p10_251.jpg', w: 1100, h: 734, credit: 'Adam Vradenburg · Unsplash' },
  { src: '04_p04_112.jpg', w: 1100, h: 735, credit: 'Alessio Soggetti · Unsplash' },
  { src: '02_p07_198.jpg', w: 1100, h: 734, credit: 'Dynamic Hong Kong · Unsplash' },
  { src: '03_p23_423.jpg', w: 1100, h: 731, credit: 'Urban Vintage · Unsplash' },
  { src: '04_p18_299.jpg', w: 1100, h: 674, credit: 'Paulius Dragunas · Unsplash' },
  { src: '01_p16_333.jpg', w: 1100, h: 825, credit: 'Chitra Laras · Unsplash' },
  { src: '01_p20_386.jpg', w: 1008, h: 667, credit: 'Jean-Luc Benazet · Unsplash' },
  { src: '01_p33_542.jpg', w: 733, h: 1100, credit: 'Alexander Akimenko · Unsplash' },
  { src: '06_p12_260.jpg', w: 864, h: 1100, credit: 'see plus · Unsplash' },
];

const Chip: React.FC<{ on: boolean; onClick: () => void; children: React.ReactNode }> = ({ on, onClick, children }) => (
  <button onClick={onClick} className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${on ? 'bg-[#b45309] border-[#b45309] text-white' : 'border-stone-700 text-stone-300 hover:border-amber-500'}`}>
    {children}
  </button>
);

const Picker: React.FC<{ k: number; setK: (k: number) => void }> = ({ k, setK }) => (
  <div className="flex gap-2 overflow-x-auto pb-1">
    {PHOTOS.map((p, i) => (
      <button key={p.src} onClick={() => setK(i)} className={`shrink-0 w-16 h-12 rounded-md overflow-hidden border-2 ${i === k ? 'border-amber-500' : 'border-transparent opacity-70 hover:opacity-100'}`}>
        <img src={exampleUrl(p.src)} alt="" loading="lazy" className="w-full h-full object-cover" />
      </button>
    ))}
  </div>
);

/* ───────────── reframe: aspect ratios and guides on real photos ───────────── */
type Guide = 'thirds' | 'phi' | 'diag' | 'center' | 'none';
const RATIOS: { k: string; r: number | null }[] = [
  { k: 'orig', r: null },
  { k: '3:2', r: 1.5 },
  { k: '4:5', r: 0.8 },
  { k: '1:1', r: 1 },
  { k: '16:9', r: 16 / 9 },
  { k: '9:16', r: 9 / 16 },
  { k: '2:1', r: 2 },
];
export const ReframeTool: React.FC = () => {
  const l: L = useLanguage().lang === 'en' ? 'en' : 'el';
  const [k, setK] = useState(0);
  const [ratio, setRatio] = useState<number | null>(null);
  const [guide, setGuide] = useState<Guide>('thirds');
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState<[number, number]>([0.5, 0.5]); // centre of the crop, fractions of the photo
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; p: [number, number] } | null>(null);
  const ph = PHOTOS[k];
  const pr = ph.w / ph.h;
  const r = ratio ?? pr;
  // largest crop of ratio r that fits, scaled by 1/zoom (fractions of photo width/height)
  let cw = 1;
  let ch = pr / r;
  if (ch > 1) {
    ch = 1;
    cw = r / pr;
  }
  cw /= zoom;
  ch /= zoom;
  const cx = Math.min(1 - cw / 2, Math.max(cw / 2, pos[0]));
  const cy = Math.min(1 - ch / 2, Math.max(ch / 2, pos[1]));
  const lines: [number, number, number, number][] = [];
  if (guide === 'thirds' || guide === 'phi') {
    const v = guide === 'thirds' ? [1 / 3, 2 / 3] : [0.382, 0.618];
    v.forEach((x) => {
      lines.push([x, 0, x, 1]);
      lines.push([0, x, 1, x]);
    });
  }
  if (guide === 'diag') {
    lines.push([0, 0, 1, 1], [1, 0, 0, 1]);
    // baroque/sinister reciprocal diagonals
    lines.push([0, 1, 0.5, 0], [1, 1, 0.5, 0]);
  }
  if (guide === 'center') lines.push([0.5, 0, 0.5, 1], [0, 0.5, 1, 0.5]);
  return (
    <Panel>
      <Picker
        k={k}
        setK={(i) => {
          setK(i);
          setPos([0.5, 0.5]);
          setZoom(1);
        }}
      />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{tr(l, 'Σύρε το κάδρο', 'Drag the frame')}</p>
          <div
            ref={box}
            className="relative rounded-lg overflow-hidden touch-none select-none cursor-move"
            style={{ aspectRatio: String(pr) }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY, p: [cx, cy] };
              (e.currentTarget as Element).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              const bb = box.current?.getBoundingClientRect();
              if (!d || !bb) return;
              setPos([d.p[0] + (e.clientX - d.x) / bb.width, d.p[1] + (e.clientY - d.y) / bb.height]);
            }}
            onPointerUp={() => (drag.current = null)}
          >
            <img src={exampleUrl(ph.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
            <div className="absolute border-2 border-white" style={{ left: `${(cx - cw / 2) * 100}%`, top: `${(cy - ch / 2) * 100}%`, width: `${cw * 100}%`, height: `${ch * 100}%`, boxShadow: '0 0 0 9999px rgba(0,0,0,0.55)' }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 items-center">
            <span className="text-xs text-stone-500 mr-1">{tr(l, 'Αναλογία', 'Ratio')}</span>
            {RATIOS.map((x) => (
              <Chip key={x.k} on={ratio === x.r} onClick={() => setRatio(x.r)}>
                {x.k === 'orig' ? tr(l, 'Αρχική', 'Original') : x.k}
              </Chip>
            ))}
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-sm">
              <span className="text-stone-400">{tr(l, 'Ζουμ (κοπή)', 'Zoom (crop)')}</span>
              <span className="font-mono text-amber-400">{Math.round((1 / (zoom * zoom)) * 100)}% {tr(l, 'της εικόνας', 'of the image')}</span>
            </div>
            <input type="range" min={1} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{tr(l, 'Η φωτογραφία σου', 'Your photo')}</p>
          <div className="relative rounded-lg overflow-hidden bg-black mx-auto" style={{ aspectRatio: String(r), maxHeight: '60vh', maxWidth: `calc(60vh * ${r})` }}>
            <img src={exampleUrl(ph.src)} alt="" className="absolute max-w-none" style={{ width: `${100 / cw}%`, height: `${100 / ch}%`, left: `${(-(cx - cw / 2) / cw) * 100}%`, top: `${(-(cy - ch / 2) / ch) * 100}%` }} draggable={false} />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              {lines.map((q, i) => (
                <line key={i} x1={q[0] * 100} y1={q[1] * 100} x2={q[2] * 100} y2={q[3] * 100} stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.9))' }} />
              ))}
            </svg>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 items-center">
            <span className="text-xs text-stone-500 mr-1">{tr(l, 'Οδηγοί', 'Guides')}</span>
            {(
              [
                ['thirds', tr(l, 'Τρίτα', 'Thirds')],
                ['phi', tr(l, 'Χρυσή τομή', 'Golden ratio')],
                ['diag', tr(l, 'Διαγώνιοι', 'Diagonals')],
                ['center', tr(l, 'Κέντρο', 'Centre')],
                ['none', tr(l, 'Χωρίς', 'None')],
              ] as [Guide, string][]
            ).map(([g, n]) => (
              <Chip key={g} on={guide === g} onClick={() => setGuide(g)}>
                {n}
              </Chip>
            ))}
          </div>
          <p className="text-sm text-stone-400 mt-3 leading-relaxed">
            {tr(
              l,
              'Δοκίμασε την ίδια φωτογραφία σε 4:5 (Instagram), 16:9 (οθόνη) και 1:1. Κάθε αναλογία ζητά άλλη θέση για το θέμα. Πρόσεξε τι αφήνεις έξω: αυτό είναι η μισή σύνθεση.',
              'Try the same photo at 4:5 (Instagram), 16:9 (screen) and 1:1. Each ratio asks for a different place for the subject. Notice what you leave out: that is half of composition.',
            )}
          </p>
        </div>
      </div>
      <p className="text-[10px] text-stone-500 mt-3">{ph.credit}</p>
    </Panel>
  );
};

/* ───────────── white balance on a real photo (pixel by pixel) ───────────── */
export const WbTool: React.FC = () => {
  const l: L = useLanguage().lang === 'en' ? 'en' : 'el';
  const [k, setK] = useState(8);
  const [light, setLight] = useState(5500); // colour of the light the photo is "taken" under
  const [cam, setCam] = useState(5500);
  const [tint, setTint] = useState(0);
  const cv = useRef<HTMLCanvasElement>(null);
  const src = useRef<ImageData | null>(null);
  const ph = PHOTOS[k];
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = cv.current;
      if (!c) return;
      const w = 720;
      const h = Math.round((w * img.height) / img.width);
      c.width = w;
      c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0, w, h);
      src.current = g.getImageData(0, 0, w, h);
      draw();
    };
    img.src = exampleUrl(ph.src);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);
  const draw = () => {
    const c = cv.current;
    const s = src.current;
    if (!c || !s) return;
    const g = c.getContext('2d')!;
    // the photo is treated as neutral (5500K); multiply by light/5500, then the camera divides by cam/5500
    const a = kelvin(light);
    const b = kelvin(5500);
    const m = kelvin(cam);
    const gain = [a[0] / b[0] / (m[0] / b[0]), a[1] / b[1] / (m[1] / b[1]), a[2] / b[2] / (m[2] / b[2])];
    const lum = 0.2126 * gain[0] + 0.7152 * gain[1] + 0.0722 * gain[2];
    const G = [gain[0] / lum, (gain[1] / lum) * (1 - tint * 0.08), gain[2] / lum];
    const toLin = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = i / 255;
      toLin[i] = x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    }
    const out = g.createImageData(s.width, s.height);
    const enc = (v: number) => {
      const x = Math.min(1, Math.max(0, v));
      return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
    };
    // lookup tables per channel for speed
    const lut = [0, 1, 2].map((ch) => {
      const t = new Uint8ClampedArray(256);
      for (let i = 0; i < 256; i++) t[i] = enc(toLin[i] * G[ch]);
      return t;
    });
    const d = s.data;
    const o = out.data;
    for (let i = 0; i < d.length; i += 4) {
      o[i] = lut[0][d[i]];
      o[i + 1] = lut[1][d[i + 1]];
      o[i + 2] = lut[2][d[i + 2]];
      o[i + 3] = 255;
    }
    g.putImageData(out, 0, 0);
  };
  useEffect(draw, [light, cam, tint]);
  const LIGHTS = [
    { K: 2700, el: 'Λάμπα πυράκτωσης', en: 'Tungsten bulb' },
    { K: 3200, el: 'Λάμπα στούντιο', en: 'Studio tungsten' },
    { K: 4000, el: 'Φθορισμού / LED', en: 'Fluorescent / LED' },
    { K: 5500, el: 'Ήλιος / φλας', en: 'Sun / flash' },
    { K: 6500, el: 'Συννεφιά', en: 'Overcast' },
    { K: 8000, el: 'Σκιά', en: 'Shade' },
  ];
  const diff = Math.round(1e6 / cam - 1e6 / light);
  return (
    <Panel>
      <Picker k={k} setK={setK} />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <div>
          <canvas ref={cv} className="w-full rounded-lg bg-black" />
          <p className="text-[10px] text-stone-500 mt-1">{ph.credit}</p>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-stone-400 mb-1">{tr(l, '1 · Κάτω από ποιο φως τραβάς;', '1 · What light are you shooting under?')}</p>
            <div className="flex flex-wrap gap-1.5">
              {LIGHTS.map((x) => (
                <Chip key={x.K} on={light === x.K} onClick={() => setLight(x.K)}>
                  {tr(l, x.el, x.en)} · {x.K}K
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-400">{tr(l, '2 · White balance της μηχανής', '2 · Camera white balance')}</span>
              <span className="font-mono font-bold text-amber-400">{cam}K</span>
            </div>
            <input type="range" min={2500} max={10000} step={100} value={cam} onChange={(e) => setCam(Number(e.target.value))} className="w-full accent-amber-500" />
            <div className="h-2 rounded-full mt-1" style={{ background: 'linear-gradient(90deg,#3b82f6,#e5e7eb 40%,#f59e0b)' }} />
            <div className="flex justify-between text-[10px] text-stone-500 mt-0.5">
              <span>{tr(l, 'πιο μπλε', 'bluer')}</span>
              <span>{tr(l, 'πιο ζεστό', 'warmer')}</span>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-400">{tr(l, 'Απόχρωση (πράσινο ↔ ματζέντα)', 'Tint (green ↔ magenta)')}</span>
              <span className="font-mono text-amber-400">{tint > 0 ? '+' : ''}{tint}</span>
            </div>
            <input type="range" min={-5} max={5} step={1} value={tint} onChange={(e) => setTint(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
          <p className={`text-sm font-semibold ${Math.abs(diff) < 12 && tint === 0 ? 'text-emerald-500' : 'text-stone-300'}`}>
            {Math.abs(diff) < 12 && tint === 0
              ? tr(l, '✓ Ουδέτερα χρώματα: τα λευκά είναι λευκά.', '✓ Neutral colours: whites are white.')
              : diff > 0
                ? tr(l, 'Η εικόνα βγαίνει πιο ζεστή (πορτοκαλί) από το φως.', 'The image comes out warmer (orange) than the light.')
                : tr(l, 'Η εικόνα βγαίνει πιο ψυχρή (μπλε) από το φως.', 'The image comes out cooler (blue) than the light.')}
          </p>
          <p className="text-sm text-stone-400 leading-relaxed">
            {tr(
              l,
              'Το white balance λέει στη μηχανή τι χρώμα έχει το φως, για να το «αφαιρέσει». Βάλε το ίδιο νούμερο με το φως και τα χρώματα γίνονται ουδέτερα. Βάλε μεγαλύτερο και ζεσταίνεις επίτηδες την εικόνα, π.χ. σε ηλιοβασίλεμα.',
              'White balance tells the camera what colour the light is, so it can remove it. Set the same number as the light and colours turn neutral. Set a higher one and you warm the image on purpose, e.g. at sunset.',
            )}
          </p>
        </div>
      </div>
    </Panel>
  );
};
