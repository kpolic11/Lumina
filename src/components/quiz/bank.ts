import type { Content, QuizQuestion, SchoolLevel } from '../../data';
import type { RichPack, Test } from '../lab/rich/types';

/** One question in the bank, wherever it came from. */
export type Item = {
  id: string;
  t: Test;
  area: 'school' | 'history';
  level?: SchoolLevel;
  module?: string;
  moduleTitle?: string;
  lesson?: string;
  lessonTitle?: string;
  chapter?: string;
  chapterTitle?: string;
};

const mc = (q: QuizQuestion): Test => ({ kind: 'mc', q: q.question, options: q.options, answer: q.correctIndex, why: q.explanation });

export function buildBank(content: Content, rich: RichPack): Item[] {
  const out: Item[] = [];
  const seen = new Set<string>();
  const add = (it: Item) => {
    const key = (it.t.q || '').trim().toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(it);
  };
  for (const m of content.modules) {
    for (const l of m.lessons) {
      const base = { area: 'school' as const, level: m.level, module: m.id, moduleTitle: m.title, lesson: l.id, lessonTitle: l.title };
      (l.check ?? []).forEach((q, i) => add({ ...base, id: `${l.id}#c${i}`, t: mc(q) }));
      const r = rich.lessons[l.id];
      (r?.tests ?? []).forEach((t, i) => add({ ...base, id: `${l.id}#t${i}`, t }));
      if (r?.predict) add({ ...base, id: `${l.id}#p`, t: { kind: 'mc', q: r.predict.q, options: r.predict.options, answer: r.predict.answer, why: r.predict.reveal } });
    }
    (rich.modules[m.id]?.final ?? []).forEach((t, i) => add({ area: 'school', level: m.level, module: m.id, moduleTitle: m.title, id: `${m.id}#f${i}`, t }));
  }
  for (const ch of content.chapters) (ch.quiz ?? []).forEach((q, i) => add({ area: 'history', chapter: ch.id, chapterTitle: ch.title, id: `${ch.id}#q${i}`, t: mc(q) }));
  content.quiz.forEach((q, i) => add({ area: 'history', id: `general#${i}`, t: mc(q) }));
  return out;
}

/** Shuffle (stable per call) and shuffle the options of multiple-choice questions too. */
export function shuffle<T>(a: T[]): T[] {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

export function shuffleOptions(t: Test): Test {
  if (t.kind !== 'mc') return t;
  // keep "all/none of the above" style options last
  const idx = t.options.map((_, i) => i);
  const order = shuffle(idx);
  return { ...t, options: order.map((i) => t.options[i]), answer: order.indexOf(t.answer) };
}

/* ───────────── progress, kept in this browser ───────────── */
const KEY = 'lumina.quiz.v1';
export type Stats = { q: Record<string, { ok: number; bad: number; last: number }>; best: Record<string, number>; badges: Record<string, number> };
export function readStats(): Stats {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '');
    return { q: s.q ?? {}, best: s.best ?? {}, badges: s.badges ?? {} };
  } catch {
    return { q: {}, best: {}, badges: {} };
  }
}
export function writeStats(s: Stats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode */
  }
}
