/**
 * Spaced repetition, kept only in this browser (localStorage).
 * Every question of a lesson is a card. A card starts in box 0 the day its lesson is finished;
 * a right answer moves it up a box (next review later), a wrong one sends it back to box 0.
 */
const KEY = 'lumina.srs.v1';
/** days until the next review, by box */
export const INTERVALS = [1, 3, 7, 21, 60];
const DAY = 86400000;

export interface Card {
  box: number;
  due: number; // ms timestamp (start of day)
  seen: number; // times reviewed
}
export type Deck = Record<string, Card>;

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export function readDeck(): Deck {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
function writeDeck(d: Deck) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(d));
    window.dispatchEvent(new Event('lumina-srs'));
  } catch {
    /* storage may be unavailable */
  }
}

/** Add a lesson's cards (ids) if they are not in the deck yet; first review tomorrow. */
export function enroll(ids: string[]) {
  const d = readDeck();
  let changed = false;
  const due = today() + INTERVALS[0] * DAY;
  for (const id of ids)
    if (!d[id]) {
      d[id] = { box: 0, due, seen: 0 };
      changed = true;
    }
  if (changed) writeDeck(d);
}

export function grade(id: string, ok: boolean) {
  const d = readDeck();
  const c = d[id] ?? { box: 0, due: today(), seen: 0 };
  const box = ok ? Math.min(INTERVALS.length - 1, c.box + 1) : 0;
  d[id] = { box, due: today() + INTERVALS[box] * DAY, seen: c.seen + 1 };
  writeDeck(d);
}

export function dueIds(d: Deck = readDeck(), max = 8): string[] {
  const t = today();
  return Object.entries(d)
    .filter(([, c]) => c.due <= t)
    .sort((a, b) => a[1].due - b[1].due || a[1].box - b[1].box)
    .slice(0, max)
    .map(([id]) => id);
}

/**
 * Mastery of a set of cards, 0–4:
 * 0 not started · 1 tried · 2 familiar · 3 proficient · 4 mastered.
 * Overdue cards (more than a week late) count one box lower: knowledge fades if it is not revisited.
 */
export function mastery(ids: string[], learnedAll: boolean, learnedAny: boolean, d: Deck = readDeck()): number {
  if (!learnedAny) return 0;
  const cards = ids.map((id) => d[id]).filter(Boolean) as Card[];
  if (!learnedAll || cards.length === 0) return 1;
  const t = today();
  const boxes = cards.map((c) => Math.max(0, c.box - (t - c.due > 7 * DAY ? 1 : 0)));
  const avg = boxes.reduce((a, b) => a + b, 0) / boxes.length;
  if (avg >= 3) return 4;
  if (avg >= 1.5) return 3;
  return 2;
}
