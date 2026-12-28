import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, X, ChevronLeft, ChevronRight, Lightbulb, Target } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { href, navigate } from '../router';
import { exampleUrl } from './lab/school/Examples';

/**
 * «8 golden tips»: an editorial grid of numbered photo cards; each opens a focused
 * card with why, the key rule, a small challenge you can tick and a link to practise.
 */

const STORE = 'lumina.tips.v2';

// picture (module cover) and the place to practise each tip
const META: { img: string; credit: string; to: string; toLabel: { el: string; en: string } }[] = [
  { img: '06_p01_5.jpg', credit: 'Evilicio inc. · Unsplash', to: href('tools', 'light'), toLabel: { el: 'Στούντιο φωτός', en: 'Light studio' } },
  { img: '11_p01_5.jpg', credit: 'Faz Islam · Unsplash', to: href('tools', 'camera'), toLabel: { el: 'Μηχανή 3D', en: '3D camera' } },
  { img: '01_p01_4.jpg', credit: 'Shawn Appel · Unsplash', to: href('tools', 'composition'), toLabel: { el: 'Εργαστήριο σύνθεσης', en: 'Composition lab' } },
  { img: '08_p01_5.jpg', credit: 'Esther Masscheleyn · Unsplash', to: href('school', 'editing'), toLabel: { el: 'Ενότητα: επεξεργασία', en: 'Module: editing' } },
  { img: '13_p01_4.jpg', credit: '@starstorm · Unsplash', to: href('school', 'workflow'), toLabel: { el: 'Ενότητα: ροή εργασίας', en: 'Module: workflow' } },
  { img: '03_p38_598.jpg', credit: 'Leonard von Bibra · Unsplash', to: href('school', 'eye-1'), toLabel: { el: 'Ενότητα: το βλέμμα', en: 'Module: the eye' } },
  { img: '17_p01_5.jpg', credit: '@florianwehde · Unsplash', to: href('tools', 'print'), toLabel: { el: 'Υπολογιστής εκτύπωσης', en: 'Print calculator' } },
  { img: '19_p01_5.jpg', credit: '@fleuraimeekaan · Unsplash', to: href('school', 'directing'), toLabel: { el: 'Ενότητα: άνθρωποι μπροστά στον φακό', en: 'Module: people in front of the lens' } },
];

const S = {
  el: {
    kicker: 'Πριν από όλα',
    title: '8 χρυσές συμβουλές για κάθε νέο φωτογράφο',
    desc: 'Όσα θα ήθελαν να ξέρουν από την πρώτη μέρα όσοι φωτογραφίζουν χρόνια. Διάβασε μία τη φορά, δοκίμασέ την και τσέκαρέ την.',
    why: 'Γιατί',
    rule: 'Ο κανόνας',
    try: 'Δοκίμασέ το',
    tried: 'Το δοκίμασα',
    practise: 'Εξάσκηση',
    progress: (n: number) => `${n} από 8 δοκιμασμένες`,
    close: 'Κλείσιμο',
    prev: 'Προηγούμενη',
    next: 'Επόμενη',
  },
  en: {
    kicker: 'Before anything',
    title: '8 golden tips for every new photographer',
    desc: 'What people who have photographed for years wish they had known on day one. Read one at a time, try it and tick it off.',
    why: 'Why',
    rule: 'The rule',
    try: 'Try it',
    tried: 'I tried it',
    practise: 'Practise',
    progress: (n: number) => `${n} of 8 tried`,
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
  },
};

const load = (): Record<number, boolean> => {
  try {
    return JSON.parse(localStorage.getItem(STORE) || '{}');
  } catch {
    return {};
  }
};

export const MasterclassTips: React.FC<{ onOpenSimulator?: () => void; onOpenComposition?: () => void; onOpenLab?: () => void }> = () => {
  const { content, lang } = useLanguage();
  const L = lang === 'en' ? 'en' : 'el';
  const T = S[L];
  const tips = content.tips;
  const [open, setOpen] = useState<number | null>(null);
  const [done, setDone] = useState<Record<number, boolean>>(load);
  const n = tips.filter((t) => done[t.id]).length;
  const toggle = (id: number) =>
    setDone((d) => {
      const x = { ...d, [id]: !d[id] };
      try {
        localStorage.setItem(STORE, JSON.stringify(x));
      } catch {
        /* private mode */
      }
      return x;
    });

  useEffect(() => {
    if (open == null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i == null ? i : Math.min(tips.length - 1, i + 1)));
      if (e.key === 'ArrowLeft') setOpen((i) => (i == null ? i : Math.max(0, i - 1)));
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [open, tips.length]);

  const tip = open != null ? tips[open] : null;
  const meta = open != null ? META[open] : null;

  return (
    <section className="border-t border-stone-800 pt-10" aria-labelledby="tips-title">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-400">{T.kicker}</p>
          <h3 id="tips-title" className="font-display font-bold text-2xl md:text-4xl text-stone-100 mt-1 leading-tight">
            {T.title}
          </h3>
          <p className="text-sm md:text-base text-stone-400 mt-2">{T.desc}</p>
        </div>
        <div className="shrink-0 flex items-center gap-3">
          <div className="flex gap-1" aria-hidden="true">
            {tips.map((t) => (
              <span key={t.id} className={`w-2.5 h-2.5 rounded-full ${done[t.id] ? 'bg-amber-500' : 'bg-stone-800'}`} />
            ))}
          </div>
          <span className="text-xs text-stone-400">{T.progress(n)}</span>
        </div>
      </div>

      <ol className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {tips.map((t, i) => (
          <li key={t.id}>
            <button onClick={() => setOpen(i)} className="group relative block w-full text-left rounded-2xl overflow-hidden bg-black aspect-[4/5] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
              <img src={exampleUrl(META[i]?.img ?? '06_p01_5.jpg')} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
              <span className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
              <span className="absolute left-3 top-2 font-display font-bold text-5xl md:text-6xl text-white/90 leading-none">{i + 1}</span>
              {done[t.id] && (
                <span className="absolute right-3 top-3 w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                <span className="block font-display font-bold text-white text-base md:text-lg leading-snug">{t.title}</span>
                <span className="hidden md:block text-xs text-white/75 mt-1 line-clamp-2">{t.tagline}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {tip && meta && open != null && (
        <div className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={tip.title}>
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-stone-950 border border-stone-800 rounded-t-3xl sm:rounded-3xl grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" onClick={(e) => e.stopPropagation()}>
            <div className="relative min-h-[180px] md:min-h-full bg-black">
              <img src={exampleUrl(meta.img)} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <span className="absolute left-5 bottom-4 font-display font-bold text-7xl text-white/90 leading-none">{open + 1}</span>
              <span className="absolute right-3 bottom-2 text-[10px] text-white/60">{meta.credit}</span>
            </div>
            <div className="p-5 md:p-7">
              <button onClick={() => setOpen(null)} className="absolute right-3 top-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center" aria-label={T.close}>
                <X className="w-4 h-4" />
              </button>
              <h4 className="font-display font-bold text-2xl md:text-3xl text-stone-100 leading-tight pr-8">{tip.title}</h4>
              <p className="text-base text-amber-400 mt-2 leading-snug">{tip.tagline}</p>

              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">{T.why}</p>
              <p className="text-sm md:text-[15px] text-stone-300 leading-relaxed mt-1">{tip.description}</p>

              <div className="mt-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  {T.rule}
                </p>
                <ul className="mt-2 space-y-1">
                  {tip.keyRule.split('|').map((r) => (
                    <li key={r} className="text-sm font-semibold text-stone-100">
                      {r.trim()}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-stone-800 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  {T.try}
                </p>
                <p className="text-sm text-stone-200 mt-1 leading-relaxed">{tip.practicalAction}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button onClick={() => toggle(tip.id)} className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors ${done[tip.id] ? 'bg-amber-500 border-amber-500 text-white' : 'border-stone-700 text-stone-200 hover:border-amber-500'}`}>
                    <Check className="w-4 h-4" />
                    {T.tried}
                  </button>
                  <button
                    onClick={() => {
                      setOpen(null);
                      navigate(meta.to);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold bg-stone-100 text-stone-950 hover:bg-white"
                  >
                    {T.practise}: {meta.toLabel[L]}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button disabled={open === 0} onClick={() => setOpen(open - 1)} className="inline-flex items-center gap-1 text-sm text-stone-400 hover:text-stone-100 disabled:opacity-30">
                  <ChevronLeft className="w-4 h-4" />
                  {T.prev}
                </button>
                <span className="text-xs text-stone-500">
                  {open + 1} / {tips.length}
                </span>
                <button disabled={open === tips.length - 1} onClick={() => setOpen(open + 1)} className="inline-flex items-center gap-1 text-sm text-stone-400 hover:text-stone-100 disabled:opacity-30">
                  {T.next}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
