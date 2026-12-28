import React, { useEffect, useMemo, useState } from 'react';
import { RotateCw, Check, Map as MapIcon } from 'lucide-react';
import type { Lesson } from '../../../data/types';
import type { Test } from './types';
import { useLanguage } from '../../../i18n/LanguageContext';
import { getRich } from './data';
import { TestView } from './Tests';
import { useRichStrings } from './strings';
import { readDeck, dueIds, grade, enroll, mastery, type Deck } from './srs';

export interface CardRef {
  lessonId: string;
  moduleId: string;
  test: Test;
}

/** Every question of every lesson, by card id: `<lesson>#t<i>` (rich tests) and `<lesson>#c<i>` (check questions). */
export function useCards(): Record<string, CardRef> {
  const { content, lang } = useLanguage();
  return useMemo(() => {
    const rich = getRich(lang).lessons;
    const out: Record<string, CardRef> = {};
    for (const m of content.modules)
      for (const l of m.lessons) {
        (rich[l.id]?.tests ?? []).forEach((t, i) => (out[`${l.id}#t${i}`] = { lessonId: l.id, moduleId: m.id, test: t }));
        (l.check ?? []).forEach(
          (q, i) => (out[`${l.id}#c${i}`] = { lessonId: l.id, moduleId: m.id, test: { kind: 'mc', q: q.question, options: q.options, answer: q.correctIndex, why: q.explanation } })
        );
      }
    return out;
  }, [content, lang]);
}

export const cardIdsOf = (cards: Record<string, CardRef>, lessonId: string) => Object.keys(cards).filter((k) => cards[k].lessonId === lessonId);

/** Put a finished lesson's questions into the review deck. */
export function enrollLesson(cards: Record<string, CardRef>, lessonId: string) {
  enroll(cardIdsOf(cards, lessonId));
}

export function useDeck(): Deck {
  const [d, setD] = useState<Deck>(readDeck);
  useEffect(() => {
    const on = () => setD(readDeck());
    window.addEventListener('lumina-srs', on);
    window.addEventListener('storage', on);
    return () => {
      window.removeEventListener('lumina-srs', on);
      window.removeEventListener('storage', on);
    };
  }, []);
  return d;
}

/** «Today's review»: up to 8 due questions, one at a time. */
export const DailyReview: React.FC = () => {
  const T = useRichStrings();
  const cards = useCards();
  const deck = useDeck();
  const due = useMemo(() => dueIds(deck).filter((id) => cards[id]), [deck, cards]);
  const [session, setSession] = useState<string[] | null>(null);
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [right, setRight] = useState(0);

  if (!session)
    return (
      <section className="border border-stone-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <p className="font-semibold text-stone-100 flex items-center gap-2">
            <RotateCw className="w-4 h-4 text-amber-400" />
            {T.reviewTitle}
            {due.length > 0 && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500">{due.length}</span>}
          </p>
          <p className="text-sm text-stone-400 mt-0.5">{due.length > 0 ? T.reviewSub(due.length) : T.reviewNone}</p>
        </div>
        {due.length > 0 && (
          <button
            onClick={() => {
              setSession(due);
              setI(0);
              setAnswered(false);
              setRight(0);
            }}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-600 shrink-0"
          >
            {T.reviewStart}
          </button>
        )}
      </section>
    );

  if (i >= session.length)
    return (
      <section className="border border-stone-800 rounded-xl p-4 sm:p-5">
        <p className="font-semibold text-stone-100 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-500" />
          {T.score(right, session.length)}
        </p>
        <p className="text-sm text-stone-400 mt-1">{T.reviewDone}</p>
        <button onClick={() => setSession(null)} className="mt-3 text-sm font-medium text-stone-300 underline underline-offset-4">
          OK
        </button>
      </section>
    );

  const id = session[i];
  const c = cards[id];
  return (
    <section className="border border-stone-800 rounded-xl p-4 sm:p-5">
      <div className="flex items-center gap-1 mb-3">
        {session.map((_, k) => (
          <span key={k} className={`h-1 flex-1 rounded-full ${k < i ? 'bg-stone-500' : k === i ? 'bg-amber-400' : 'bg-stone-800'}`} />
        ))}
      </div>
      <div key={id}>
        <TestView
          t={c.test}
          onDone={(ok) => {
            if (answered) return;
            setAnswered(true);
            grade(id, ok);
            if (ok) setRight((r) => r + 1);
          }}
        />
      </div>
      {answered && (
        <div className="mt-3 flex justify-end">
          <button
            onClick={() => {
              setI((x) => x + 1);
              setAnswered(false);
            }}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-600"
          >
            {T.next}
          </button>
        </div>
      )}
    </section>
  );
};

/** «Your map»: one row per module of a level, with its mastery level. */
export const SkillMap: React.FC<{ modules: { id: string; title: string; lessons: Lesson[] }[]; learned: Record<string, boolean>; onOpen: (id: string) => void; current?: string }> = ({
  modules,
  learned,
  onOpen,
  current,
}) => {
  const T = useRichStrings();
  const cards = useCards();
  const deck = useDeck();
  return (
    <section className="mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 flex items-center gap-1.5">
        <MapIcon className="w-3.5 h-3.5" />
        {T.mapTitle}
      </p>
      <p className="text-xs text-stone-500 mt-0.5">{T.mapSub}</p>
      <ul className="mt-3 grid sm:grid-cols-2 gap-x-8">
        {modules.map((m) => {
          const ids = m.lessons.flatMap((l) => cardIdsOf(cards, l.id));
          const all = m.lessons.length > 0 && m.lessons.every((l) => learned[l.id]);
          const any = m.lessons.some((l) => learned[l.id]);
          const lv = mastery(ids, all, any, deck);
          return (
            <li key={m.id}>
              <button
                onClick={() => onOpen(m.id)}
                className={`w-full flex items-center justify-between gap-3 py-2.5 border-b border-stone-800 text-left hover:bg-stone-900/60 ${current === m.id ? 'font-semibold' : ''}`}
              >
                <span className="text-sm text-stone-200 truncate">{m.title}</span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="flex gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((k) => (
                      <span key={k} className={`w-3 h-1.5 rounded-sm ${k <= lv ? 'bg-amber-400' : 'bg-stone-800'}`} />
                    ))}
                  </span>
                  <span className="text-[11px] text-stone-400 w-20 text-right">{T.mastery[lv]}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
