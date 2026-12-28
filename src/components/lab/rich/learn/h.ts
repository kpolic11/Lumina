import type { Hook, Predict, Mission, RichLesson } from '../types';
import { MEDIA, type MediaKey } from '../../../../data/media';

/** Compact builders for the lesson moves (see, guess, depth, go out). */
export const hook = (year: string, title: string, text: string, media?: MediaKey, alt?: string): Hook => ({
  year,
  title,
  text,
  ...(media ? { img: MEDIA[media].url, imgAlt: alt ?? title, credit: MEDIA[media].credit } : {}),
});
export const guess = (q: string, options: string[], answer: number, reveal: string): Predict => ({ q, options, answer, reveal });
export const go = (title: string, phone: string, camera: string, ...checks: [string, string][]): Mission => ({ title, phone, camera, checks });
export type Learn = Record<string, RichLesson>;
