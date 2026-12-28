import React, { useMemo, useState } from 'react';
import { ArrowRight, Award, BookOpen, Clock, Flame, GraduationCap, Heart, Landmark, RotateCcw, Shuffle, Target, XCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { href } from '../../router';
import { getRich } from '../lab/rich/data';
import { TestView } from '../lab/rich/Tests';
import { buildBank, readStats, shuffle, shuffleOptions, writeStats, type Item, type Stats } from './bank';
import type { SchoolLevel } from '../../data';

type ModeId = 'quick' | 'level' | 'module' | 'history' | 'survival' | 'mistakes';
type Run = { mode: ModeId; key: string; title: string; items: Item[]; pass?: number; lives?: number };

const STR = {
  el: {
    intro: (n: number) => `${n} ερωτήσεις από όλα τα μαθήματα και τα κεφάλαια ιστορίας: πολλαπλής επιλογής, «πάτα πάνω στη φωτογραφία», σειρά και αντιστοίχιση.`,
    stats: { answered: 'Απαντήσεις', acc: 'Επιτυχία', badges: 'Διπλώματα', streak: 'Μαθήματα' },
    modes: {
      quick: ['Γρήγορο τεστ', '10 τυχαίες ερωτήσεις από όλα. Πέντε λεπτά.'],
      level: ['Εξέταση επιπέδου', '20 ερωτήσεις από ένα επίπεδο της Σχολής. Περνάς με 80% και παίρνεις δίπλωμα.'],
      module: ['Ανά ενότητα', 'Διάλεξε μια ενότητα και εξετάσου μόνο σε αυτήν.'],
      history: ['Ιστορία της φωτογραφίας', 'Από τον σκοτεινό θάλαμο ως το κινητό: 15 ερωτήσεις, ή ένα κεφάλαιο.'],
      survival: ['Επιβίωση', 'Όσο πας: τρία λάθη και τελείωσε. Πόσο μακριά φτάνεις;'],
      mistakes: ['Τα λάθη μου', 'Ξανά μόνο όσες έχεις απαντήσει λάθος.'],
    } as Record<ModeId, [string, string]>,
    level: (n: number) => `Επίπεδο ${n}`,
    allHistory: 'Όλη η ιστορία',
    q: (i: number, n: number) => `Ερώτηση ${i} από ${n}`,
    next: 'Επόμενη',
    finish: 'Αποτελέσματα',
    quit: 'Έξοδος',
    lesson: 'Το μάθημα',
    chapter: 'Το κεφάλαιο',
    score: (a: number, b: number) => `${a} σωστές από ${b}`,
    pass: 'Πέρασες! Το δίπλωμα είναι δικό σου.',
    fail: (p: number) => `Χρειάζεσαι ${p}% για να περάσεις. Ξαναδιάβασε όσα έπεσες έξω και δοκίμασε ξανά.`,
    great: 'Εξαιρετικά!',
    good: 'Καλή δουλειά.',
    keep: 'Συνέχισε την εξάσκηση.',
    wrong: 'Τι να ξαναδείς',
    byTopic: 'Ανά ενότητα',
    again: 'Ξανά',
    back: 'Όλα τα τεστ',
    best: (n: number) => `Καλύτερο: ${n}%`,
    bestN: (n: number) => `Ρεκόρ: ${n}`,
    none: 'Εδώ θα μαζεύονται όσες απαντήσεις σου βγουν λάθος, για να τις ξαναδοκιμάσεις.',
    lives: 'Ζωές',
    reached: (n: number) => `${n} σωστές απαντήσεις πριν χαθούν οι ζωές σου.`,
    diploma: 'Δίπλωμα',
    count: (n: number) => `${n} ερωτήσεις`,
    soon: 'Πιο σωστά μετά από την ενότητα',
  },
  en: {
    intro: (n: number) => `${n} questions from all the lessons and history chapters: multiple choice, "tap on the photo", ordering and matching.`,
    stats: { answered: 'Answers', acc: 'Correct', badges: 'Diplomas', streak: 'Lessons' },
    modes: {
      quick: ['Quick test', '10 random questions from everything. Five minutes.'],
      level: ['Level exam', '20 questions from one level of the School. Pass with 80% and earn a diploma.'],
      module: ['By module', 'Pick a module and be tested on it alone.'],
      history: ['History of photography', 'From the camera obscura to the phone: 15 questions, or one chapter.'],
      survival: ['Survival', 'Keep going: three mistakes and it is over. How far can you get?'],
      mistakes: ['My mistakes', 'Only the ones you have got wrong before.'],
    } as Record<ModeId, [string, string]>,
    level: (n: number) => `Level ${n}`,
    allHistory: 'All history',
    q: (i: number, n: number) => `Question ${i} of ${n}`,
    next: 'Next',
    finish: 'Results',
    quit: 'Quit',
    lesson: 'The lesson',
    chapter: 'The chapter',
    score: (a: number, b: number) => `${a} correct out of ${b}`,
    pass: 'You passed! The diploma is yours.',
    fail: (p: number) => `You need ${p}% to pass. Review what you missed and try again.`,
    great: 'Excellent!',
    good: 'Good work.',
    keep: 'Keep practising.',
    wrong: 'What to review',
    byTopic: 'By module',
    again: 'Again',
    back: 'All tests',
    best: (n: number) => `Best: ${n}%`,
    bestN: (n: number) => `Record: ${n}`,
    none: 'Questions you get wrong will gather here, so you can try them again.',
    lives: 'Lives',
    reached: (n: number) => `${n} correct answers before your lives ran out.`,
    diploma: 'Diploma',
    count: (n: number) => `${n} questions`,
    soon: '',
  },
};

const ICON: Record<ModeId, React.ReactNode> = {
  quick: <Clock className="w-5 h-5" />,
  level: <GraduationCap className="w-5 h-5" />,
  module: <BookOpen className="w-5 h-5" />,
  history: <Landmark className="w-5 h-5" />,
  survival: <Flame className="w-5 h-5" />,
  mistakes: <Target className="w-5 h-5" />,
};

export const QuizCenter: React.FC = () => {
  const { content, lang } = useLanguage();
  const L = lang === 'en' ? 'en' : 'el';
  const S = STR[L];
  const bank = useMemo(() => buildBank(content, getRich(lang)), [content, lang]);
  const [stats, setStats] = useState<Stats>(readStats);
  const [run, setRun] = useState<Run | null>(null);
  const [pick, setPick] = useState<ModeId | null>(null);

  const answered = Object.values(stats.q).reduce((n, v) => n + v.ok + v.bad, 0);
  const okAll = Object.values(stats.q).reduce((n, v) => n + v.ok, 0);
  const mistakes = bank.filter((it) => {
    const s = stats.q[it.id];
    return s && s.bad > 0 && s.last === 0;
  });

  const start = (r: Omit<Run, 'items'> & { items: Item[] }) => {
    setRun({ ...r, items: r.items.map((it) => ({ ...it, t: shuffleOptions(it.t) })) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const record = (it: Item, ok: boolean) =>
    setStats((s) => {
      const p = s.q[it.id] ?? { ok: 0, bad: 0, last: 0 };
      const x: Stats = { ...s, q: { ...s.q, [it.id]: { ok: p.ok + (ok ? 1 : 0), bad: p.bad + (ok ? 0 : 1), last: ok ? 1 : 0 } } };
      writeStats(x);
      return x;
    });
  const finish = (r: Run, pct: number, extra?: { badge?: string; n?: number }) =>
    setStats((s) => {
      const best = Math.max(s.best[r.key] ?? 0, extra?.n ?? pct);
      const x: Stats = { ...s, best: { ...s.best, [r.key]: best }, badges: extra?.badge ? { ...s.badges, [extra.badge]: Date.now() } : s.badges };
      writeStats(x);
      return x;
    });

  if (run) return <Runner run={run} S={S} onAnswer={record} onFinish={finish} onExit={() => setRun(null)} onAgain={() => start(run.mode === 'mistakes' ? { ...run, items: mistakes } : { ...run, items: shuffle(run.items) })} />;

  const levels: SchoolLevel[] = [1, 2, 3, 4];
  const school = bank.filter((b) => b.area === 'school');
  const hist = bank.filter((b) => b.area === 'history');

  return (
    <div>
      <p className="text-stone-400 text-sm md:text-base max-w-2xl">{S.intro(bank.length)}</p>
      <div className="mt-5 grid grid-cols-3 gap-3 max-w-xl">
        <Stat label={S.stats.answered} value={String(answered)} />
        <Stat label={S.stats.acc} value={answered ? `${Math.round((okAll / answered) * 100)}%` : '–'} />
        <Stat label={S.stats.badges} value={`${Object.keys(stats.badges).length} / 4`} />
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(S.modes) as ModeId[]).map((m) => {
          const disabled = m === 'mistakes' && !mistakes.length;
          const best = m === 'survival' ? stats.best.survival : m === 'quick' ? stats.best.quick : undefined;
          return (
            <button
              key={m}
              disabled={disabled}
              onClick={() => {
                if (m === 'quick') start({ mode: m, key: 'quick', title: S.modes.quick[0], items: shuffle(bank).slice(0, 10) });
                else if (m === 'survival') start({ mode: m, key: 'survival', title: S.modes.survival[0], items: shuffle(bank), lives: 3 });
                else if (m === 'mistakes') start({ mode: m, key: 'mistakes', title: S.modes.mistakes[0], items: shuffle(mistakes).slice(0, 20) });
                else setPick(pick === m ? null : m);
              }}
              className={`text-left rounded-2xl border p-5 transition-colors ${pick === m ? 'border-amber-500 bg-amber-500/10' : 'border-stone-800 bg-stone-900/60 hover:border-amber-500/60'} disabled:opacity-40`}
            >
              <span className="flex items-center gap-2 text-amber-400">
                {ICON[m]}
                <span className="font-display font-bold text-lg text-stone-100">{S.modes[m][0]}</span>
              </span>
              <span className="block text-sm text-stone-400 mt-1.5 leading-snug">{m === 'mistakes' && !mistakes.length ? S.none : S.modes[m][1]}</span>
              <span className="block text-xs text-stone-500 mt-2">
                {m === 'mistakes' && mistakes.length ? S.count(mistakes.length) : ''}
                {best != null ? (m === 'survival' ? S.bestN(best) : S.best(best)) : ''}
              </span>
            </button>
          );
        })}
      </div>

      {pick === 'level' && (
        <Picker>
          {levels.map((lv) => {
            const items = school.filter((b) => b.level === lv);
            const key = `level${lv}`;
            return (
              <Choice key={lv} onClick={() => start({ mode: 'level', key, title: `${S.modes.level[0]} · ${S.level(lv)}`, items: shuffle(items).slice(0, 20), pass: 80 })} badge={!!stats.badges[key]} sub={`${S.count(items.length)}${stats.best[key] != null ? ' · ' + S.best(stats.best[key]) : ''}`}>
                {S.level(lv)} · {content.levels[lv].name}
              </Choice>
            );
          })}
        </Picker>
      )}
      {pick === 'module' && (
        <Picker>
          {content.modules.map((m) => {
            const items = school.filter((b) => b.module === m.id);
            if (!items.length) return null;
            const key = `mod:${m.id}`;
            return (
              <Choice key={m.id} onClick={() => start({ mode: 'module', key, title: m.title, items: shuffle(items).slice(0, 15) })} sub={`${S.level(m.level)} · ${S.count(items.length)}${stats.best[key] != null ? ' · ' + S.best(stats.best[key]) : ''}`}>
                {m.title}
              </Choice>
            );
          })}
        </Picker>
      )}
      {pick === 'history' && (
        <Picker>
          <Choice onClick={() => start({ mode: 'history', key: 'history', title: S.allHistory, items: shuffle(hist).slice(0, 15) })} sub={`${S.count(hist.length)}${stats.best.history != null ? ' · ' + S.best(stats.best.history) : ''}`}>
            {S.allHistory}
          </Choice>
          {content.chapters.map((ch) => {
            const items = hist.filter((b) => b.chapter === ch.id);
            if (!items.length) return null;
            const key = `ch:${ch.id}`;
            return (
              <Choice key={ch.id} onClick={() => start({ mode: 'history', key, title: ch.title, items: shuffle(items) })} sub={`${S.count(items.length)}${stats.best[key] != null ? ' · ' + S.best(stats.best[key]) : ''}`}>
                {ch.title}
              </Choice>
            );
          })}
        </Picker>
      )}

      {Object.keys(stats.badges).length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {levels
            .filter((lv) => stats.badges[`level${lv}`])
            .map((lv) => (
              <span key={lv} className="inline-flex items-center gap-2 rounded-full border border-amber-500/50 bg-amber-500/10 px-4 py-2 text-sm text-stone-100">
                <Award className="w-4 h-4 text-amber-400" />
                {S.diploma} · {S.level(lv)}
              </span>
            ))}
        </div>
      )}
    </div>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-2xl border border-stone-800 bg-stone-900/60 px-4 py-3">
    <p className="text-[10px] uppercase tracking-[0.14em] text-stone-500">{label}</p>
    <p className="font-display font-bold text-2xl text-stone-100 mt-0.5">{value}</p>
  </div>
);
const Picker: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl border border-amber-500/40 p-3">{children}</div>;
const Choice: React.FC<{ onClick: () => void; sub?: string; badge?: boolean; children: React.ReactNode }> = ({ onClick, sub, badge, children }) => (
  <button onClick={onClick} className="text-left rounded-xl border border-stone-800 bg-stone-950/60 px-3.5 py-2.5 hover:border-amber-500/70 transition-colors">
    <span className="flex items-center justify-between gap-2">
      <span className="text-sm font-semibold text-stone-100">{children}</span>
      {badge ? <Award className="w-4 h-4 text-amber-400 shrink-0" /> : <ArrowRight className="w-4 h-4 text-stone-600 shrink-0" />}
    </span>
    {sub && <span className="block text-xs text-stone-500 mt-0.5">{sub}</span>}
  </button>
);

/* ───────────── a run ───────────── */
const Runner: React.FC<{ run: Run; S: (typeof STR)['el'] | (typeof STR)['en']; onAnswer: (it: Item, ok: boolean) => void; onFinish: (r: Run, pct: number, extra?: { badge?: string; n?: number }) => void; onExit: () => void; onAgain: () => void }> = ({ run, S, onAnswer, onFinish, onExit, onAgain }) => {
  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | undefined)[]>([]);
  const [done, setDone] = useState(false);
  const survival = run.lives != null;
  const lost = res.filter((r) => r === false).length;
  const livesLeft = survival ? run.lives! - lost : 0;
  const it = run.items[i];
  const answered = res[i] !== undefined;
  const total = survival ? res.length : run.items.length;
  const ok = res.filter(Boolean).length;

  const end = () => {
    const pct = Math.round((ok / Math.max(1, survival ? res.length : run.items.length)) * 100);
    const badge = run.pass && pct >= run.pass ? run.key : undefined;
    onFinish(run, pct, survival ? { n: ok } : { badge });
    setDone(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (done) {
    const pct = Math.round((ok / Math.max(1, total)) * 100);
    const wrong = run.items.filter((_, k) => res[k] === false);
    const by = new Map<string, { t: string; ok: number; n: number }>();
    run.items.forEach((x, k) => {
      if (res[k] === undefined) return;
      const key = x.moduleTitle ?? x.chapterTitle ?? '—';
      const v = by.get(key) ?? { t: key, ok: 0, n: 0 };
      v.n++;
      if (res[k]) v.ok++;
      by.set(key, v);
    });
    const passed = run.pass != null && pct >= run.pass;
    return (
      <div className="max-w-3xl mx-auto">
        <div className={`rounded-3xl border p-6 md:p-8 ${passed ? 'border-amber-500 bg-amber-500/10' : 'border-stone-800 bg-stone-900/70'}`}>
          <p className="text-[11px] uppercase tracking-[0.14em] text-amber-400">{run.title}</p>
          <div className="mt-3 flex items-center gap-5">
            <Ring pct={pct} />
            <div>
              <p className="font-display font-bold text-2xl md:text-3xl text-stone-100">{survival ? S.reached(ok) : pct >= 90 ? S.great : pct >= 70 ? S.good : S.keep}</p>
              <p className="text-stone-400 mt-1">{S.score(ok, total)}</p>
              {run.pass != null && <p className={`mt-2 text-sm font-semibold ${passed ? 'text-amber-400' : 'text-stone-300'}`}>{passed ? S.pass : S.fail(run.pass)}</p>}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={onAgain} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 text-white text-sm font-semibold">
              <RotateCcw className="w-4 h-4" />
              {S.again}
            </button>
            <button onClick={onExit} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-700 text-stone-200 text-sm font-semibold">
              <Shuffle className="w-4 h-4" />
              {S.back}
            </button>
          </div>
        </div>
        {by.size > 1 && [...by.values()].some((v) => v.n > 1) && (
          <div className="mt-6">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-stone-500">{S.byTopic}</h4>
            <ul className="mt-2 space-y-1.5">
              {[...by.values()]
                .sort((a, b) => a.ok / a.n - b.ok / b.n)
                .map((v) => (
                  <li key={v.t} className="flex items-center gap-3 text-sm">
                    <span className="w-48 sm:w-64 truncate text-stone-300">{v.t}</span>
                    <span className="flex-1 h-2 rounded-full bg-stone-800 overflow-hidden">
                      <span className="block h-full bg-amber-500" style={{ width: `${(v.ok / v.n) * 100}%` }} />
                    </span>
                    <span className="w-12 text-right font-mono text-xs text-stone-400">
                      {v.ok}/{v.n}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        )}
        {wrong.length > 0 && (
          <div className="mt-6">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-stone-500">{S.wrong}</h4>
            <ul className="mt-2 space-y-2">
              {wrong.map((x) => (
                <li key={x.id} className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4">
                  <p className="text-sm font-semibold text-stone-100 flex gap-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    {x.t.q}
                  </p>
                  {x.t.kind === 'mc' && <p className="text-sm text-emerald-500 mt-1.5 ml-6">✓ {x.t.options[x.t.answer]}</p>}
                  <p className="text-sm text-stone-400 mt-1 ml-6">{x.t.why}</p>
                  <SourceLink it={x} S={S} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-amber-400">{run.title}</p>
          <p className="text-sm text-stone-400 mt-0.5">{survival ? S.score(ok, res.length) : S.q(i + 1, run.items.length)}</p>
        </div>
        <div className="flex items-center gap-3">
          {survival && (
            <span className="flex gap-1" aria-label={`${S.lives}: ${livesLeft}`}>
              {Array.from({ length: run.lives! }).map((_, k) => (
                <Heart key={k} className={`w-5 h-5 ${k < livesLeft ? 'text-rose-500 fill-rose-500' : 'text-stone-700'}`} />
              ))}
            </span>
          )}
          <button onClick={onExit} className="text-sm text-stone-500 hover:text-stone-200">
            {S.quit}
          </button>
        </div>
      </div>
      {!survival && (
        <div className="mt-3 flex gap-1">
          {run.items.map((_, k) => (
            <span key={k} className={`h-1.5 flex-1 rounded-full ${res[k] === true ? 'bg-emerald-500' : res[k] === false ? 'bg-rose-500' : k === i ? 'bg-amber-500' : 'bg-stone-800'}`} />
          ))}
        </div>
      )}
      <div className="mt-5 rounded-3xl border border-stone-800 bg-stone-900/70 p-5 md:p-7">
        {(it.moduleTitle || it.chapterTitle) && <p className="text-[11px] uppercase tracking-[0.14em] text-stone-500 mb-2">{it.lessonTitle ?? it.moduleTitle ?? it.chapterTitle}</p>}
        <div className="text-base">
          <TestView
            key={it.id + i}
            t={it.t}
            onDone={(r) => {
              if (res[i] !== undefined) return;
              setRes((x) => {
                const y = x.slice();
                y[i] = r;
                return y;
              });
              onAnswer(it, r);
            }}
          />
        </div>
        {answered && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-800 pt-4">
            <SourceLink it={it} S={S} />
            {(() => {
              const over = survival ? livesLeft <= 0 || i >= run.items.length - 1 : i >= run.items.length - 1;
              return (
                <button onClick={() => (over ? end() : setI(i + 1))} className="ml-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-amber-500 text-white text-sm font-semibold">
                  {over ? S.finish : S.next}
                  <ArrowRight className="w-4 h-4" />
                </button>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};

const SourceLink: React.FC<{ it: Item; S: (typeof STR)['el'] | (typeof STR)['en'] }> = ({ it, S }) => {
  if (it.lesson && it.module)
    return (
      <a href={href('school', it.module, it.lesson)} className="inline-flex items-center gap-1 text-sm text-amber-400 hover:underline ml-6 mt-1">
        {S.lesson}: {it.lessonTitle} <ArrowRight className="w-3.5 h-3.5" />
      </a>
    );
  if (it.module)
    return (
      <a href={href('school', it.module)} className="inline-flex items-center gap-1 text-sm text-amber-400 hover:underline ml-6 mt-1">
        {it.moduleTitle} <ArrowRight className="w-3.5 h-3.5" />
      </a>
    );
  if (it.chapter)
    return (
      <a href={href('history', it.chapter)} className="inline-flex items-center gap-1 text-sm text-amber-400 hover:underline ml-6 mt-1">
        {S.chapter}: {it.chapterTitle} <ArrowRight className="w-3.5 h-3.5" />
      </a>
    );
  return null;
};

const Ring: React.FC<{ pct: number }> = ({ pct }) => (
  <svg viewBox="0 0 80 80" className="w-24 h-24 shrink-0">
    <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" className="text-stone-800" strokeWidth="8" />
    <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" className="text-amber-500" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(pct / 100) * 213.6} 213.6`} transform="rotate(-90 40 40)" />
    <text x="40" y="46" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor" className="text-stone-100">
      {pct}%
    </text>
  </svg>
);

export default QuizCenter;
