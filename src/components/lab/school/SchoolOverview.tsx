import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ListChecks, Play, Trophy, Users } from 'lucide-react';
import type { Lesson, ModuleKind, SchoolLevel } from '../../../data/types';
import type { Module } from '../../../data';
import { useLanguage } from '../../../i18n/LanguageContext';
import { href, navigate } from '../../../router';
import { PlacementTest } from '../PlacementTest';
import { DailyReview, useCards, cardIdsOf, useDeck } from '../rich/Review';
import { mastery } from '../rich/srs';
import { useRichStrings } from '../rich/strings';
import { moduleImg } from './art';

const TXT = {
  el: {
    cont: 'Συνέχισε από εκεί που έμεινες',
    start: 'Ξεκίνα από την αρχή',
    lessonOf: (i: number, n: number) => `Μάθημα ${i} από ${n}`,
    go: 'Συνέχισε',
    goStart: 'Ξεκίνα',
    allDone: 'Τελείωσες όλα τα μαθήματα. Διάλεξε μια ενότητα για επανάληψη.',
    pick: 'Διάλεξε ενότητα',
    kind: { tech: 'Τεχνική', eye: 'Βλέμμα', practice: 'Πρακτική', pro: 'Επάγγελμα' } as Record<ModuleKind, string>,
    lessons: (n: number) => `${n} μαθήματα`,
    project: 'Δες το project και τη λίστα «Μπορώ να…»',
    hide: 'Κλείσε',
  },
  en: {
    cont: 'Pick up where you left off',
    start: 'Start from the beginning',
    lessonOf: (i: number, n: number) => `Lesson ${i} of ${n}`,
    go: 'Continue',
    goStart: 'Start',
    allDone: 'You finished every lesson. Pick a module to review.',
    pick: 'Pick a module',
    kind: { tech: 'Technique', eye: 'Eye', practice: 'Practice', pro: 'Profession' } as Record<ModuleKind, string>,
    lessons: (n: number) => `${n} lessons`,
    project: 'See the project and the «I can…» list',
    hide: 'Close',
  },
};

const Ring: React.FC<{ v: number; size?: number }> = ({ v, size = 36 }) => {
  const r = size / 2 - 3;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="shrink-0 -rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="3" className="stroke-stone-800" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-amber-400 transition-all" strokeDasharray={`${c * v} ${c}`} />
    </svg>
  );
};

interface Props {
  modules: Module[];
  levels: Record<SchoolLevel, { name: string; who: string; project: { title: string; brief: string; steps: string[] }; canDo: string[] }>;
  learned: Record<string, boolean>;
  cando: Record<string, boolean>;
  setCando: (f: (p: Record<string, boolean>) => Record<string, boolean>) => void;
  level: SchoolLevel;
  setLevel: (l: SchoolLevel) => void;
}

/** The School at a glance: where you are, today's review, the four levels and their modules as pictures. */
export const SchoolOverview: React.FC<Props> = ({ modules, levels, learned, cando, setCando, level, setLevel }) => {
  const { ui, lang } = useLanguage();
  const S = ui.school;
  const T = TXT[lang === 'en' ? 'en' : 'el'];
  const R = useRichStrings();
  const cards = useCards();
  const deck = useDeck();
  const [projOpen, setProjOpen] = useState(false);

  // The next lesson: the first one not yet learned, in programme order
  const flat = modules.flatMap((m) => m.lessons.map((l, i) => ({ m, l, i })));
  const anyLearned = flat.some((x) => learned[x.l.id]);
  const next = flat.find((x) => !learned[x.l.id]);
  const open = (m: Module, l?: Lesson) => navigate(href('school', m.id, l?.id));

  const levelMods = modules.filter((m) => m.level === level);
  const count = (lv: SchoolLevel) => {
    const ls = modules.filter((m) => m.level === lv).flatMap((m) => m.lessons);
    return [ls.filter((l) => learned[l.id]).length, ls.length] as const;
  };
  const lt = levels[level];

  return (
    <div className="pt-2 space-y-12">
      {/* 1 · Where you are */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4">
        {next ? (
          <button
            onClick={() => open(next.m, next.l)}
            className="group text-left relative overflow-hidden rounded-2xl min-h-[260px] sm:min-h-[300px] bg-black flex items-end"
          >
            <img src={moduleImg(next.m.id, 1400)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-90 group-hover:scale-[1.02] transition-all duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="relative p-5 sm:p-7 text-white max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">{anyLearned ? T.cont : T.start}</p>
              <p className="mt-2 text-sm text-white/80">
                {S.level(next.m.level)} · {next.m.title} · {T.lessonOf(next.i + 1, next.m.lessons.length)}
              </p>
              <h3 className="mt-1 text-2xl sm:text-3xl font-display font-bold leading-tight">{next.l.title}</h3>
              <p className="mt-1 text-white/85">{next.l.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black text-sm font-semibold">
                <Play className="w-4 h-4" />
                {anyLearned ? T.go : T.goStart}
              </span>
            </div>
          </button>
        ) : (
          <div className="rounded-2xl border border-stone-800 p-6 flex items-center text-stone-300">{T.allDone}</div>
        )}
        <div className="flex flex-col gap-4">
          <DailyReview />
          <PlacementTest
            levelName={(lv) => levels[lv].name}
            moduleTitle={(id) => modules.find((m) => m.id === id)?.title}
            onGoLevel={(lv) => {
              setLevel(lv);
              requestAnimationFrame(() => document.getElementById('school-levels')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
            }}
            onGoModule={(id) => {
              const m = modules.find((x) => x.id === id);
              if (m) open(m);
            }}
          />
        </div>
      </section>

      {/* 2 · Levels */}
      <section id="school-levels" className="scroll-mt-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3" role="tablist">
          {([1, 2, 3, 4] as const).map((lv) => {
            const [d, t] = count(lv);
            const on = lv === level;
            return (
              <button
                key={lv}
                role="tab"
                aria-selected={on}
                data-level={lv}
                onClick={() => setLevel(lv)}
                className={`text-left rounded-2xl p-3 sm:p-4 border transition-colors flex items-center gap-3 ${
                  on ? 'border-stone-100 bg-stone-900 shadow-sm' : 'border-stone-800 hover:border-stone-500'
                }`}
              >
                <Ring v={t ? d / t : 0} />
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-stone-500">{S.level(lv)}</span>
                  <span className={`block font-semibold text-[15px] leading-tight ${on ? 'text-stone-100' : 'text-stone-300'}`}>{levels[lv].name}</span>
                  <span className="block text-[11px] text-stone-500 tabular-nums mt-0.5">
                    {d}/{t}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-stone-400 max-w-3xl">{lt.who}</p>

        {/* 3 · Modules as pictures */}
        <h3 className="sr-only">{T.pick}</h3>
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4" data-testid="module-grid">
          {levelMods.map((m) => {
            const d = m.lessons.filter((l) => learned[l.id]).length;
            const all = m.lessons.length > 0 && d === m.lessons.length;
            const lv = mastery(m.lessons.flatMap((l) => cardIdsOf(cards, l.id)), all, d > 0, deck);
            return (
              <button key={m.id} data-module={m.id} onClick={() => open(m)} className="group text-left rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 hover:border-stone-500 transition-colors flex flex-col">
                <div className="relative aspect-[4/3] bg-black overflow-hidden">
                  <img src={moduleImg(m.id, 700)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-1 rounded-full bg-black/55 text-white backdrop-blur-sm">{T.kind[m.kind]}</span>
                  {all && (
                    <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <h4 className="absolute bottom-2.5 left-3 right-3 text-white font-display font-bold text-[15px] sm:text-lg leading-tight">{m.title}</h4>
                </div>
                <div className="p-3 sm:p-4 flex-1 flex flex-col gap-2">
                  <p className="hidden sm:block text-sm text-stone-400 line-clamp-2">{m.desc}</p>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="flex-1 h-1 rounded-full bg-stone-800 overflow-hidden">
                      <div className="h-full bg-amber-400" style={{ width: `${(d / Math.max(1, m.lessons.length)) * 100}%` }} />
                    </div>
                    <span className="text-[11px] text-stone-500 tabular-nums">
                      {d}/{m.lessons.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-500">
                    <span className="hidden sm:inline">{T.lessons(m.lessons.length)}</span>
                    <span className="flex items-center gap-1.5">
                      <span className="flex gap-0.5" aria-hidden="true">
                        {[1, 2, 3, 4].map((k) => (
                          <span key={k} className={`w-2.5 h-1.5 rounded-sm ${k <= lv ? 'bg-amber-400' : 'bg-stone-800'}`} />
                        ))}
                      </span>
                      {R.mastery[lv]}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* The level's final project, folded */}
          <div className={`col-span-2 lg:col-span-1 rounded-2xl border border-dashed border-stone-600 p-4 sm:p-5 flex flex-col ${projOpen ? 'lg:col-span-3 xl:col-span-4' : ''}`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400 flex items-center gap-1.5">
              <Trophy className="w-4 h-4" />
              {S.project} · {S.level(level)}
            </p>
            <h4 className="mt-2 font-display font-bold text-lg text-stone-100 leading-snug">{lt.project.title}</h4>
            <p className="text-sm text-stone-400 mt-1">{lt.project.brief}</p>
            {projOpen && (
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ol className="space-y-1.5 text-sm text-stone-300">
                  {lt.project.steps.map((st, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono text-amber-400 shrink-0">{i + 1}.</span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
                <div>
                  <p className="text-sm font-semibold text-stone-100 flex items-center gap-1.5">
                    <ListChecks className="w-4 h-4" />
                    {S.canDo}
                  </p>
                  <p className="text-xs text-stone-500 mt-1">{S.canDoHint}</p>
                  <ul className="mt-3 space-y-2">
                    {lt.canDo.map((c, i) => {
                      const key = `${level}.${i}`;
                      return (
                        <li key={key}>
                          <label className="flex gap-2 text-sm text-stone-300 cursor-pointer">
                            <input type="checkbox" className="mt-0.5 w-4 h-4 accent-stone-700 shrink-0" checked={!!cando[key]} onChange={() => setCando((p) => ({ ...p, [key]: !p[key] }))} />
                            <span>{c}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
            <button onClick={() => setProjOpen((v) => !v)} className="mt-auto pt-4 text-sm font-medium text-stone-200 inline-flex items-center gap-1.5 hover:text-amber-300">
              {projOpen ? T.hide : T.project}
              {projOpen ? <ChevronDown className="w-4 h-4 rotate-180" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </section>
      <a href={href('community')} className="mt-6 flex items-center gap-4 rounded-2xl border border-stone-800 bg-stone-900/60 p-4 md:p-5 hover:border-amber-500/60 group">
        <span className="w-11 h-11 rounded-full bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
          <Users className="w-5 h-5" />
        </span>
        <span className="flex-1">
          <span className="block font-semibold text-stone-100">{lang === 'en' ? 'Photograph with others, if you want' : 'Φωτογράφισε και με άλλους, αν θέλεις'}</span>
          <span className="block text-sm text-stone-400 mt-0.5">{lang === 'en' ? 'The School is self-study. For company, outings and exhibitions, find a club or group near you.' : 'Η Σχολή είναι αυτοδιδασκαλία. Για παρέα, εξορμήσεις και εκθέσεις, βρες λέσχη ή ομάδα κοντά σου.'}</span>
        </span>
        <ArrowRight className="w-5 h-5 text-stone-500 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};
