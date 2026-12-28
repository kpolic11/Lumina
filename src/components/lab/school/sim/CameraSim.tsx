import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../../../i18n/LanguageContext';
import { CameraSimEngine, SENSORS, SUBJECT_Z, camEV, dofLimits, type SensorId, type SimState } from './engine';

/* ───────────── values a real camera offers ───────────── */
export const APERTURES = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32];
export const SHUTTERS = [1 / 4000, 1 / 2000, 1 / 1000, 1 / 500, 1 / 250, 1 / 125, 1 / 60, 1 / 30, 1 / 15, 1 / 8, 1 / 4, 1 / 2, 1, 2, 4, 8];
export const ISOS = [100, 200, 400, 800, 1600, 3200, 6400, 12800, 25600];
export const FOCALS = [14, 24, 35, 50, 85, 135, 200];
export const FOCUS = [0.7, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 25, 50];
const LIGHTS = [
  { k: 'sun', ev: 15, K: 5300 },
  { k: 'cloud', ev: 13, K: 6500 },
  { k: 'shade', ev: 12, K: 7500 },
  { k: 'dusk', ev: 9, K: 3600 },
  { k: 'night', ev: 5, K: 3000 },
];
const WBS = [2800, 3600, 4500, 5300, 6500, 7500];

export const fmtT = (t: number) => (t >= 1 ? `${t}″` : `1/${Math.round(1 / t)}`);
const nearest = (arr: number[], v: number) => arr.reduce((b, x) => (Math.abs(Math.log(x / v)) < Math.abs(Math.log(b / v)) ? x : b), arr[0]);

export type Control = 'aperture' | 'shutter' | 'iso' | 'focus' | 'focal' | 'sensor' | 'wb' | 'light' | 'mode' | 'comp' | 'shake' | 'loupe' | 'dolly';
export type Panel = 'meter' | 'histogram' | 'dof' | 'motion' | 'noise' | 'triangle';
export type Mode = 'M' | 'A' | 'S' | 'P';

export type SimConfig = {
  controls: Control[];
  panels?: Panel[];
  init?: Partial<SimState> & { mode?: Mode; comp?: number };
  title?: { el: string; en: string };
  intro?: { el: string; en: string };
};

const T = {
  el: {
    title: 'Η μηχανή στα χέρια σου',
    intro: 'Άλλαξε τις ρυθμίσεις και δες τι κάνει η πραγματική οπτική: θόλωμα, κίνηση, θόρυβος, φως.',
    aperture: 'Διάφραγμα',
    shutter: 'Ταχύτητα',
    iso: 'ISO',
    focus: 'Εστίαση',
    focal: 'Φακός',
    sensor: 'Αισθητήρας',
    wb: 'White balance',
    light: 'Φως σκηνής',
    mode: 'Πρόγραμμα',
    comp: 'Αντιστάθμιση',
    shake: 'Στο χέρι (χωρίς τρίποδο)',
    loupe: 'Μεγέθυνση 100%',
    dolly: 'Κράτα το κεφάλι ίδιο μέγεθος (πήγαινε μπρος-πίσω)',
    lights: { sun: 'Ήλιος', cloud: 'Συννεφιά', shade: 'Σκιά', dusk: 'Σούρουπο', night: 'Νύχτα' } as Record<string, string>,
    meter: 'Φωτόμετρο',
    under: 'σκοτεινή',
    over: 'φωτεινή',
    ok: 'σωστή έκθεση',
    hist: 'Ιστόγραμμα',
    clipHi: 'καμένα λευκά',
    clipLo: 'κλειστά μαύρα',
    dof: 'Τι είναι καθαρό',
    sharp: (a: string, b: string) => `Καθαρό από ${a} έως ${b}`,
    inf: 'το άπειρο',
    head: 'κεφάλι',
    auto: 'η μηχανή',
    loading: 'Στήνεται η σκηνή…',
    motion: (t: string) => `Ο ανεμόμυλος κάνει 1,6 στροφές το δευτερόλεπτο. Στο ${t}`,
    frozen: ' παγώνει.',
    smear: ' θολώνει από την κίνηση.',
    shakeWarn: 'Προσοχή: πιο αργή από 1/(φακός) στο χέρι, η φωτογραφία κουνιέται.',
    noise: (n: number) => (n <= 400 ? 'Καθαρή εικόνα, σχεδόν χωρίς θόρυβο.' : n <= 1600 ? 'Λίγος θόρυβος στις σκιές.' : n <= 6400 ? 'Ορατός θόρυβος, κυρίως στα σκοτεινά.' : 'Πολύς θόρυβος: χάνονται λεπτομέρειες και χρώμα.'),
    triangle: (ev: number) => `Ρυθμίσεις μηχανής: EV ${ev.toFixed(1)}`,
  },
  en: {
    title: 'The camera in your hands',
    intro: 'Change the settings and see what real optics do: blur, motion, noise, light.',
    aperture: 'Aperture',
    shutter: 'Shutter',
    iso: 'ISO',
    focus: 'Focus',
    focal: 'Lens',
    sensor: 'Sensor',
    wb: 'White balance',
    light: 'Scene light',
    mode: 'Mode',
    comp: 'Compensation',
    shake: 'Hand-held (no tripod)',
    loupe: '100% zoom',
    dolly: 'Keep the head the same size (walk back and forth)',
    lights: { sun: 'Sun', cloud: 'Overcast', shade: 'Shade', dusk: 'Dusk', night: 'Night' } as Record<string, string>,
    meter: 'Meter',
    under: 'dark',
    over: 'bright',
    ok: 'correct exposure',
    hist: 'Histogram',
    clipHi: 'blown whites',
    clipLo: 'crushed blacks',
    dof: 'What is sharp',
    sharp: (a: string, b: string) => `Sharp from ${a} to ${b}`,
    inf: 'infinity',
    head: 'head',
    auto: 'the camera',
    loading: 'Setting up the scene…',
    motion: (t: string) => `The pinwheel turns 1.6 times a second. At ${t}`,
    frozen: ' it freezes.',
    smear: ' it smears with motion.',
    shakeWarn: 'Careful: slower than 1/(focal length) hand-held, the photo shakes.',
    noise: (n: number) => (n <= 400 ? 'Clean image, almost no noise.' : n <= 1600 ? 'A little noise in the shadows.' : n <= 6400 ? 'Visible noise, mostly in the dark areas.' : 'Heavy noise: detail and colour are lost.'),
    triangle: (ev: number) => `Camera settings: EV ${ev.toFixed(1)}`,
  },
};

const DEFAULT: SimState = {
  N: 5.6,
  t: 1 / 125,
  iso: 100,
  focus: 4,
  f: 50,
  sensor: 'ff',
  camK: 5300,
  lightK: 5300,
  sceneEV: 13,
  camZ: 0,
  shake: false,
  pan: false,
  loupe: false,
};

/* ───────────── little UI pieces ───────────── */

const Stepper: React.FC<{ label: string; values: number[]; value: number; onChange: (v: number) => void; fmt: (v: number) => string; locked?: boolean; lockedNote?: string; ends?: [string, string] }> = ({ label, values, value, onChange, fmt, locked, lockedNote, ends }) => {
  const i = Math.max(0, values.indexOf(nearest(values, value)));
  return (
    <div className={locked ? 'opacity-70' : ''}>
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-stone-400">{label}</span>
        <span className="font-mono font-bold text-amber-400 text-base">
          {fmt(values[i])}
          {locked && lockedNote && <span className="ml-1.5 text-[10px] font-sans font-normal text-stone-500">({lockedNote})</span>}
        </span>
      </div>
      <input type="range" min={0} max={values.length - 1} step={1} value={i} disabled={locked} onChange={(e) => onChange(values[Number(e.target.value)])} className="w-full accent-amber-500 mt-1" aria-label={label} />
      {ends && (
        <div className="flex justify-between text-[10px] text-stone-500">
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </div>
      )}
    </div>
  );
};

const Chips: React.FC<{ label: string; items: { k: string; label: string }[]; value: string; onChange: (k: string) => void }> = ({ label, items, value, onChange }) => (
  <div>
    <p className="text-sm text-stone-400 mb-1">{label}</p>
    <div className="flex flex-wrap gap-1.5">
      {items.map((it) => (
        <button key={it.k} onClick={() => onChange(it.k)} className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${value === it.k ? 'bg-[#b45309] border-[#b45309] text-white' : 'border-stone-700 text-stone-300 hover:border-amber-500'}`}>
          {it.label}
        </button>
      ))}
    </div>
  </div>
);

const Meter: React.FC<{ diff: number; label: string; words: [string, string, string] }> = ({ diff, label, words }) => {
  const d = Math.max(-3, Math.min(3, diff));
  return (
    <div>
      <div className="flex justify-between text-[10px] uppercase tracking-[0.12em] text-stone-500">
        <span>{label}</span>
        <span className={Math.abs(diff) < 0.34 ? 'text-emerald-500' : 'text-amber-500'}>
          {Math.abs(diff) < 0.34 ? words[2] : `${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(1)} stop · ${diff > 0 ? words[1] : words[0]}`}
        </span>
      </div>
      <svg viewBox="0 0 300 34" className="w-full mt-1">
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line x1={150 + v * 45} y1={6} x2={150 + v * 45} y2={v === 0 ? 20 : 15} stroke="#78716c" strokeWidth={v === 0 ? 2 : 1} />
            <text x={150 + v * 45} y={31} textAnchor="middle" fontSize="9" fill="#78716c">
              {v > 0 ? `+${v}` : v === 0 ? '0' : `−${-v}`}
            </text>
          </g>
        ))}
        <rect x={Math.min(150, 150 + d * 45)} y={1} width={Math.abs(d * 45)} height={4} fill={Math.abs(diff) < 0.34 ? '#10b981' : '#d97706'} />
        <path d={`M${150 + d * 45 - 5} 0 L${150 + d * 45 + 5} 0 L${150 + d * 45} 7 Z`} fill="currentColor" className="text-stone-100" />
      </svg>
    </div>
  );
};

type Str = (typeof T)['el'] | (typeof T)['en'];
const Histogram: React.FC<{ h: { bins: number[]; lo: number; hi: number } | null; T: Str }> = ({ h, T: S }) => {
  if (!h) return null;
  const max = Math.max(...h.bins, 0.001);
  return (
    <div>
      <div className="flex justify-between text-[10px] uppercase tracking-[0.12em] text-stone-500">
        <span>{S.hist}</span>
        <span>
          {h.lo > 0.02 && <span className="text-sky-400 mr-2">{Math.round(h.lo * 100)}% {S.clipLo}</span>}
          {h.hi > 0.01 && <span className="text-rose-400">{Math.round(h.hi * 100)}% {S.clipHi}</span>}
        </span>
      </div>
      <svg viewBox="0 0 256 60" preserveAspectRatio="none" className="w-full h-14 mt-1 rounded bg-black/60">
        <path d={`M0 60 ${h.bins.map((b, i) => `L${i * 4} ${60 - (b / max) * 56} L${i * 4 + 4} ${60 - (b / max) * 56}`).join(' ')} L256 60 Z`} fill="#e7e5e4" opacity="0.85" />
        {h.lo > 0.02 && <rect x="0" y="0" width="3" height="60" fill="#38bdf8" />}
        {h.hi > 0.01 && <rect x="253" y="0" width="3" height="60" fill="#fb7185" />}
      </svg>
    </div>
  );
};

const DofBar: React.FC<{ st: SimState; T: Str }> = ({ st, T: S }) => {
  const { near, far } = dofLimits(st);
  const lo = Math.log(0.5);
  const hi = Math.log(60);
  const x = (m: number) => (Math.max(0, Math.min(1, (Math.log(Math.max(0.5, Math.min(60, m))) - lo) / (hi - lo))) * 280) + 10;
  const fm = (m: number) => (m === Infinity ? S.inf : m >= 10 ? `${Math.round(m)} m` : `${m.toFixed(1).replace('.', ',')} m`);
  const headD = -SUBJECT_Z + st.camZ;
  return (
    <div>
      <div className="flex justify-between text-[10px] uppercase tracking-[0.12em] text-stone-500">
        <span>{S.dof}</span>
        <span className="text-stone-300 normal-case tracking-normal text-xs">{S.sharp(fm(near), fm(far))}</span>
      </div>
      <svg viewBox="0 0 300 40" className="w-full mt-1">
        <line x1="10" y1="16" x2="290" y2="16" stroke="#57534e" strokeWidth="2" />
        <rect x={x(near)} y="9" width={Math.max(2, x(far) - x(near))} height="14" rx="3" fill="#10b981" opacity="0.35" />
        <line x1={x(st.focus)} y1="5" x2={x(st.focus)} y2="27" stroke="#f59e0b" strokeWidth="2" />
        {[1, 2, 5, 10, 20, 50].map((m) => (
          <text key={m} x={x(m)} y="37" textAnchor="middle" fontSize="8" fill="#78716c">
            {m} m
          </text>
        ))}
        <circle cx={x(headD)} cy="16" r="4" fill="#e7dfd2" />
      </svg>
    </div>
  );
};

/* ───────────── the component ───────────── */

export const CameraSim: React.FC<{ config: SimConfig }> = ({ config }) => {
  const { lang } = useLanguage();
  const S = T[lang === 'en' ? 'en' : 'el'];
  const canvas = useRef<HTMLCanvasElement>(null);
  const eng = useRef<CameraSimEngine | null>(null);
  const [ready, setReady] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const [st, setSt] = useState<SimState>(() => ({ ...DEFAULT, ...config.init }));
  const [mode, setMode] = useState<Mode>(config.init?.mode ?? 'M');
  const [comp, setComp] = useState(config.init?.comp ?? 0);
  const [hist, setHist] = useState<{ bins: number[]; lo: number; hi: number } | null>(null);
  const has = (c: Control) => config.controls.includes(c);
  const panels = config.panels ?? ['meter'];
  const set = (p: Partial<SimState>) => setSt((s) => ({ ...s, ...p }));

  // automatic modes: the camera sets what you do not
  const shown = useMemo<SimState>(() => {
    const target = st.sceneEV - comp; // the EV the meter wants at this ISO-100 scale
    const isoS = Math.log2(st.iso / 100);
    const s = { ...st };
    if (mode === 'A') s.t = nearest(SHUTTERS, (s.N * s.N) / Math.pow(2, target + isoS));
    if (mode === 'S') s.N = nearest(APERTURES.slice(0, 9), Math.sqrt(s.t * Math.pow(2, target + isoS)));
    if (mode === 'P') {
      const ev = target + isoS;
      s.N = nearest(APERTURES.slice(0, 9), Math.pow(2, Math.max(1, Math.min(6, (ev - 6) / 2))));
      s.t = nearest(SHUTTERS, (s.N * s.N) / Math.pow(2, ev));
    }
    if (has('dolly')) {
      // keep the subject the same size: distance grows with focal length (50 mm at 4 m)
      s.camZ = (4 * s.f) / 50 - 4;
      s.focus = 4 + s.camZ;
    }
    return s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, mode, comp]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let e: CameraSimEngine;
    try {
      e = new CameraSimEngine(c, () => setReady(true));
    } catch {
      setNoGL(true);
      return;
    }
    eng.current = e;
    const ro = new ResizeObserver(() => {
      const w = c.clientWidth;
      if (w) e.resize(w, Math.round((w * 2) / 3));
    });
    ro.observe(c);
    return () => {
      ro.disconnect();
      e.dispose();
      eng.current = null;
    };
  }, []);

  // live view: re-render ~12 times a second while visible (motion + noise are alive)
  const stRef = useRef(shown);
  stRef.current = shown;
  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    let last = 0;
    let visible = true;
    let n = 0;
    let gap = 80;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    if (canvas.current) io.observe(canvas.current);
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < gap) return;
      last = now;
      const e = eng.current;
      if (!e || !canvas.current) return;
      const a = performance.now();
      e.render(stRef.current, { time: (now - t0) / 1000 });
      // slow device: render less often, so the page stays responsive
      const took = performance.now() - a;
      gap = Math.max(80, took * 3);
      if (panels.includes('histogram') && n++ % 3 === 0) setHist(e.histogram(canvas.current));
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const ev = camEV(shown);
  const diff = shown.sceneEV - comp - ev; // + means brighter than the meter wants
  const lightK = LIGHTS.find((l) => l.ev === st.sceneEV)?.k ?? 'sun';
  const autoN = mode === 'S' || mode === 'P';
  const autoT = mode === 'A' || mode === 'P';

  return (
    <section className="keep-dark rounded-2xl border border-stone-800 bg-stone-950 p-4 sm:p-5 text-stone-200">
      <h5 className="font-display font-bold text-lg text-stone-100">{config.title?.[lang === 'en' ? 'en' : 'el'] ?? S.title}</h5>
      <p className="text-sm text-stone-400 mt-1">{config.intro?.[lang === 'en' ? 'en' : 'el'] ?? S.intro}</p>
      <div className="mt-4 relative rounded-xl overflow-hidden bg-black aspect-[3/2]">
        {!noGL && <canvas ref={canvas} className="absolute inset-0 w-full h-full" />}
        {!ready && <div className="absolute inset-0 flex items-center justify-center text-sm text-white/70">{noGL ? (lang === 'en' ? 'This 3D view needs WebGL, which this browser has turned off.' : 'Η 3D εικόνα χρειάζεται WebGL, που είναι κλειστό σε αυτόν τον browser.') : S.loading}</div>}
        <div className="absolute left-0 right-0 bottom-0 px-3 py-1.5 bg-black/60 text-white font-mono text-xs sm:text-sm flex flex-wrap gap-x-4 gap-y-0.5">
          <span>f/{shown.N}</span>
          <span>{fmtT(shown.t)}</span>
          <span>ISO {shown.iso}</span>
          <span>{shown.f} mm</span>
          {has('sensor') && <span>{SENSORS[shown.sensor].name}</span>}
          {has('wb') && <span>WB {shown.camK}K</span>}
          {mode !== 'M' && <span className="text-amber-300">{mode}</span>}
        </div>
      </div>

      <div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {has('mode') && (
          <Chips
            label={S.mode}
            items={(['M', 'A', 'S', 'P'] as Mode[]).map((m) => ({ k: m, label: m }))}
            value={mode}
            onChange={(k) => setMode(k as Mode)}
          />
        )}
        {has('light') && <Chips label={S.light} items={LIGHTS.map((l) => ({ k: l.k, label: S.lights[l.k] }))} value={lightK} onChange={(k) => { const l = LIGHTS.find((x) => x.k === k)!; set({ sceneEV: l.ev, lightK: l.K }); }} />}
        {has('aperture') && <Stepper label={S.aperture} values={has('loupe') ? APERTURES : APERTURES.slice(0, 9)} value={shown.N} onChange={(N) => set({ N })} fmt={(v) => `f/${v}`} locked={autoN} lockedNote={S.auto} ends={lang === 'en' ? ['wide open', 'closed down'] : ['ανοιχτό', 'κλειστό']} />}
        {has('shutter') && <Stepper label={S.shutter} values={SHUTTERS} value={shown.t} onChange={(t) => set({ t })} fmt={fmtT} locked={autoT} lockedNote={S.auto} ends={lang === 'en' ? ['fast', 'slow'] : ['γρήγορη', 'αργή']} />}
        {has('iso') && <Stepper label={S.iso} values={ISOS} value={shown.iso} onChange={(iso) => set({ iso })} fmt={(v) => String(v)} />}
        {has('comp') && <Stepper label={S.comp} values={[-3, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 3].map((v) => v + 10)} value={comp + 10} onChange={(v) => setComp(v - 10)} fmt={(v) => (v - 10 > 0 ? `+${v - 10}` : `${v - 10}`)} />}
        {has('focus') && <Stepper label={S.focus} values={FOCUS} value={shown.focus} onChange={(focus) => set({ focus })} fmt={(v) => `${String(v).replace('.', ',')} m`} locked={has('dolly')} ends={lang === 'en' ? ['near', 'far'] : ['κοντά', 'μακριά']} />}
        {has('focal') && <Stepper label={S.focal} values={FOCALS} value={shown.f} onChange={(f) => set({ f })} fmt={(v) => `${v} mm`} ends={lang === 'en' ? ['wide', 'tele'] : ['ευρυγώνιος', 'τηλεφακός']} />}
        {has('sensor') && <Chips label={S.sensor} items={(Object.keys(SENSORS) as SensorId[]).map((k) => ({ k, label: SENSORS[k].name }))} value={shown.sensor} onChange={(k) => set({ sensor: k as SensorId })} />}
        {has('wb') && <Chips label={S.wb} items={WBS.map((k) => ({ k: String(k), label: `${k}K` }))} value={String(st.camK)} onChange={(k) => set({ camK: Number(k) })} />}
        {has('wb') && (
          <Chips
            label={lang === 'en' ? 'Colour of the light' : 'Χρώμα του φωτός'}
            items={[
              { k: '2800', label: lang === 'en' ? 'Bulb 2800K' : 'Λάμπα 2800K' },
              { k: '3600', label: lang === 'en' ? 'Sunset 3600K' : 'Δύση 3600K' },
              { k: '5300', label: lang === 'en' ? 'Sun 5300K' : 'Ήλιος 5300K' },
              { k: '7500', label: lang === 'en' ? 'Shade 7500K' : 'Σκιά 7500K' },
            ]}
            value={String(st.lightK)}
            onChange={(k) => set({ lightK: Number(k) })}
          />
        )}
        {(has('shake') || has('loupe')) && (
          <div className="flex flex-col gap-2 text-sm">
            {has('shake') && (
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={st.shake} onChange={(e) => set({ shake: e.target.checked })} className="accent-amber-500" /> {S.shake}
              </label>
            )}
            {has('loupe') && (
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={st.loupe} onChange={(e) => set({ loupe: e.target.checked })} className="accent-amber-500" /> {S.loupe}
              </label>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {panels.includes('meter') && <Meter diff={diff} label={S.meter} words={[S.under, S.over, S.ok]} />}
        {panels.includes('histogram') && <Histogram h={hist} T={S} />}
        {panels.includes('dof') && <DofBar st={shown} T={S} />}
        {panels.includes('motion') && (
          <p className="text-sm text-stone-300">
            {S.motion(fmtT(shown.t))}
            {shown.t <= 1 / 500 ? S.frozen : S.smear}
          </p>
        )}
        {panels.includes('noise') && <p className="text-sm text-stone-300">{S.noise(shown.iso * (SENSORS.ff.fwc / SENSORS[shown.sensor].fwc))}</p>}
        {st.shake && shown.t > 1 / shown.f && <p className="text-sm text-amber-500">{S.shakeWarn}</p>}
      </div>
      <p className="text-[10px] text-stone-500 mt-3">{lang === 'en' ? 'Simulated in real time · 3D head scan: Lee Perry-Smith (Infinite Realities), CC BY 3.0' : 'Προσομοίωση σε πραγματικό χρόνο · 3D σάρωση κεφαλιού: Lee Perry-Smith (Infinite Realities), CC BY 3.0'}</p>
    </section>
  );
};

export default CameraSim;
