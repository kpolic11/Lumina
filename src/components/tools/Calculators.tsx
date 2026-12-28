import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

/* ───────────── shared bits ───────────── */
type L = 'el' | 'en';
const useL = (): L => (useLanguage().lang === 'en' ? 'en' : 'el');
const tr = (l: L, el: string, en: string) => (l === 'en' ? en : el);

export const Panel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`keep-dark rounded-2xl border border-stone-800 bg-stone-950 p-4 sm:p-5 text-stone-200 ${className}`}>{children}</div>
);
const Field: React.FC<{ label: string; children: React.ReactNode; hint?: string }> = ({ label, children, hint }) => (
  <label className="block">
    <span className="text-sm text-stone-400">{label}</span>
    <div className="mt-1">{children}</div>
    {hint && <span className="block text-[11px] text-stone-500 mt-0.5">{hint}</span>}
  </label>
);
const inputCls = 'w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-stone-100 tabular-nums focus:outline-none focus:border-amber-500';
const Num: React.FC<{ value: number; onChange: (v: number) => void; step?: number; min?: number; max?: number }> = ({ value, onChange, step = 1, min, max }) => (
  <input type="number" className={inputCls} value={value} step={step} min={min} max={max} onChange={(e) => onChange(Number(e.target.value))} />
);
function Select<T extends string | number>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { v: T; label: string }[] }) {
  return (
    <select className={inputCls.replace('font-mono', '')} value={String(value)} onChange={(e) => onChange((typeof value === 'number' ? Number(e.target.value) : e.target.value) as T)}>
      {options.map((o) => (
        <option key={String(o.v)} value={String(o.v)}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
const Big: React.FC<{ label: string; value: string; sub?: string; accent?: boolean }> = ({ label, value, sub, accent }) => (
  <div className={`rounded-xl border px-4 py-3 ${accent ? 'border-amber-500/60 bg-amber-500/10' : 'border-stone-800 bg-stone-900/70'}`}>
    <p className="text-[10px] uppercase tracking-[0.14em] text-stone-500">{label}</p>
    <p className="font-display font-bold text-2xl text-stone-100 mt-0.5">{value}</p>
    {sub && <p className="text-xs text-stone-400 mt-0.5">{sub}</p>}
  </div>
);
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className="text-sm text-stone-400 leading-relaxed mt-4">{children}</p>;

const SENS = {
  ff: { w: 36, h: 24, name: 'Full frame' },
  apsc: { w: 23.5, h: 15.6, name: 'APS-C (×1.5)' },
  canon: { w: 22.3, h: 14.9, name: 'APS-C Canon (×1.6)' },
  m43: { w: 17.3, h: 13, name: 'Micro 4/3 (×2)' },
  one: { w: 13.2, h: 8.8, name: '1″ (×2.7)' },
  phone: { w: 9.8, h: 7.3, name: '1/1.3″ κινητό (×3.5)' },
} as const;
type SensId = keyof typeof SENS;
const diag = (s: SensId) => Math.hypot(SENS[s].w, SENS[s].h);
const crop = (s: SensId) => diag('ff') / diag(s);
const sensOpts = (Object.keys(SENS) as SensId[]).map((k) => ({ v: k, label: SENS[k].name }));
const APS = [1, 1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22];
const fmtM = (m: number, l: L) => (m === Infinity ? '∞' : m >= 100 ? `${Math.round(m)} m` : m >= 1 ? `${m.toFixed(2).replace('.', l === 'el' ? ',' : '.')} m` : `${Math.round(m * 100)} cm`);
export const fmtTime = (t: number, l: L) => {
  if (t < 1) return `1/${Math.round(1 / t)}`;
  if (t < 60) return `${+t.toFixed(t < 10 ? 1 : 0)}″`;
  if (t < 3600) return `${Math.floor(t / 60)}′ ${Math.round(t % 60)}″`;
  return `${Math.floor(t / 3600)} ${tr(l, 'ώ', 'h')} ${Math.round((t % 3600) / 60)}′`;
};

/* ───────────── depth of field & hyperfocal ───────────── */
export const DofCalc: React.FC = () => {
  const l = useL();
  const [s, setS] = useState<SensId>('ff');
  const [f, setF] = useState(50);
  const [N, setN] = useState(2.8);
  const [d, setD] = useState(3);
  const c = diag(s) / 1500 / 1000;
  const fm = f / 1000;
  const H = (fm * fm) / (N * c) + fm;
  const near = (d * (H - fm)) / (H + d - 2 * fm);
  const far = d >= H ? Infinity : (d * (H - fm)) / (H - d);
  const total = far - near;
  // drawing on a log scale 0.3 … 100 m
  const X = (m: number) => 10 + (Math.log(Math.min(100, Math.max(0.3, m)) / 0.3) / Math.log(100 / 0.3)) * 380;
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label={tr(l, 'Αισθητήρας', 'Sensor')}>
          <Select value={s} onChange={setS} options={sensOpts} />
        </Field>
        <Field label={tr(l, 'Εστιακή (mm)', 'Focal length (mm)')}>
          <Num value={f} onChange={setF} min={4} max={800} />
        </Field>
        <Field label={tr(l, 'Διάφραγμα', 'Aperture')}>
          <Select value={N} onChange={setN} options={APS.map((a) => ({ v: a, label: `f/${a}` }))} />
        </Field>
        <Field label={tr(l, 'Απόσταση θέματος (m)', 'Subject distance (m)')}>
          <Num value={d} onChange={setD} step={0.1} min={0.1} />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-4">
        <Big label={tr(l, 'Καθαρό από', 'Sharp from')} value={fmtM(near, l)} />
        <Big label={tr(l, 'Καθαρό έως', 'Sharp to')} value={fmtM(far, l)} />
        <Big label={tr(l, 'Βάθος πεδίου', 'Depth of field')} value={total === Infinity ? '∞' : fmtM(total, l)} accent />
        <Big label={tr(l, 'Υπερεστιακή', 'Hyperfocal')} value={fmtM(H, l)} sub={tr(l, `εστίασε εκεί: καθαρό από ${fmtM(H / 2, l)} ως ∞`, `focus there: sharp from ${fmtM(H / 2, l)} to ∞`)} />
      </div>
      <svg viewBox="0 0 400 58" className="w-full max-w-3xl mt-4">
        <line x1="10" y1="24" x2="390" y2="24" stroke="#44403c" strokeWidth="2" />
        <rect x={X(near)} y="14" width={Math.max(2, X(far) - X(near))} height="20" rx="4" fill="#10b981" opacity="0.35" />
        <line x1={X(d)} y1="8" x2={X(d)} y2="40" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="10" cy="24" r="5" fill="#d6d3d1" />
        {[0.5, 1, 2, 5, 10, 20, 50, 100].map((m) => (
          <text key={m} x={X(m)} y="54" textAnchor="middle" fontSize="7" fill="#78716c">
            {m} m
          </text>
        ))}
      </svg>
      <Note>{tr(l, `Κύκλος σύγχυσης ${(c * 1000).toFixed(3)} mm (διαγώνιος/1500). Το βάθος πεδίου είναι περίπου ⅓ μπροστά και ⅔ πίσω από το σημείο εστίασης σε μεσαίες αποστάσεις, και σχεδόν μισό-μισό από πολύ κοντά.`, `Circle of confusion ${(c * 1000).toFixed(3)} mm (diagonal/1500). Depth of field lies roughly ⅓ in front and ⅔ behind the focus point at middle distances, and almost half-half up close.`)}</Note>
    </Panel>
  );
};

/* ───────────── ND filter & long exposure, with a timer ───────────── */
const BASES = [1 / 8000, 1 / 4000, 1 / 2000, 1 / 1000, 1 / 500, 1 / 250, 1 / 125, 1 / 60, 1 / 30, 1 / 15, 1 / 8, 1 / 4, 1 / 2, 1];
export const NdCalc: React.FC = () => {
  const l = useL();
  const [base, setBase] = useState(1 / 125);
  const [stops, setStops] = useState(10);
  const t = base * Math.pow(2, stops);
  const [left, setLeft] = useState<number | null>(null);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const startTimer = () => {
    window.clearInterval(timer.current);
    const end = Date.now() + t * 1000;
    setLeft(t);
    timer.current = window.setInterval(() => {
      const r = Math.max(0, (end - Date.now()) / 1000);
      setLeft(r);
      if (r <= 0) {
        window.clearInterval(timer.current);
        try {
          navigator.vibrate?.(400);
        } catch {
          /* no vibration */
        }
      }
    }, 200);
  };
  const ND = [
    { s: 1, n: 'ND2 · 0.3' },
    { s: 2, n: 'ND4 · 0.6' },
    { s: 3, n: 'ND8 · 0.9' },
    { s: 6, n: 'ND64 · 1.8' },
    { s: 10, n: 'ND1000 · 3.0' },
    { s: 15, n: 'ND32000 · 4.5' },
  ];
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={tr(l, 'Ταχύτητα χωρίς φίλτρο (μέτρησε πρώτα)', 'Shutter without filter (meter first)')}>
          <Select value={base} onChange={setBase} options={BASES.map((b) => ({ v: b, label: fmtTime(b, l) }))} />
        </Field>
        <div>
          <span className="text-sm text-stone-400">{tr(l, 'Φίλτρο ND', 'ND filter')}</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {ND.map((x) => (
              <button key={x.s} onClick={() => setStops(x.s)} className={`px-2.5 py-1.5 rounded-full text-xs border ${stops === x.s ? 'bg-[#b45309] border-[#b45309] text-white' : 'border-stone-700 text-stone-300'}`}>
                {x.s} stop · {x.n}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] items-stretch">
        <Big label={tr(l, 'Νέα ταχύτητα', 'New shutter')} value={fmtTime(t, l)} sub={t > 30 ? tr(l, 'Πάνω από 30″: βάλε τη μηχανή σε Bulb και χρονόμετρο.', 'Over 30″: set the camera to Bulb and use a timer.') : undefined} accent />
        <button onClick={startTimer} className="rounded-xl px-6 py-3 bg-amber-500 text-white font-semibold text-sm">
          {left != null && left > 0 ? fmtTime(left, l) : tr(l, '▶ Χρονόμετρο', '▶ Timer')}
        </button>
      </div>
      {left != null && (
        <div className="mt-3 h-2 rounded-full bg-stone-800 overflow-hidden">
          <div className="h-full bg-amber-500 transition-[width] duration-200" style={{ width: `${(1 - left / t) * 100}%` }} />
        </div>
      )}
      <Note>{tr(l, 'Κάθε stop του φίλτρου διπλασιάζει τον χρόνο. Κάνε εστίαση και σύνθεση πριν βιδώσεις το φίλτρο, κλείσε το σκόπευτρο για να μη μπει φως από πίσω και τράβηξε σε τρίποδο με χρονομετρητή ή τηλεχειριστήριο.', 'Each stop of filter doubles the time. Focus and compose before you screw the filter on, cover the viewfinder so no light leaks in from behind, and shoot on a tripod with a timer or remote.')}</Note>
    </Panel>
  );
};

/* ───────────── equivalent exposures & sunny 16 ───────────── */
const TS = [1 / 8000, 1 / 4000, 1 / 2000, 1 / 1000, 1 / 500, 1 / 250, 1 / 125, 1 / 60, 1 / 30, 1 / 15, 1 / 8, 1 / 4, 1 / 2, 1, 2, 4, 8, 15, 30];
const NS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22];
const ISOS = [100, 200, 400, 800, 1600, 3200, 6400];
const SCENES = [
  { ev: 16, el: 'Χιόνι ή άμμος σε ήλιο', en: 'Snow or sand in sun' },
  { ev: 15, el: 'Λαμπερός ήλιος (f/16)', en: 'Bright sun (f/16)' },
  { ev: 14, el: 'Ήλιος με λίγα σύννεφα', en: 'Hazy sun' },
  { ev: 13, el: 'Συννεφιά, φωτεινή', en: 'Bright overcast' },
  { ev: 12, el: 'Βαριά συννεφιά ή σκιά', en: 'Heavy overcast or shade' },
  { ev: 10, el: 'Ηλιοβασίλεμα', en: 'Sunset' },
  { ev: 8, el: 'Φωτεινό εσωτερικό', en: 'Bright interior' },
  { ev: 6, el: 'Σπίτι το βράδυ', en: 'Home at night' },
  { ev: 4, el: 'Φωτισμένος δρόμος νύχτα', en: 'Lit street at night' },
  { ev: -2, el: 'Φεγγαρόφωτο τοπίο', en: 'Landscape by moonlight' },
];
export const EquivCalc: React.FC = () => {
  const l = useL();
  const [ev, setEv] = useState(15);
  const [iso, setIso] = useState(100);
  const target = ev + Math.log2(iso / 100);
  const rows = NS.map((N) => {
    const t = (N * N) / Math.pow(2, target);
    const tt = TS.reduce((b, x) => (Math.abs(Math.log2(x / t)) < Math.abs(Math.log2(b / t)) ? x : b), TS[0]);
    const off = Math.log2(tt / t);
    return { N, t: tt, ok: Math.abs(off) < 0.6 };
  });
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={tr(l, 'Σκηνή', 'Scene')}>
          <Select value={ev} onChange={setEv} options={SCENES.map((s) => ({ v: s.ev, label: `${tr(l, s.el, s.en)} · EV ${s.ev}` }))} />
        </Field>
        <Field label="ISO">
          <Select value={iso} onChange={setIso} options={ISOS.map((i) => ({ v: i, label: String(i) }))} />
        </Field>
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-stone-500">{tr(l, 'Όλοι αυτοί οι συνδυασμοί δίνουν την ίδια φωτεινότητα', 'All these combinations give the same brightness')}</p>
      <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        {rows.map((r) => (
          <div key={r.N} className={`rounded-xl border px-2 py-2.5 text-center ${r.ok ? 'border-stone-700 bg-stone-900' : 'border-stone-900 opacity-40'}`}>
            <p className="font-mono font-bold text-stone-100">f/{r.N}</p>
            <p className="font-mono text-amber-400 text-sm mt-0.5">{r.ok ? fmtTime(r.t, l) : '—'}</p>
          </div>
        ))}
      </div>
      <Note>{tr(l, 'Αριστερά: ρηχό βάθος πεδίου και γρήγορη ταχύτητα που παγώνει την κίνηση. Δεξιά: όλα καθαρά, αλλά πιο αργή ταχύτητα. Διάλεξε τον συνδυασμό που ταιριάζει σε αυτό που θέλεις να πεις. Ο «κανόνας του f/16»: σε λαμπερό ήλιο, f/16 και ταχύτητα 1/ISO.', 'Left: shallow depth of field and a fast shutter that freezes motion. Right: everything sharp, but a slower shutter. Pick the combination that fits what you want to say. The "sunny 16 rule": in bright sun, f/16 at 1/ISO.')}</Note>
    </Panel>
  );
};

/* ───────────── golden hour & blue hour ───────────── */
const PLACES = [
  { n: 'Χίος', en: 'Chios', lat: 38.371, lon: 26.136 },
  { n: 'Αθήνα', en: 'Athens', lat: 37.984, lon: 23.728 },
  { n: 'Θεσσαλονίκη', en: 'Thessaloniki', lat: 40.64, lon: 22.944 },
  { n: 'Ηράκλειο', en: 'Heraklion', lat: 35.339, lon: 25.144 },
  { n: 'Πάτρα', en: 'Patras', lat: 38.246, lon: 21.735 },
  { n: 'Ιωάννινα', en: 'Ioannina', lat: 39.665, lon: 20.853 },
  { n: 'Ρόδος', en: 'Rhodes', lat: 36.434, lon: 28.217 },
  { n: 'Λάρισα', en: 'Larissa', lat: 39.639, lon: 22.419 },
  { n: 'Λευκωσία', en: 'Nicosia', lat: 35.185, lon: 33.382 },
];
/** Solar altitude and azimuth (degrees) — NOAA approximation. */
export function sunPos(date: Date, lat: number, lon: number) {
  const rad = Math.PI / 180;
  const jd = date.getTime() / 86400000 + 2440587.5;
  const n = jd - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * rad;
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const eps = (23.439 - 0.0000004 * n) * rad;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const gmst = (18.697374558 + 24.06570982441908 * n) % 24;
  const lst = (gmst * 15 + lon) * rad;
  const ha = lst - ra;
  const alt = Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(lat * rad) - Math.sin(lat * rad) * Math.cos(ha));
  return { alt: alt / rad, az: ((az / rad) + 360) % 360 };
}
export const SunCalc: React.FC = () => {
  const l = useL();
  const [p, setP] = useState(0);
  const today = new Date();
  const [day, setDay] = useState(today.toISOString().slice(0, 10));
  const pl = PLACES[p];
  const tz = 'Europe/Athens';
  const data = useMemo(() => {
    // local midnight in Greece for the chosen date (UTC+2 in winter, +3 in summer)
    const noonUTC = new Date(`${day}T12:00:00Z`);
    const off = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: tz }).format(noonUTC)) - 12;
    const start = new Date(`${day}T00:00:00Z`).getTime() - off * 3600 * 1000;
    const alts: { t: number; alt: number; az: number }[] = [];
    for (let m = 0; m <= 24 * 60; m += 2) {
      const t = start + m * 60000;
      const s = sunPos(new Date(t), pl.lat, pl.lon);
      alts.push({ t, alt: s.alt, az: s.az });
    }
    const cross = (h: number, rising: boolean) => {
      for (let i = 1; i < alts.length; i++) {
        const a = alts[i - 1].alt;
        const b = alts[i].alt;
        if (rising ? a < h && b >= h : a > h && b <= h) return alts[i].t;
      }
      return null;
    };
    const fmt = (t: number | null) => (t == null ? '—' : new Intl.DateTimeFormat(l === 'en' ? 'en-GB' : 'el-GR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(new Date(t)));
    const noon = alts.reduce((b, x) => (x.alt > b.alt ? x : b), alts[0]);
    return {
      blueAM: [fmt(cross(-6, true)), fmt(cross(-4, true))],
      goldAM: [fmt(cross(-4, true)), fmt(cross(6, true))],
      rise: fmt(cross(-0.833, true)),
      set: fmt(cross(-0.833, false)),
      goldPM: [fmt(cross(6, false)), fmt(cross(-4, false))],
      bluePM: [fmt(cross(-4, false)), fmt(cross(-6, false))],
      noon: fmt(noon.t),
      noonAlt: noon.alt,
      riseAz: alts.find((x, i) => i > 0 && alts[i - 1].alt < -0.833 && x.alt >= -0.833)?.az,
      setAz: alts.find((x, i) => i > 0 && alts[i - 1].alt > -0.833 && x.alt <= -0.833)?.az,
      curve: alts,
      start,
    };
  }, [day, pl, l]);
  const W = 400;
  const span = 24 * 3600 * 1000;
  const px = (t: number) => ((t - data.start) / span) * W;
  const py = (a: number) => 60 - a * 0.9;
  const compass = (az?: number) => (az == null ? '' : `${Math.round(az)}° ${['Β', 'ΒΑ', 'Α', 'ΝΑ', 'Ν', 'ΝΔ', 'Δ', 'ΒΔ'][Math.round(az / 45) % 8]}`);
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={tr(l, 'Τόπος', 'Place')}>
          <Select value={p} onChange={setP} options={PLACES.map((x, i) => ({ v: i, label: l === 'en' ? x.en : x.n }))} />
        </Field>
        <Field label={tr(l, 'Ημερομηνία', 'Date')}>
          <input type="date" className={inputCls.replace('font-mono', '')} value={day} onChange={(e) => setDay(e.target.value)} />
        </Field>
      </div>
      <svg viewBox={`0 0 ${W} 120`} className="w-full max-w-3xl mt-4 rounded-xl bg-[#0c1426]">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#4a7bd1" />
            <stop offset="1" stopColor="#f7c56b" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={W} height={py(0)} fill="url(#sky)" opacity="0.25" />
        <line x1="0" y1={py(0)} x2={W} y2={py(0)} stroke="#a8a29e" strokeWidth="0.8" />
        <path d={data.curve.map((x, i) => `${i ? 'L' : 'M'}${px(x.t).toFixed(1)} ${py(Math.max(-30, x.alt)).toFixed(1)}`).join(' ')} fill="none" stroke="#fbbf24" strokeWidth="2" />
        {data.curve
          .filter((x) => x.alt > -6 && x.alt < 6)
          .map((x) => (
            <rect key={x.t} x={px(x.t)} y={py(0) + 1} width={W / (24 * 30) + 0.5} height="8" fill={x.alt < -4 ? '#3b82f6' : '#f59e0b'} />
          ))}
        {[3, 6, 9, 12, 15, 18, 21].map((h) => (
          <text key={h} x={px(data.start + h * 3600 * 1000)} y="116" textAnchor="middle" fontSize="8" fill="#a8a29e">
            {String(h).padStart(2, '0')}:00
          </text>
        ))}
      </svg>
      <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3">
        <Big label={tr(l, 'Μπλε ώρα πρωί', 'Morning blue hour')} value={`${data.blueAM[0]}–${data.blueAM[1]}`} />
        <Big label={tr(l, 'Χρυσή ώρα πρωί', 'Morning golden hour')} value={`${data.goldAM[0]}–${data.goldAM[1]}`} accent />
        <Big label={tr(l, 'Ανατολή', 'Sunrise')} value={data.rise} sub={compass(data.riseAz)} />
        <Big label={tr(l, 'Δύση', 'Sunset')} value={data.set} sub={compass(data.setAz)} />
        <Big label={tr(l, 'Χρυσή ώρα απόγευμα', 'Evening golden hour')} value={`${data.goldPM[0]}–${data.goldPM[1]}`} accent />
        <Big label={tr(l, 'Μπλε ώρα βράδυ', 'Evening blue hour')} value={`${data.bluePM[0]}–${data.bluePM[1]}`} />
      </div>
      <Note>{tr(l, `Μεσημέρι στις ${data.noon}, με τον ήλιο στις ${Math.round(data.noonAlt)}° πάνω από τον ορίζοντα. Χρυσή ώρα: ήλιος από +6° ως −4°, ζεστό και μαλακό φως. Μπλε ώρα: από −4° ως −6°, ο ουρανός βαθύ μπλε. Οι ώρες είναι ώρα Ελλάδας και ισχύουν για ανοιχτό ορίζοντα· βουνά και κτίρια τις μικραίνουν.`, `Solar noon at ${data.noon}, with the sun ${Math.round(data.noonAlt)}° above the horizon. Golden hour: sun from +6° to −4°, warm and soft light. Blue hour: from −4° to −6°, a deep blue sky. Times are Greek time and assume an open horizon; mountains and buildings shorten them.`)}</Note>
    </Panel>
  );
};

/* ───────────── print size ───────────── */
const PAPERS = [
  { n: '10×15', w: 15, h: 10 },
  { n: '13×18', w: 18, h: 13 },
  { n: '20×30', w: 30, h: 20 },
  { n: 'A4', w: 29.7, h: 21 },
  { n: '30×40', w: 40, h: 30 },
  { n: 'A3', w: 42, h: 29.7 },
  { n: '40×60', w: 60, h: 40 },
  { n: '50×70', w: 70, h: 50 },
  { n: '60×90', w: 90, h: 60 },
];
export const PrintCalc: React.FC = () => {
  const l = useL();
  const [mp, setMp] = useState(24);
  const [ratio, setRatio] = useState(1.5);
  const W = Math.round(Math.sqrt(mp * 1e6 * ratio));
  const H = Math.round(W / ratio);
  const at = (dpi: number) => [(W / dpi) * 2.54, (H / dpi) * 2.54];
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Megapixel">
          <Num value={mp} onChange={setMp} min={1} max={200} />
        </Field>
        <Field label={tr(l, 'Αναλογία', 'Aspect ratio')}>
          <Select
            value={ratio}
            onChange={setRatio}
            options={[
              { v: 1.5, label: '3:2' },
              { v: 4 / 3, label: '4:3' },
              { v: 16 / 9, label: '16:9' },
              { v: 1, label: '1:1' },
            ]}
          />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-1 sm:grid-cols-3">
        {[
          { dpi: 300, t: tr(l, 'Άριστη (κοντινή ματιά, άλμπουμ)', 'Excellent (close viewing, album)') },
          { dpi: 200, t: tr(l, 'Πολύ καλή (κάδρο σε τοίχο)', 'Very good (framed on a wall)') },
          { dpi: 150, t: tr(l, 'Καλή (αφίσα, από απόσταση)', 'Good (poster, from a distance)') },
        ].map((x) => {
          const [a, b] = at(x.dpi);
          return <Big key={x.dpi} label={`${x.dpi} dpi`} value={`${Math.round(a)}×${Math.round(b)} cm`} sub={x.t} accent={x.dpi === 300} />;
        })}
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-stone-500">{tr(l, `Η φωτογραφία σου: ${W}×${H} pixel. Ποια χαρτιά βγαίνουν;`, `Your photo: ${W}×${H} pixels. Which papers work?`)}</p>
      <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        {PAPERS.map((p) => {
          const dpi = Math.min(W / (p.w / 2.54), H / (p.h / 2.54));
          const q = dpi >= 280 ? 0 : dpi >= 180 ? 1 : dpi >= 130 ? 2 : 3;
          return (
            <div key={p.n} className="rounded-xl border border-stone-800 bg-stone-900 px-2 py-2 text-center">
              <p className="font-semibold text-stone-100 text-sm">{p.n}</p>
              <p className={`text-xs font-mono mt-0.5 ${['text-emerald-500', 'text-lime-400', 'text-amber-400', 'text-rose-400'][q]}`}>{Math.round(dpi)} dpi</p>
            </div>
          );
        })}
      </div>
      <Note>{tr(l, 'Όσο πιο μακριά κοιτάμε, τόσο λιγότερα dpi χρειάζονται: μια αφίσα 60×90 από δύο μέτρα δείχνει καθαρή και με 150 dpi. Αν η αναλογία του χαρτιού διαφέρει από της φωτογραφίας, κάτι θα κοπεί: κάνε το κάδρο εσύ πριν το στείλεις.', 'The farther we look from, the fewer dpi we need: a 60×90 poster seen from two metres looks sharp even at 150 dpi. If the paper’s ratio differs from the photo’s, something will be cut: crop it yourself before sending.')}</Note>
    </Panel>
  );
};

/* ───────────── crop factor & equivalence ───────────── */
export const CropCalc: React.FC = () => {
  const l = useL();
  const [s, setS] = useState<SensId>('apsc');
  const [f, setF] = useState(35);
  const [N, setN] = useState(1.8);
  const k = crop(s);
  const fov = (2 * Math.atan(diag(s) / (2 * f)) * 180) / Math.PI;
  const fovH = (2 * Math.atan(SENS[s].w / (2 * f)) * 180) / Math.PI;
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label={tr(l, 'Αισθητήρας', 'Sensor')}>
          <Select value={s} onChange={setS} options={sensOpts} />
        </Field>
        <Field label={tr(l, 'Εστιακή του φακού (mm)', 'Lens focal length (mm)')}>
          <Num value={f} onChange={setF} min={2} max={800} />
        </Field>
        <Field label={tr(l, 'Διάφραγμα', 'Aperture')}>
          <Select value={N} onChange={setN} options={APS.map((a) => ({ v: a, label: `f/${a}` }))} />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-4">
        <Big label={tr(l, 'Συντελεστής', 'Crop factor')} value={`×${k.toFixed(2)}`} />
        <Big label={tr(l, 'Ισοδύναμο κάδρο', 'Equivalent framing')} value={`${Math.round(f * k)} mm`} sub={tr(l, 'σε full frame', 'on full frame')} accent />
        <Big label={tr(l, 'Ισοδύναμο θόλωμα', 'Equivalent blur')} value={`f/${(N * k).toFixed(1)}`} sub={tr(l, 'σε full frame', 'on full frame')} />
        <Big label={tr(l, 'Γωνία λήψης', 'Angle of view')} value={`${fov.toFixed(0)}°`} sub={tr(l, `οριζόντια ${fovH.toFixed(0)}°`, `horizontal ${fovH.toFixed(0)}°`)} />
      </div>
      <svg viewBox="0 0 400 140" className="w-full max-w-xl mt-4">
        {(['ff', 'apsc', 'm43', 'phone'] as SensId[]).map((id, i) => {
          const sc = 6.5;
          const w = SENS[id].w * sc;
          const h = SENS[id].h * sc;
          return <rect key={id} x={200 - w / 2} y={70 - h / 2} width={w} height={h} fill="none" stroke={id === s ? '#f59e0b' : ['#a8a29e', '#78716c', '#57534e', '#44403c'][i]} strokeWidth={id === s ? 2.5 : 1.2} rx="2" />;
        })}
        <text x="200" y="136" textAnchor="middle" fontSize="9" fill="#a8a29e">
          {tr(l, 'Πραγματικά μεγέθη αισθητήρων, σε κλίμακα', 'Actual sensor sizes, to scale')}
        </text>
      </svg>
      <Note>{tr(l, 'Ο φακός δεν αλλάζει: ένας 35 mm μένει 35 mm. Ο μικρότερος αισθητήρας απλώς «κόβει» το κέντρο, άρα το κάδρο μοιάζει με μεγαλύτερης εστιακής. Το ίδιο f/1.8 δίνει την ίδια φωτεινότητα, αλλά λιγότερο θόλωμα φόντου, όσο το f/' + (N * k).toFixed(1) + ' σε full frame.', 'The lens does not change: a 35 mm stays 35 mm. A smaller sensor just crops the centre, so the frame looks like a longer focal length. The same f/1.8 gives the same brightness, but less background blur, like f/' + (N * k).toFixed(1) + ' on full frame.')}</Note>
    </Panel>
  );
};

/* ───────────── stars: 500 rule and NPF ───────────── */
export const AstroCalc: React.FC = () => {
  const l = useL();
  const [s, setS] = useState<SensId>('ff');
  const [f, setF] = useState(20);
  const [N, setN] = useState(2.8);
  const [mp, setMp] = useState(24);
  const pitch = (SENS[s].w / Math.sqrt(mp * 1e6 * (SENS[s].w / SENS[s].h))) * 1000; // µm
  const r500 = 500 / (f * crop(s));
  const npf = (35 * N + 30 * pitch) / f;
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label={tr(l, 'Αισθητήρας', 'Sensor')}>
          <Select value={s} onChange={setS} options={sensOpts} />
        </Field>
        <Field label={tr(l, 'Εστιακή (mm)', 'Focal length (mm)')}>
          <Num value={f} onChange={setF} min={8} max={400} />
        </Field>
        <Field label={tr(l, 'Διάφραγμα', 'Aperture')}>
          <Select value={N} onChange={setN} options={APS.slice(0, 7).map((a) => ({ v: a, label: `f/${a}` }))} />
        </Field>
        <Field label="Megapixel">
          <Num value={mp} onChange={setMp} min={4} max={100} />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3">
        <Big label={tr(l, 'Κανόνας NPF (ακριβής)', 'NPF rule (precise)')} value={`${npf.toFixed(1)}″`} sub={tr(l, 'αστέρια σαν κουκκίδες, ακόμα και σε 100%', 'stars as dots, even at 100%')} accent />
        <Big label={tr(l, 'Κανόνας 500 (γρήγορος)', '500 rule (quick)')} value={`${r500.toFixed(1)}″`} sub={tr(l, 'εντάξει για οθόνη κινητού', 'fine for a phone screen')} />
        <Big label="Pixel" value={`${pitch.toFixed(1)} µm`} />
      </div>
      <Note>{tr(l, 'Η Γη γυρίζει, άρα τα αστέρια «τρέχουν». Πιο αργά από αυτό, γίνονται γραμμούλες. Ξεκίνα με ISO 3200, το διάφραγμα όσο πιο ανοιχτό γίνεται, χειροκίνητη εστίαση στο άπειρο (με ζουμ σε ένα φωτεινό αστέρι στη ζωντανή προβολή), και μακριά από τα φώτα της πόλης.', 'The Earth turns, so the stars move. Slower than this, they become trails. Start with ISO 3200, the widest aperture, manual focus at infinity (zoom on a bright star in live view), and away from city lights.')}</Note>
    </Panel>
  );
};

/* ───────────── flash: guide number and inverse square ───────────── */
export const FlashCalc: React.FC = () => {
  const l = useL();
  const [gn, setGn] = useState(40);
  const [iso, setIso] = useState(100);
  const [d, setD] = useState(3);
  const N = (gn * Math.sqrt(iso / 100)) / d;
  const near = NS.reduce((b, x) => (Math.abs(Math.log2(x / N)) < Math.abs(Math.log2(b / N)) ? x : b), NS[0]);
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label={tr(l, 'Οδηγός αριθμός (GN, m, ISO 100)', 'Guide number (GN, m, ISO 100)')}>
          <Num value={gn} onChange={setGn} min={5} max={80} />
        </Field>
        <Field label="ISO">
          <Select value={iso} onChange={setIso} options={ISOS.map((i) => ({ v: i, label: String(i) }))} />
        </Field>
        <Field label={tr(l, 'Απόσταση φλας–θέματος (m)', 'Flash–subject distance (m)')}>
          <Num value={d} onChange={setD} step={0.5} min={0.5} />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-2">
        <Big label={tr(l, 'Διάφραγμα σε πλήρη ισχύ', 'Aperture at full power')} value={`f/${N.toFixed(1)}`} sub={tr(l, `κοντινότερο: f/${near}`, `nearest: f/${near}`)} accent />
        <Big label={tr(l, 'Στη μισή απόσταση', 'At half the distance')} value={tr(l, '4× φως', '4× light')} sub={tr(l, '= 2 stop πιο φωτεινό', '= 2 stops brighter')} />
      </div>
      <svg viewBox="0 0 400 90" className="w-full max-w-2xl mt-4">
        {[1, 2, 3, 4, 5, 6].map((m) => {
          const x = 20 + m * 60;
          const v = 1 / (m * m);
          return (
            <g key={m}>
              <rect x={x - 18} y={70 - v * 60} width="36" height={v * 60} rx="3" fill="#f59e0b" opacity={0.3 + v * 0.7} />
              <text x={x} y="84" textAnchor="middle" fontSize="9" fill="#a8a29e">
                {m} m
              </text>
              <text x={x} y={64 - v * 60} textAnchor="middle" fontSize="8" fill="#d6d3d1">
                {m === 1 ? '100%' : `${Math.round(v * 100)}%`}
              </text>
            </g>
          );
        })}
        <circle cx="20" cy="50" r="7" fill="#fff6d8" />
      </svg>
      <Note>{tr(l, 'Διάφραγμα = GN ÷ απόσταση. Το φως πέφτει με το τετράγωνο της απόστασης: στα διπλάσια μέτρα φτάνει το ¼. Γι’ αυτό ένα φλας κοντά στο θέμα σκουραίνει πολύ το φόντο, ενώ από πιο μακριά το φωτίζει πιο ομοιόμορφα.', 'Aperture = GN ÷ distance. Light falls with the square of distance: at twice the metres only ¼ arrives. That is why a flash close to the subject darkens the background a lot, while from farther away it lights more evenly.')}</Note>
    </Panel>
  );
};

/* ───────────── time-lapse ───────────── */
export const TimelapseCalc: React.FC = () => {
  const l = useL();
  const [event, setEvent] = useState(60); // minutes
  const [clip, setClip] = useState(10); // seconds
  const [fps, setFps] = useState(25);
  const frames = clip * fps;
  const interval = (event * 60) / frames;
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label={tr(l, 'Διάρκεια γεγονότος (λεπτά)', 'Event length (minutes)')}>
          <Num value={event} onChange={setEvent} min={1} />
        </Field>
        <Field label={tr(l, 'Διάρκεια βίντεο (δευτερόλεπτα)', 'Clip length (seconds)')}>
          <Num value={clip} onChange={setClip} min={1} />
        </Field>
        <Field label="fps">
          <Select value={fps} onChange={setFps} options={[24, 25, 30, 60].map((v) => ({ v, label: String(v) }))} />
        </Field>
      </div>
      <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3">
        <Big label={tr(l, 'Μία λήψη κάθε', 'One shot every')} value={`${interval.toFixed(1)}″`} accent />
        <Big label={tr(l, 'Λήψεις', 'Shots')} value={String(frames)} />
        <Big label={tr(l, 'Επιτάχυνση', 'Speed-up')} value={`×${Math.round((event * 60) / clip)}`} />
      </div>
      <Note>{tr(l, 'Σύννεφα: 2–5″. Ηλιοβασίλεμα: 3–10″. Πόλη με κόσμο: 1–2″. Αστέρια: 20–30″. Βάλε την έκθεση σε M και το white balance σταθερό, αλλιώς το βίντεο «τρεμοπαίζει».', 'Clouds: 2–5″. Sunset: 3–10″. Busy city: 1–2″. Stars: 20–30″. Set exposure to M and a fixed white balance, otherwise the clip flickers.')}</Note>
    </Panel>
  );
};
