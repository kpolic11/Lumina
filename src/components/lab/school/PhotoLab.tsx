import React, { useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';
import { exampleUrl } from './Examples';

/**
 * Composition, on real photographs: drag a crop, straighten a horizon, reveal the lines,
 * fold a reflection, find the spiral, compare two versions. Coordinates are fractions of the photo.
 */

type L2 = { el: string; en: string };
type Pt = [number, number];
export type Shape =
  | { t: 'line'; a: Pt; b: Pt; label?: L2 }
  | { t: 'path'; pts: Pt[]; label?: L2 }
  | { t: 'dot'; at: Pt; n?: string; label?: L2 }
  | { t: 'rect'; a: Pt; b: Pt; label?: L2 }
  | { t: 'band'; y0: number; y1: number; n: string; label?: L2 };

type Base = { src: string; w: number; h: number; credit: string; title: L2; intro: L2; ok?: L2 };
export type Lab =
  | (Base & { kind: 'crop'; size: number; minSize?: number; subject: Pt; rule: 'thirds' | 'fill' | 'horizon'; horizon?: number })
  | (Base & { kind: 'level'; horizon: number; tilt: number })
  | (Base & { kind: 'reveal'; shapes: Shape[]; squint?: boolean })
  | (Base & { kind: 'mirror'; axis: number })
  | (Base & { kind: 'spiral'; eye: Pt })
  | (Base & { kind: 'meter'; photos: { src: string; w: number; h: number; credit: string; label: L2 }[] })
  | (Base & { kind: 'compare'; b: { src: string; w: number; h: number; credit: string }; la: L2; lb: L2; side?: boolean });

const TX = {
  el: {
    grid: 'Πλέγμα',
    grids: { none: 'Χωρίς', thirds: 'Τρίτα', phi: 'Χρυσή τομή', center: 'Κέντρο' },
    show: 'Δείξε μου',
    hide: 'Κρύψε',
    zoom: 'Μέγεθος κάδρου',
    level: 'Ίσιωσε τον ορίζοντα',
    tilt: (d: number) => `κλίση ${d > 0 ? '+' : ''}${d.toFixed(1)}°`,
    mirror: 'Δίπλωσε στον καθρέφτη',
    spiral: 'Γύρνα τη σπείρα (και σύρε την)',
    squint: 'Μισόκλεισε τα μάτια',
    drag: 'Σύρε το κάδρο πάνω στη φωτογραφία',
    done: 'Μπράβο!',
    keep: 'Συνέχισε…',
    a: 'Α',
    b: 'Β',
  },
  en: {
    grid: 'Grid',
    grids: { none: 'None', thirds: 'Thirds', phi: 'Golden ratio', center: 'Centre' },
    show: 'Show me',
    hide: 'Hide',
    zoom: 'Frame size',
    level: 'Straighten the horizon',
    tilt: (d: number) => `tilt ${d > 0 ? '+' : ''}${d.toFixed(1)}°`,
    mirror: 'Fold into the mirror',
    spiral: 'Turn the spiral (and drag it)',
    squint: 'Squint',
    drag: 'Drag the frame over the photo',
    done: 'Well done!',
    keep: 'Keep going…',
    a: 'A',
    b: 'B',
  },
};

type Grid = 'none' | 'thirds' | 'phi' | 'center';
const GridLines: React.FC<{ g: Grid; stroke?: string }> = ({ g, stroke = 'rgba(255,255,255,0.85)' }) => {
  if (g === 'none') return null;
  const v = g === 'thirds' ? [1 / 3, 2 / 3] : g === 'phi' ? [0.382, 0.618] : [0.5];
  return (
    <g stroke={stroke} strokeWidth="0.35" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.8))' }}>
      {v.map((x) => (
        <React.Fragment key={x}>
          <line x1={x * 100} y1="0" x2={x * 100} y2="100" vectorEffect="non-scaling-stroke" strokeWidth="1.2" />
          <line x1="0" y1={x * 100} x2="100" y2={x * 100} vectorEffect="non-scaling-stroke" strokeWidth="1.2" />
        </React.Fragment>
      ))}
    </g>
  );
};

const Chip: React.FC<{ on: boolean; onClick: () => void; children: React.ReactNode }> = ({ on, onClick, children }) => (
  <button onClick={onClick} className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${on ? 'bg-[#b45309] border-[#b45309] text-white' : 'border-stone-700 text-stone-300 hover:border-amber-500'}`}>
    {children}
  </button>
);

/* ───────────── crop ───────────── */
const CropLab: React.FC<{ lab: Extract<Lab, { kind: 'crop' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const S = TX[L];
  const [size, setSize] = useState(lab.size);
  const [pos, setPos] = useState<Pt>([0.5 - lab.size / 2, 0.5 - lab.size / 2]);
  const [grid, setGrid] = useState<Grid>('thirds');
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; p: Pt } | null>(null);
  const clamp = (p: Pt, s: number): Pt => [Math.max(0, Math.min(1 - s, p[0])), Math.max(0, Math.min(1 - s, p[1]))];
  const P = clamp(pos, size);
  // the subject's position inside the crop (0…1)
  const sx = (lab.subject[0] - P[0]) / size;
  const sy = (lab.subject[1] - P[1]) / size;
  const hy = lab.horizon != null ? (lab.horizon - P[1]) / size : null;
  const near = (v: number, ts: number[], tol = 0.05) => ts.some((t) => Math.abs(v - t) < tol);
  const ok =
    lab.rule === 'thirds'
      ? near(sx, [1 / 3, 2 / 3]) && (hy == null || near(hy, [1 / 3, 2 / 3], 0.06))
      : lab.rule === 'horizon'
        ? hy != null && near(hy, [1 / 3, 2 / 3], 0.04)
        : size <= 0.5 && sx > 0.15 && sx < 0.85 && sy > 0.1 && sy < 0.9;
  const ratio = lab.w / lab.h;
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{S.drag}</p>
          <div
            ref={box}
            className="relative rounded-lg overflow-hidden touch-none select-none"
            style={{ aspectRatio: String(ratio) }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY, p: P };
              (e.currentTarget as Element).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              const bb = box.current?.getBoundingClientRect();
              if (!d || !bb) return;
              setPos(clamp([d.p[0] + (e.clientX - d.x) / bb.width, d.p[1] + ((e.clientY - d.y) / bb.height) * 1], size));
            }}
            onPointerUp={() => (drag.current = null)}
          >
            <img src={exampleUrl(lab.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
            <div
              className="absolute border-2 border-white cursor-move"
              style={{ left: `${P[0] * 100}%`, top: `${P[1] * 100}%`, width: `${size * 100}%`, height: `${size * 100}%`, boxShadow: '0 0 0 9999px rgba(0,0,0,0.55)' }}
            />
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-sm">
              <span className="text-stone-400">{S.zoom}</span>
              <span className="font-mono text-amber-400">{Math.round(size * 100)}%</span>
            </div>
            <input type="range" min={Math.round((lab.minSize ?? 0.35) * 100)} max={100} value={Math.round(size * 100)} onChange={(e) => setSize(Number(e.target.value) / 100)} className="w-full accent-amber-500" aria-label={S.zoom} />
          </div>
        </div>
        <div>
          <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(ratio) }}>
            <img
              src={exampleUrl(lab.src)}
              alt=""
              className="absolute max-w-none"
              style={{ width: `${100 / size}%`, height: `${100 / size}%`, left: `${(-P[0] / size) * 100}%`, top: `${(-P[1] / size) * 100}%` }}
              draggable={false}
            />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <GridLines g={grid} />
            </svg>
            {ok && <span className="absolute left-2 top-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-sm font-semibold">✓ {S.done}</span>}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-stone-500 mr-1">{S.grid}</span>
            {(Object.keys(S.grids) as Grid[]).map((g) => (
              <Chip key={g} on={grid === g} onClick={() => setGrid(g)}>
                {S.grids[g]}
              </Chip>
            ))}
          </div>
          <p className={`mt-3 text-sm ${ok ? 'text-emerald-500 font-semibold' : 'text-stone-400'}`}>{ok ? lab.ok?.[L] ?? S.done : S.keep}</p>
        </div>
      </div>
    </div>
  );
};

/* ───────────── level (straighten, then place the horizon) ───────────── */
const LevelLab: React.FC<{ lab: Extract<Lab, { kind: 'level' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const S = TX[L];
  const [rot, setRot] = useState(0);
  const [y, setY] = useState(0.5);
  const tilt = lab.tilt + rot;
  const straight = Math.abs(tilt) < 0.4;
  // the horizon's position in the frame (zoomed 1.25x so that rotation leaves no corners)
  const Z = 1.25;
  const hy = 0.5 + (lab.horizon - y) * Z;
  const placed = straight && (Math.abs(hy - 1 / 3) < 0.04 || Math.abs(hy - 2 / 3) < 0.04);
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
      <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(lab.w / lab.h) }}>
        <img
          src={exampleUrl(lab.src)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: `scale(${Z}) translateY(${(0.5 - y) * 100}%) rotate(${tilt}deg)`, transformOrigin: `50% ${y * 100}%` }}
          draggable={false}
        />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <GridLines g="thirds" />
          <line x1="0" y1="50" x2="100" y2="50" stroke={straight ? '#10b981' : '#f59e0b'} strokeDasharray="2 1.5" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
        </svg>
        <span className={`absolute left-2 top-2 px-2 py-0.5 rounded-md text-white text-xs font-mono ${straight ? 'bg-emerald-600' : 'bg-black/65'}`}>{S.tilt(tilt)}</span>
        {placed && <span className="absolute right-2 top-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-sm font-semibold">✓ {S.done}</span>}
      </div>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm">
            <span className="text-stone-400">1 · {S.level}</span>
            <span className="font-mono text-amber-400">{rot > 0 ? '+' : ''}{rot.toFixed(1)}°</span>
          </div>
          <input type="range" min={-8} max={8} step={0.1} value={rot} onChange={(e) => setRot(Number(e.target.value))} className="w-full accent-amber-500" />
        </div>
        <div className={straight ? '' : 'opacity-50 pointer-events-none'}>
          <div className="flex justify-between text-sm">
            <span className="text-stone-400">2 · {L === 'en' ? 'Move the horizon to a third' : 'Βάλε τον ορίζοντα σε ένα τρίτο'}</span>
          </div>
          <input type="range" min={0.3} max={0.7} step={0.005} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full accent-amber-500" />
        </div>
        <p className={`text-sm ${placed ? 'text-emerald-500 font-semibold' : 'text-stone-400'}`}>{placed ? lab.ok?.[L] ?? S.done : S.keep}</p>
      </div>
    </div>
  );
};

/* ───────────── reveal: draw the structure on top ───────────── */
const RevealLab: React.FC<{ lab: Extract<Lab, { kind: 'reveal' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const S = TX[L];
  const [on, setOn] = useState(false);
  const [sq, setSq] = useState(false);
  const [grid, setGrid] = useState<Grid>('none');
  const ar = lab.w / lab.h;
  // SVG in a 100 × (100/ar) space so circles stay round
  const H = 100 / ar;
  const X = (p: Pt) => [p[0] * 100, p[1] * H] as const;
  const labels: { at: readonly [number, number]; text: string }[] = [];
  const col = '#fbbf24';
  return (
    <div>
      <div className="relative rounded-lg overflow-hidden bg-black mx-auto" style={{ aspectRatio: String(ar), maxHeight: '70vh', maxWidth: `calc(70vh * ${ar})` }}>
        <img src={exampleUrl(lab.src)} alt="" className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-300" style={{ filter: sq ? 'blur(7px) saturate(0.4)' : 'none' }} draggable={false} />
        <svg viewBox={`0 0 100 ${H}`} className="absolute inset-0 w-full h-full">
          <g transform={`scale(1 ${H / 100})`}>
            <GridLines g={grid} />
          </g>
          {on &&
            lab.shapes.map((s, i) => {
              const st = { stroke: col, strokeWidth: 0.7, fill: 'none', strokeLinecap: 'round' as const, style: { filter: 'drop-shadow(0 0 1.2px rgba(0,0,0,0.9))' }, className: 'lab-draw' };
              if (s.t === 'line') {
                const [a, b] = [X(s.a), X(s.b)];
                if (s.label) labels.push({ at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], text: s.label[L] });
                return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...st} pathLength={1} />;
              }
              if (s.t === 'path') {
                const p = s.pts.map(X);
                if (s.label) labels.push({ at: p[Math.floor(p.length / 2)], text: s.label[L] });
                return <polyline key={i} points={p.map((q) => q.join(',')).join(' ')} {...st} strokeLinejoin="round" pathLength={1} />;
              }
              if (s.t === 'rect') {
                const [a, b] = [X(s.a), X(s.b)];
                if (s.label) labels.push({ at: [(a[0] + b[0]) / 2, a[1] < 6 ? a[1] + 4.5 : a[1] - 1.5], text: s.label[L] });
                return <rect key={i} x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx="1" {...st} pathLength={1} />;
              }
              if (s.t === 'band') {
                return (
                  <g key={i}>
                    <rect x="0" y={s.y0 * H} width="100" height={(s.y1 - s.y0) * H} fill={col} opacity={0.12 + 0.06 * (i % 2)} />
                    <line x1="0" y1={s.y0 * H} x2="100" y2={s.y0 * H} stroke={col} strokeWidth="0.3" strokeDasharray="1 1" />
                    <circle cx="5" cy={((s.y0 + s.y1) / 2) * H} r="2.6" fill="#000" stroke={col} strokeWidth="0.5" />
                    <text x="5" y={((s.y0 + s.y1) / 2) * H + 1.2} textAnchor="middle" fontSize="3.4" fontWeight="700" fill={col}>
                      {s.n}
                    </text>
                    {s.label && (
                      <text x="9.5" y={((s.y0 + s.y1) / 2) * H + 1.2} fontSize="2.8" fill="#fff" style={{ paintOrder: 'stroke', stroke: '#000', strokeWidth: 0.8 }}>
                        {s.label[L]}
                      </text>
                    )}
                  </g>
                );
              }
              const c = X(s.at);
              if (s.label) labels.push({ at: [c[0], c[1] - 5], text: s.label[L] });
              return (
                <g key={i}>
                  <circle cx={c[0]} cy={c[1]} r="3" fill="none" stroke={col} strokeWidth="0.7" style={st.style} />
                  {s.n && (
                    <text x={c[0]} y={c[1] - 4.2} textAnchor="middle" fontSize="3.6" fontWeight="700" fill={col} style={{ paintOrder: 'stroke', stroke: '#000', strokeWidth: 0.8 }}>
                      {s.n}
                    </text>
                  )}
                </g>
              );
            })}
          {on &&
            labels.map((l, i) => (
              <text key={i} x={l.at[0]} y={l.at[1]} textAnchor="middle" fontSize="2.9" fill="#fff" style={{ paintOrder: 'stroke', stroke: '#000', strokeWidth: 0.9 }}>
                {l.text}
              </text>
            ))}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setOn((v) => !v)} className={`px-4 py-2 rounded-full text-sm font-semibold ${on ? 'bg-stone-700 text-white' : 'bg-[#b45309] text-white'}`}>
          {on ? S.hide : `👁 ${S.show}`}
        </button>
        {lab.squint && (
          <Chip on={sq} onClick={() => setSq((v) => !v)}>
            😑 {S.squint}
          </Chip>
        )}
        <span className="text-xs text-stone-500 ml-2">{S.grid}</span>
        {(Object.keys(S.grids) as Grid[]).map((g) => (
          <Chip key={g} on={grid === g} onClick={() => setGrid(g)}>
            {S.grids[g]}
          </Chip>
        ))}
      </div>
      {on && lab.ok && <p className="mt-2 text-sm text-stone-300">{lab.ok[L]}</p>}
    </div>
  );
};

/* ───────────── mirror ───────────── */
const MirrorLab: React.FC<{ lab: Extract<Lab, { kind: 'mirror' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const S = TX[L];
  const [fold, setFold] = useState(0);
  return (
    <div>
      <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(lab.w / lab.h) }}>
        <img src={exampleUrl(lab.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        {/* the top half, flipped over the axis, fades in over the reflection */}
        <div className="absolute inset-x-0 overflow-hidden" style={{ top: `${lab.axis * 100}%`, bottom: 0, opacity: fold }}>
          <img
            src={exampleUrl(lab.src)}
            alt=""
            className="absolute left-0 w-full max-w-none"
            style={{ height: `${100 / (1 - lab.axis)}%`, top: `${(-lab.axis / (1 - lab.axis)) * 100}%`, transform: `scaleY(-1)`, transformOrigin: `50% ${lab.axis * 100}%` }}
            draggable={false}
          />
        </div>
        <div className="absolute inset-x-0 border-t-2 border-dashed border-amber-400" style={{ top: `${lab.axis * 100}%` }} />
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-sm">
          <span className="text-stone-400">{S.mirror}</span>
          <span className="font-mono text-amber-400">{Math.round(fold * 100)}%</span>
        </div>
        <input type="range" min={0} max={1} step={0.01} value={fold} onChange={(e) => setFold(Number(e.target.value))} className="w-full accent-amber-500" />
      </div>
      {fold > 0.6 && lab.ok && <p className="mt-1 text-sm text-stone-300">{lab.ok[L]}</p>}
    </div>
  );
};

/* ───────────── golden spiral ───────────── */
function spiralPath(w: number, h: number): { d: string; eye: Pt } {
  // quarter-circle arcs in nested golden rectangles, starting from the full frame
  let x = 0;
  let y = 0;
  let W = w;
  let H = h;
  let d = '';
  for (let k = 0; k < 10; k++) {
    const dir = k % 4;
    if (dir === 0) {
      const s = H;
      d += `${k ? 'L' : 'M'}${x} ${y + H} A${s} ${s} 0 0 1 ${x + s} ${y}`;
      x += s;
      W -= s;
    } else if (dir === 1) {
      const s = W;
      d += ` A${s} ${s} 0 0 1 ${x + W} ${y + s}`;
      y += s;
      H -= s;
    } else if (dir === 2) {
      const s = H;
      d += ` A${s} ${s} 0 0 1 ${x + W - s} ${y + H}`;
      W -= s;
    } else {
      const s = W;
      d += ` A${s} ${s} 0 0 1 ${x} ${y + H - s}`;
      H -= s;
    }
  }
  return { d, eye: [(x + W / 2) / w, (y + H / 2) / h] };
}

const SpiralLab: React.FC<{ lab: Extract<Lab, { kind: 'spiral' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const S = TX[L];
  const [o, setO] = useState(0);
  const [off, setOff] = useState<Pt>([0, 0]);
  const drag = useRef<{ x: number; y: number; o: Pt } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const ar = lab.w / lab.h;
  const W = 100;
  const H = 100 / ar;
  const GH = W / 1.618; // build in a golden rectangle, then stretch to the photo
  const sp = useMemo(() => spiralPath(W, GH), [GH]);
  // four orientations: flips
  const fx = o === 1 || o === 2;
  const fy = o === 2 || o === 3;
  const eye: Pt = [(fx ? 1 - sp.eye[0] : sp.eye[0]) + off[0], (fy ? 1 - sp.eye[1] : sp.eye[1]) + off[1]];
  const ok = Math.hypot(eye[0] - lab.eye[0], (eye[1] - lab.eye[1]) / ar) < 0.045;
  return (
    <div>
      <div
        ref={box}
        className="relative rounded-lg overflow-hidden bg-black mx-auto touch-none select-none cursor-move"
        style={{ aspectRatio: String(ar), maxHeight: '70vh', maxWidth: `calc(70vh * ${ar})` }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, o: off };
          (e.currentTarget as Element).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const bb = box.current?.getBoundingClientRect();
          if (!d || !bb) return;
          const c = (v: number) => Math.max(-0.3, Math.min(0.3, v));
          setOff([c(d.o[0] + (e.clientX - d.x) / bb.width), c(d.o[1] + (e.clientY - d.y) / bb.height)]);
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <img src={exampleUrl(lab.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full">
          <g transform={`translate(${off[0] * W} ${off[1] * H})`}>
          <g transform={`translate(${fx ? W : 0} ${fy ? H : 0}) scale(${fx ? -1 : 1} ${fy ? -1 : 1}) scale(1 ${H / GH})`}>
            <path d={sp.d} fill="none" stroke={ok ? '#34d399' : '#fbbf24'} strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 1px #000)' }} />
          </g>
          </g>
          <circle cx={eye[0] * W} cy={eye[1] * H} r="2" fill="none" stroke={ok ? '#34d399' : '#fbbf24'} strokeWidth="0.6" />
        </svg>
        {ok && <span className="absolute left-2 top-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-sm font-semibold">✓ {S.done}</span>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-stone-400 mr-1">{S.spiral}</span>
        {[0, 1, 2, 3].map((k) => (
          <Chip key={k} on={o === k} onClick={() => setO(k)}>
            {['↻', '↺', '⟲', '⟳'][k]} {k + 1}
          </Chip>
        ))}
      </div>
      <p className={`mt-2 text-sm ${ok ? 'text-emerald-500 font-semibold' : 'text-stone-400'}`}>{ok ? lab.ok?.[L] ?? S.done : S.keep}</p>
    </div>
  );
};

/* ───────────── meter: the camera makes everything mid-grey ───────────── */
function useMean(src: string): number | null {
  const [m, setM] = useState<number | null>(null);
  React.useEffect(() => {
    let live = true;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 48;
      const g = c.getContext('2d', { willReadFrequently: true });
      if (!g) return;
      g.drawImage(img, 0, 0, 64, 48);
      const d = g.getImageData(0, 0, 64, 48).data;
      const lin = (v: number) => {
        const x = v / 255;
        return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      };
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
      if (live) setM(sum / (d.length / 4));
    };
    img.src = exampleUrl(src);
    return () => {
      live = false;
    };
  }, [src]);
  return m;
}

const MeterLab: React.FC<{ lab: Extract<Lab, { kind: 'meter' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const [k, setK] = useState(0);
  const [comp, setComp] = useState(0);
  const ph = lab.photos[k];
  const mean = useMean(ph.src);
  // the meter scales the scene so its average becomes 18% grey; compensation shifts that by 2^comp
  const ideal = mean ? Math.log2(mean / 0.18) : 0;
  const lin = mean ? (0.18 / mean) * Math.pow(2, comp) : 1;
  const css = Math.pow(lin, 1 / 2.2);
  const ok = mean != null && Math.abs(comp - ideal) < 0.4;
  const en = L === 'en';
  return (
    <div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {lab.photos.map((p, i) => (
          <Chip key={p.src} on={i === k} onClick={() => { setK(i); setComp(0); }}>
            {p.label[L]}
          </Chip>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] items-start">
        <figure>
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{en ? 'What you saw' : 'Αυτό που είδες'}</p>
          <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(ph.w / ph.h) }}>
            <img src={exampleUrl(ph.src)} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </figure>
        <figure>
          <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500 mb-1">{en ? 'What the camera made of it' : 'Αυτό που έβγαλε η μηχανή'}</p>
          <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(ph.w / ph.h) }}>
            <img src={exampleUrl(ph.src)} alt="" className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-200" style={{ filter: `brightness(${css.toFixed(3)})` }} />
            {ok && <span className="absolute left-2 top-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-sm font-semibold">✓ {TX[L].done}</span>}
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-sm">
              <span className="text-stone-400">{en ? 'Exposure compensation' : 'Αντιστάθμιση έκθεσης'}</span>
              <span className="font-mono font-bold text-amber-400">{comp > 0 ? '+' : comp < 0 ? '−' : '±'}{Math.abs(comp).toFixed(1)} EV</span>
            </div>
            <input type="range" min={-3} max={3} step={0.3} value={comp} onChange={(e) => setComp(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
        </figure>
      </div>
      <p className={`mt-2 text-sm ${ok ? 'text-emerald-500 font-semibold' : 'text-stone-400'}`}>
        {ok
          ? lab.ok?.[L] ?? TX[L].done
          : en
            ? 'The meter wants everything to average out to mid-grey. Use compensation to bring back what you saw.'
            : 'Το φωτόμετρο θέλει όλα να βγαίνουν κατά μέσο όρο μεσαίο γκρι. Με την αντιστάθμιση φέρε πίσω αυτό που είδες.'}
      </p>
      <p className="text-[10px] text-stone-500 mt-2">{ph.credit}</p>
    </div>
  );
};

/* ───────────── compare (wipe) ───────────── */
const CompareLab: React.FC<{ lab: Extract<Lab, { kind: 'compare' }>; L: 'el' | 'en' }> = ({ lab, L }) => {
  const [v, setV] = useState(0.5);
  const same = !lab.side && Math.abs(lab.w / lab.h - lab.b.w / lab.b.h) < 0.05;
  if (!same)
    return (
      <div className="grid grid-cols-2 gap-3 items-end">
        {[
          { s: lab.src, l: lab.la, c: lab.credit, r: lab.w / lab.h },
          { s: lab.b.src, l: lab.lb, c: lab.b.credit, r: lab.b.w / lab.b.h },
        ].map((x) => (
          <figure key={x.s}>
            <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: String(x.r) }}>
              <img src={exampleUrl(x.s)} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <figcaption className="mt-1 text-sm font-semibold text-stone-100">{x.l[L]}</figcaption>
            <p className="text-[10px] text-stone-500">{x.c}</p>
          </figure>
        ))}
      </div>
    );
  return (
    <div>
      <div className="relative rounded-lg overflow-hidden bg-black select-none" style={{ aspectRatio: String(lab.w / lab.h) }}>
        <img src={exampleUrl(lab.b.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v * 100}% 0 0)` }}>
          <img src={exampleUrl(lab.src)} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        </div>
        <div className="absolute top-0 bottom-0 w-0.5 bg-white" style={{ left: `${v * 100}%` }} />
        <span className="absolute left-2 top-2 px-2 py-0.5 rounded bg-black/65 text-white text-xs font-semibold">{lab.la[L]}</span>
        <span className="absolute right-2 top-2 px-2 py-0.5 rounded bg-black/65 text-white text-xs font-semibold">{lab.lb[L]}</span>
      </div>
      <input type="range" min={0} max={1} step={0.005} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-amber-500 mt-2" />
      <p className="text-[10px] text-stone-500">
        {lab.credit} · {lab.b.credit}
      </p>
    </div>
  );
};

export const PhotoLab: React.FC<{ lab: Lab }> = ({ lab }) => {
  const { lang } = useLanguage();
  const L = lang === 'en' ? 'en' : 'el';
  return (
    <section className="keep-dark rounded-2xl border border-stone-800 bg-stone-950 p-4 sm:p-5 text-stone-200">
      <style>{`.lab-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:labdraw .9s ease forwards}@keyframes labdraw{to{stroke-dashoffset:0}}`}</style>
      <h5 className="font-display font-bold text-lg text-stone-100">{lab.title[L]}</h5>
      <p className="text-sm text-stone-400 mt-1 mb-4">{lab.intro[L]}</p>
      {lab.kind === 'crop' && <CropLab lab={lab} L={L} />}
      {lab.kind === 'level' && <LevelLab lab={lab} L={L} />}
      {lab.kind === 'reveal' && <RevealLab lab={lab} L={L} />}
      {lab.kind === 'mirror' && <MirrorLab lab={lab} L={L} />}
      {lab.kind === 'spiral' && <SpiralLab lab={lab} L={L} />}
      {lab.kind === 'compare' && <CompareLab lab={lab} L={L} />}
      {lab.kind === 'meter' && <MeterLab lab={lab} L={L} />}
      {lab.kind !== 'compare' && lab.kind !== 'meter' && <p className="text-[10px] text-stone-500 mt-3">{lab.credit}</p>}
    </section>
  );
};

export default PhotoLab;
