import type { RichPack } from './types';
import { RICH_EL } from './data-el';
import { RICH_EN } from './data-en';
import { RICH2_EL } from './data2-el';
import { RICH2_EN } from './data2-en';
import { L1_EL } from './learn/l1-el';
import { L1_EN } from './learn/l1-en';
import { L2_EL } from './learn/l2-el';
import { L2_EN } from './learn/l2-en';
import { L3_EL } from './learn/l3-el';
import { L3_EN } from './learn/l3-en';
import { L4_EL } from './learn/l4-el';
import { L4_EN } from './learn/l4-en';

const pack = (...ls: RichPack['lessons'][]): RichPack => ({ lessons: Object.assign({}, ...ls), modules: {} });

const merge = (...packs: RichPack[]): RichPack => ({
  lessons: packs.reduce<RichPack['lessons']>((acc, p) => {
    for (const [id, l] of Object.entries(p.lessons)) acc[id] = { ...acc[id], ...l };
    return acc;
  }, {}),
  modules: Object.assign({}, ...packs.map((p) => p.modules)),
});

const PACKS: Record<string, RichPack> = { el: merge(RICH_EL, RICH2_EL, pack(L1_EL, L2_EL, L3_EL, L4_EL)), en: merge(RICH_EN, RICH2_EN, pack(L1_EN, L2_EN, L3_EN, L4_EN)) };
export const getRich = (lang: string): RichPack => PACKS[lang] ?? PACKS.el;
