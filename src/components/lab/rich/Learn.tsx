import React, { useEffect, useState } from 'react';
import { Eye, HelpCircle, Layers, ArrowRightLeft, Footprints, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import type { Hook, Predict, MistakeFix, Fx, Mission } from './types';
import { photoUrl, Credit } from './PhotoWalk';
import { useRichStrings } from './strings';

const Kicker: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-400 flex items-center gap-1.5">
    {icon}
    {children}
  </p>
);

/* ───────── 1 · See: the moment in history ───────── */
export const HookScreen: React.FC<{ hook: Hook }> = ({ hook }) => {
  const T = useRichStrings();
  return (
    <div className={`archive ${hook.img ? 'grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-5 items-start' : 'max-w-2xl'}`}>
      {hook.img && (
        <figure className="bg-stone-900 border border-stone-800 p-2">
          <img src={hook.img} alt={hook.imgAlt ?? hook.title} className="w-full max-h-[52vh] object-contain bg-stone-950" loading="lazy" />
          {hook.credit && <figcaption className="text-[10px] text-stone-500 mt-1.5">{hook.credit}</figcaption>}
        </figure>
      )}
      <div>
        <Kicker icon={<Eye className="w-3.5 h-3.5" />}>
          {T.seeTitle} · {hook.year}
        </Kicker>
        <h5 className="mt-2 text-xl sm:text-2xl font-display font-bold text-stone-100 leading-snug">{hook.title}</h5>
        <p className="mt-3 text-base text-stone-300 leading-relaxed">{hook.text}</p>
      </div>
    </div>
  );
};

/* ───────── 2 · Guess: an ungraded prediction ───────── */
const PKEY = 'lumina.predict';
export const PredictScreen: React.FC<{ id: string; p: Predict }> = ({ id, p }) => {
  const T = useRichStrings();
  const [pick, setPick] = useState<number | null>(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem(PKEY) || '{}')[id];
      return typeof v === 'number' ? v : null;
    } catch {
      return null;
    }
  });
  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    try {
      const all = JSON.parse(window.localStorage.getItem(PKEY) || '{}');
      all[id] = i;
      window.localStorage.setItem(PKEY, JSON.stringify(all));
    } catch {
      /* ignore */
    }
  };
  return (
    <div>
      <Kicker icon={<HelpCircle className="w-3.5 h-3.5" />}>{T.guessTitle}</Kicker>
      <p className="mt-2 text-lg sm:text-xl font-semibold text-stone-100 leading-snug">{p.q}</p>
      <p className="text-xs text-stone-500 mt-1">{T.guessHint}</p>
      <div className="mt-4 grid gap-2">
        {p.options.map((o, i) => {
          const chosen = pick === i;
          const right = pick !== null && i === p.answer;
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={pick !== null}
              className={`text-left px-4 py-3 rounded-xl border text-[15px] transition-colors ${
                right ? 'border-emerald-500 bg-emerald-500/10 text-stone-100' : chosen ? 'border-rose-400 bg-rose-500/10 text-stone-100' : 'border-stone-700 hover:border-stone-400 text-stone-200'
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <div className="mt-4 border-l-2 border-amber-400 pl-4 py-1">
          <p className="text-sm font-semibold text-stone-100">{pick === p.answer ? T.rightGuess : T.wrongGuess}</p>
          <p className="text-base text-stone-300 mt-1 leading-relaxed">{p.reveal}</p>
        </div>
      )}
    </div>
  );
};

/* ───────── 4 · Understand in depth: why + advanced, folded ───────── */
const Fold: React.FC<{ title: string; open?: boolean; children: React.ReactNode }> = ({ title, open, children }) => {
  const [o, setO] = useState(!!open);
  return (
    <div className="border-t border-stone-800">
      <button onClick={() => setO((v) => !v)} className="w-full flex items-center justify-between py-3 text-left" aria-expanded={o}>
        <span className="font-semibold text-stone-100">{title}</span>
        <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform ${o ? 'rotate-180' : ''}`} />
      </button>
      {o && <div className="pb-4 space-y-3 text-base text-stone-300 leading-relaxed">{children}</div>}
    </div>
  );
};
export const DepthScreen: React.FC<{ why?: string[]; advanced?: string[] }> = ({ why, advanced }) => {
  const T = useRichStrings();
  return (
    <div>
      <Kicker icon={<Layers className="w-3.5 h-3.5" />}>{T.depthTitle}</Kicker>
      <div className="mt-3">
        {why && why.length > 0 && (
          <Fold title={T.whyTitle} open>
            {why.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Fold>
        )}
        {advanced && advanced.length > 0 && (
          <Fold title={T.advTitle}>
            {advanced.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Fold>
        )}
      </div>
    </div>
  );
};

/* ───────── Mistake / fix: the same picture, two ways ───────── */
const FxImage: React.FC<{ src: string; ratio: number; fx?: Fx; alt: string }> = ({ src, ratio, fx = 'none', alt }) => {
  const base: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  const filter: Record<Fx, string> = {
    none: 'none',
    shake: 'blur(0.6px)',
    motion: 'none',
    over: 'brightness(1.85) contrast(0.8) saturate(0.7)',
    under: 'brightness(0.32) contrast(1.1)',
    noise: 'brightness(1.08) saturate(0.8)',
    tilt: 'none',
    soft: 'blur(2.6px)',
    warm: 'sepia(0.55) saturate(1.5) hue-rotate(-12deg)',
    cool: 'saturate(0.9) hue-rotate(185deg) sepia(0.15) hue-rotate(-185deg) brightness(1.02)',
  };
  return (
    <div className="relative overflow-hidden bg-black rounded-lg" style={{ aspectRatio: String(ratio) }}>
      <img src={src} alt={alt} loading="lazy" style={{ ...base, filter: filter[fx], transform: fx === 'tilt' ? 'rotate(4deg) scale(1.12)' : undefined }} />
      {fx === 'shake' && <img src={src} alt="" aria-hidden="true" style={{ ...base, opacity: 0.5, transform: 'translate(1.6%, -0.9%)', filter: 'blur(0.8px)' }} />}
      {fx === 'motion' &&
        [1, 2, 3, 4, 5].map((k) => (
          <img key={k} src={src} alt="" aria-hidden="true" style={{ ...base, opacity: 0.32, transform: `translateY(${k * 1.1}%)`, filter: 'blur(0.6px)' }} />
        ))}
      {fx === 'noise' && (
        <svg className="absolute inset-0 w-full h-full mix-blend-overlay opacity-80" aria-hidden="true">
          <filter id="lfx-noise">
            <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0.4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#lfx-noise)" />
        </svg>
      )}
      {fx === 'cool' && <div className="absolute inset-0" style={{ background: 'rgba(60,120,255,0.28)', mixBlendMode: 'color' }} />}
    </div>
  );
};

export const PairScreen: React.FC<{ pair: MistakeFix }> = ({ pair }) => {
  const T = useRichStrings();
  const src = photoUrl(pair.photo, 900);
  const side = (lbl: string, s: MistakeFix['mistake'], tone: string) => (
    <figure>
      <FxImage src={src} ratio={pair.photo.ratio} fx={s.fx} alt={s.label} />
      <figcaption className="mt-2">
        <span className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${tone}`}>{lbl}</span>
        <span className="block text-sm font-semibold text-stone-100">{s.label}</span>
        {s.settings && <span className="block text-xs text-stone-400 tabular-nums">{s.settings}</span>}
      </figcaption>
    </figure>
  );
  return (
    <div className="keep-dark rounded-md bg-stone-950 p-4">
      <Kicker icon={<ArrowRightLeft className="w-3.5 h-3.5" />}>{T.pairTitle}</Kicker>
      <p className="mt-1 text-base font-semibold text-stone-100">{pair.title}</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {side(T.mistakeLbl, pair.mistake, 'text-rose-400')}
        {side(T.fixLbl, pair.fix, 'text-emerald-400')}
      </div>
      <Credit photo={pair.photo} simulated />
      <p className="mt-3 text-sm text-stone-300 leading-relaxed">{pair.why}</p>
    </div>
  );
};

/* ───────── 5 · Go out: mission with a self-check ───────── */
const MKEY = 'lumina.mission';
export const MissionScreen: React.FC<{ id: string; m: Mission }> = ({ id, m }) => {
  const T = useRichStrings();
  const [ticks, setTicks] = useState<Record<number, boolean>>(() => {
    try {
      return JSON.parse(window.localStorage.getItem(MKEY) || '{}')[id] ?? {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      const all = JSON.parse(window.localStorage.getItem(MKEY) || '{}');
      all[id] = ticks;
      window.localStorage.setItem(MKEY, JSON.stringify(all));
    } catch {
      /* ignore */
    }
  }, [id, ticks]);
  const all = m.checks.every((_, i) => ticks[i]);
  return (
    <div>
      <Kicker icon={<Footprints className="w-3.5 h-3.5" />}>{T.missionTitle}</Kicker>
      <p className="mt-2 text-lg sm:text-xl font-semibold text-stone-100 leading-snug">{m.title}</p>
      <div className="mt-3 grid sm:grid-cols-2 gap-3">
        <div className="border-l-2 border-stone-600 pl-4 py-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400">{T.missionPhone}</p>
          <p className="text-sm text-stone-200 mt-1 leading-relaxed">{m.phone}</p>
        </div>
        <div className="border-l-2 border-stone-600 pl-4 py-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400">{T.missionCamera}</p>
          <p className="text-sm text-stone-200 mt-1 leading-relaxed">{m.camera}</p>
        </div>
      </div>
      <p className="mt-5 text-sm font-semibold text-stone-100">{T.missionCheck}</p>
      <ul className="mt-2 space-y-2">
        {m.checks.map(([c, ifNot], i) => (
          <li key={i} className="border-b border-stone-800 pb-2">
            <label className="flex gap-3 items-start cursor-pointer">
              <input type="checkbox" checked={!!ticks[i]} onChange={() => setTicks((t) => ({ ...t, [i]: !t[i] }))} className="mt-1 w-4 h-4 accent-stone-700" />
              <span className="text-[15px] text-stone-200">{c}</span>
            </label>
            {!ticks[i] && (
              <p className="ml-7 mt-1 text-xs text-stone-400">
                <span className="font-semibold">{T.missionIfNot}</span> {ifNot}
              </p>
            )}
          </li>
        ))}
      </ul>
      {all && (
        <p className="mt-3 text-sm font-semibold text-emerald-500 flex items-center gap-1.5">
          <Check className="w-4 h-4" />
          {T.missionAllOk}
        </p>
      )}
      <p className="mt-3 text-[11px] text-stone-500 flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5" />
        {T.missionPrivacy}
      </p>
    </div>
  );
};
