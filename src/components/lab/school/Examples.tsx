import React, { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';
import type { Example } from './examples-data';

export const exampleUrl = (src: string) => `${import.meta.env.BASE_URL}lessons/${src}`;

const TXT = {
  el: { kicker: 'Στην πράξη', sub: 'Πραγματικές φωτογραφίες. Πάτα μία για να τη δεις μεγάλη και να τη διαβάσεις βήμα-βήμα.', read: 'Διάβασέ τη βήμα-βήμα', of: (i: number, n: number) => `${i} από ${n}`, close: 'Κλείσιμο' },
  en: { kicker: 'In practice', sub: 'Real photographs. Tap one to see it large.', read: 'Read it step by step', of: (i: number, n: number) => `${i} of ${n}`, close: 'Close' },
};

/** A full-screen viewer: the photo large, its caption and the step-by-step reading. */
const Lightbox: React.FC<{ items: Example[]; at: number; onClose: () => void; onMove: (i: number) => void; showText: boolean }> = ({ items, at, onClose, onMove, showText }) => {
  const { lang } = useLanguage();
  const T = TXT[lang === 'en' ? 'en' : 'el'];
  const x = items[at];
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(Math.min(items.length - 1, at + 1));
      if (e.key === 'ArrowLeft') onMove(Math.max(0, at - 1));
    };
    window.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = prev;
    };
  }, [at, items.length, onClose, onMove]);
  return (
    <div className="fixed inset-0 z-[90] bg-black/90 flex flex-col lg:flex-row" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="relative flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <img src={exampleUrl(x.src)} alt={x.title} className="max-w-full max-h-full object-contain" />
        {at > 0 && (
          <button onClick={() => onMove(at - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center" aria-label="‹">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {at < items.length - 1 && (
          <button onClick={() => onMove(at + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center" aria-label="›">
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
      <aside className="lg:w-[360px] shrink-0 bg-neutral-950 text-white p-5 overflow-y-auto max-h-[42vh] lg:max-h-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between text-xs text-white/60">
          <span className="tabular-nums">{T.of(at + 1, items.length)}</span>
          <button onClick={onClose} className="inline-flex items-center gap-1 hover:text-white" aria-label={T.close}>
            <X className="w-4 h-4" />
          </button>
        </div>
        {showText && (
          <>
            <h5 className="mt-3 text-lg font-semibold leading-snug">{x.title}</h5>
            {x.text && <p className="mt-2 text-sm text-white/80 leading-relaxed">{x.text}</p>}
            {x.steps.length > 0 && (
              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">{T.read}</p>
                <ol className="mt-2 space-y-2">
                  {x.steps.map((s, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-white/85 leading-snug">
                      <span className="w-5 h-5 shrink-0 rounded-full bg-white text-black text-[11px] font-bold flex items-center justify-center">{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
        <p className="mt-4 text-[11px] text-white/45">{x.credit}</p>
      </aside>
    </div>
  );
};

/** «In practice»: real photographs for the lesson, with captions; tap for the large view. */
export const ExamplesScreen: React.FC<{ items: Example[]; all: Example[]; offset: number }> = ({ items, all, offset }) => {
  const { lang } = useLanguage();
  const el = lang !== 'en';
  const T = TXT[el ? 'el' : 'en'];
  const [open, setOpen] = useState<number | null>(null);
  const one = items.length === 1;
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-400 flex items-center gap-1.5">
        <Camera className="w-3.5 h-3.5" />
        {T.kicker}
      </p>
      <p className="text-sm text-stone-500 mt-1">{T.sub}</p>
      <div className={`mt-4 grid gap-4 ${one ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {items.map((x, i) => (
          <figure key={x.src} className="min-w-0">
            <button onClick={() => setOpen(offset + i)} className="group relative block w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: one ? `${x.w} / ${x.h}` : '4 / 3' }}>
              <img src={exampleUrl(x.src)} alt={x.title} loading="lazy" className={`absolute inset-0 w-full h-full ${one ? 'object-contain' : 'object-cover'} group-hover:scale-[1.03] transition-transform duration-500`} />
              <span className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-80 group-hover:opacity-100">
                <Maximize2 className="w-4 h-4" />
              </span>
              {el && x.steps.length > 0 && (
                <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-1 rounded-full bg-white/90 text-black">{T.read}</span>
              )}
            </button>
            <figcaption className="mt-2">
              {el && <span className="block text-sm font-semibold text-stone-100">{x.title}</span>}
              {el && x.text && <span className="block text-sm text-stone-400 leading-snug mt-0.5 line-clamp-3">{x.text}</span>}
              <span className="block text-[10px] text-stone-500 mt-1">{x.credit}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {open !== null && <Lightbox items={all} at={open} onMove={setOpen} onClose={() => setOpen(null)} showText={el} />}
    </div>
  );
};
