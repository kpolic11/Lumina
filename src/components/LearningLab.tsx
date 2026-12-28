import React, { useEffect, useMemo, useState } from 'react';
import {
  FlaskConical, Sun, Grid3X3, CheckCircle2, Circle, ChevronLeft, ChevronRight, Lightbulb, Target, Smartphone, ListChecks, MapPin,
  Aperture, Focus, Gauge, Shapes, ScanSearch, SlidersHorizontal, Eye, Palette, BookOpen, Camera, Cpu, RectangleHorizontal, Crosshair,
  Timer, Zap, Pipette, WandSparkles, Layers, Moon, Lamp, Users, Brush, FolderTree, Printer, Briefcase, Wrench, Sparkles, Trophy, ArrowRight, ArrowLeft,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lesson, LessonModule, ModuleKind, SchoolLevel } from '../data/types';
import type { Module } from '../data';
import { getEncyclopedia } from '../data/encyclopedia';
import { href, navigate } from '../router';
import { LessonDiagram, HAS_DIAGRAM } from './lab/LessonDiagram';
import {
  StopsWidget, EquivalentWidget, HistogramWidget, MeteringWidget, WhiteBalanceWidget, ModesWidget, DofWidget, FocalWidget, LightDirWidget,
} from './lab/LabWidgets';
import { NoiseWidget, DiffractionWidget, InverseSquareWidget, AspectWidget, ColorWheelWidget } from './lab/LabWidgets2';
import { QuizReview } from './QuizReview';
import { PlacementTest } from './lab/PlacementTest';
import { useNarration } from '../narration';
import { LessonPlayer } from './lab/rich/LessonPlayer';
import { ModuleRecall, ModuleEnd, checksToTests } from './lab/rich/ModuleParts';
import { getRich } from './lab/rich/data';
import { useCards, enrollLesson } from './lab/rich/Review';
import { SchoolOverview } from './lab/school/SchoolOverview';
import { moduleImg } from './lab/school/art';

const STORE = 'lumina.lab.learned';

const STORE_CANDO = 'lumina.lab.cando';
const capFirst = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function readJSON(key: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function writeJSON(key: string, v: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* ignore */
  }
}

const WIDGETS: Record<NonNullable<Lesson['widget']>, React.FC<{ lessonId?: string }>> = {
  dof: DofWidget,
  focal: FocalWidget,
  lightdir: LightDirWidget,
  stops: StopsWidget,
  equivalent: EquivalentWidget,
  histogram: HistogramWidget,
  metering: MeteringWidget,
  whitebalance: WhiteBalanceWidget,
  modes: ModesWidget,
  noise: NoiseWidget,
  diffraction: DiffractionWidget,
  inverse: InverseSquareWidget,
  aspect: AspectWidget,
  colorwheel: ColorWheelWidget,
};

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  Sun, Aperture, Grid3X3, Eye, Focus, Gauge, Shapes, ScanSearch, Palette, SlidersHorizontal, BookOpen, Camera, Cpu, RectangleHorizontal,
  Crosshair, Timer, Zap, Pipette, WandSparkles, Layers, Moon, Lamp, Users, Brush, FolderTree, Printer, Briefcase, Wrench, Sparkles,
};

const KIND_STYLE: Record<ModuleKind, { on: string; off: string; dot: string }> = {
  tech: { on: 'bg-stone-100 text-stone-950 border-stone-100', off: 'border-stone-700 hover:border-stone-400', dot: 'bg-amber-400' },
  eye: { on: 'bg-stone-100 text-stone-950 border-stone-100', off: 'border-stone-700 hover:border-stone-400', dot: 'bg-purple-400' },
  practice: { on: 'bg-stone-100 text-stone-950 border-stone-100', off: 'border-stone-700 hover:border-stone-400', dot: 'bg-emerald-400' },
  pro: { on: 'bg-stone-100 text-stone-950 border-stone-100', off: 'border-stone-700 hover:border-stone-400', dot: 'bg-sky-400' },
};

interface LearningLabProps {
  moduleId?: string;
  lessonId?: string;
  onOpenSimulator?: () => void;
  onOpenComposition?: () => void;
}

export const LearningLab: React.FC<LearningLabProps> = ({ moduleId, lessonId, onOpenSimulator, onOpenComposition }) => {
  const { ui, content, lang } = useLanguage();
  const L = ui.lab;
  const S = ui.school;
  const enc = useMemo(() => getEncyclopedia(lang), [lang]);
  const modules = content.modules;
  const modById = useMemo(() => Object.fromEntries(modules.map((m) => [m.id, m])) as Record<string, Module>, [modules]);

  const initialModule = (moduleId && modById[moduleId] ? moduleId : modules[0]?.id) as LessonModule;
  const [track, setTrack] = useState<LessonModule>(initialModule);
  const mod = modById[track] ?? modules[0];
  const lessons = mod?.lessons ?? [];
  const [idx, setIdx] = useState(() => Math.max(0, lessons.findIndex((l) => l.id === lessonId)));
  const [level, setLevel] = useState<SchoolLevel>(mod?.level ?? 1);
  const [learned, setLearned] = useState<Record<string, boolean>>(() => readJSON(STORE));
  const [cando, setCando] = useState<Record<string, boolean>>(() => readJSON(STORE_CANDO));

  // Follow external links (#/school/<module>/<lesson>)
  useEffect(() => {
    if (moduleId && modById[moduleId]) {
      setTrack(moduleId as LessonModule);
      setLevel(modById[moduleId].level);
      const ls = modById[moduleId].lessons;
      const i = lessonId ? ls.findIndex((l) => l.id === lessonId) : ls.findIndex((l) => !readJSON(STORE)[l.id]);
      setIdx(Math.max(0, i));
      requestAnimationFrame(() => (lessonId ? document.getElementById('lab-lesson')?.scrollIntoView({ block: 'start' }) : window.scrollTo({ top: 0 })));
    } else window.scrollTo({ top: 0 });
  }, [moduleId, lessonId, modById]);

  const cards = useCards();
  useEffect(() => writeJSON(STORE, learned), [learned]);
  // Every finished lesson feeds the review deck (enroll skips cards already in it)
  useEffect(() => {
    Object.keys(learned).forEach((id) => learned[id] && enrollLesson(cards, id));
  }, [learned, cards]);
  useEffect(() => writeJSON(STORE_CANDO, cando), [cando]);

  const lesson = lessons[Math.min(idx, lessons.length - 1)];

  // Keep the address bar shareable without re-rendering the page
  useEffect(() => {
    if (!lesson || !moduleId) return;
    const to = href('school', track, lesson.id);
    if (window.location.hash !== to) {
      try {
        window.history.replaceState(null, '', to);
      } catch {
        /* ignore */
      }
    }
  }, [track, lesson, moduleId]);

  useNarration(
    lesson
      ? {
          id: 'lesson-' + lesson.id,
          title: lesson.title,
          subtitle: lesson.tagline,
          sections: [
            ...(lesson.quick ? [{ heading: S.quick, paragraphs: [lesson.quick] }] : []),
            { paragraphs: lesson.body },
            ...(lesson.bullets?.length ? [{ paragraphs: lesson.bullets }] : []),
            ...(lesson.mistakes?.length ? [{ heading: S.mistakes, paragraphs: lesson.mistakes }] : []),
            ...(lesson.phone ? [{ heading: S.phone, paragraphs: [lesson.phone] }] : []),
            { heading: L.keyIdea, paragraphs: [lesson.keyIdea] },
            { heading: L.tryIt, paragraphs: [lesson.tryIt] },
            ...(lesson.challenge ? [{ heading: S.challenge, paragraphs: [lesson.challenge] }] : []),
          ],
        }
      : null
  );

  if (!mod || !lesson) return null;
  const Widget = lesson.widget ? WIDGETS[lesson.widget] : null;
  const richMod = getRich(lang).modules[mod.id] ?? {};
  const recallItems: [string, string][] =
    richMod.recall ??
    (modById[mod.id].requires ?? [])
      .flatMap((r) => modById[r]?.lessons ?? [])
      .flatMap((l) => l.check ?? [])
      .slice(0, 3)
      .map((q) => [q.question, q.options[q.correctIndex]] as [string, string]);
  const finalTests = richMod.final ?? checksToTests(lessons.flatMap((l) => l.check ?? []).slice(0, 10));
  const doneCount = lessons.filter((l) => learned[l.id]).length;
  const levelMods = modules.filter((m) => m.level === level);
  const levelText = content.levels[level];
  const orderedIdx = modules.findIndex((m) => m.id === mod.id);
  const nextMod = modules[orderedIdx + 1];
  const levelCount = (lv: SchoolLevel) => {
    const ls = modules.filter((m) => m.level === lv).flatMap((m) => m.lessons);
    return [ls.filter((l) => learned[l.id]).length, ls.length] as const;
  };

  const go = (i: number) => {
    setIdx(i);
    document.getElementById('lab-lesson')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const openModule = (id: LessonModule, scroll = false) => {
    setTrack(id);
    setLevel(modById[id].level);
    setIdx(0);
    if (scroll) requestAnimationFrame(() => document.getElementById('lab-modules')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const openLevel = (lv: SchoolLevel) => {
    setLevel(lv);
    const first = modules.find((m) => m.level === lv);
    if (first) openModule(first.id);
  };

  if (!moduleId || !modById[moduleId])
    return (
      <SchoolOverview
        modules={modules}
        levels={content.levels}
        learned={learned}
        cando={cando}
        setCando={setCando}
        level={level}
        setLevel={setLevel}
      />
    );

  const back = lang === 'en' ? 'All modules' : 'Όλες οι ενότητες';
  return (
    <div className="pt-2">
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-400">
        <button onClick={() => navigate(href('school'))} className="inline-flex items-center gap-1.5 font-medium text-stone-200 hover:text-amber-300">
          <ArrowLeft className="w-4 h-4" />
          {back}
        </button>
        <span aria-hidden="true">·</span>
        <span>
          {S.level(mod.level)} · {content.levels[mod.level].name}
        </span>
      </nav>

      {/* Module banner */}
      <header className="mt-4 relative overflow-hidden rounded-2xl bg-black min-h-[200px] sm:min-h-[240px] flex items-end">
        <img src={moduleImg(mod.id, 1600)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />
        <div className="relative p-5 sm:p-7 text-white max-w-3xl">
          <h3 className="text-3xl sm:text-4xl font-display font-bold leading-tight">{mod.title}</h3>
          <p className="mt-2 text-white/85">{mod.desc}</p>
          <div className="mt-4 flex items-center gap-3 text-sm text-white/80">
            <div className="w-40 h-1 rounded-full bg-white/25 overflow-hidden">
              <div className="h-full bg-white" style={{ width: `${(doneCount / lessons.length) * 100}%` }} />
            </div>
            <span className="tabular-nums">{L.learned(doneCount, lessons.length)}</span>
          </div>
          {mod.requires && mod.requires.filter((r) => modById[r]).length > 0 && (
            <p className="mt-3 text-xs text-white/70 flex flex-wrap items-center gap-1.5">
              <span>{S.requires}</span>
              {mod.requires
                .filter((r) => modById[r])
                .map((r) => (
                  <button key={r} onClick={() => navigate(href('school', r))} className="underline decoration-white/40 underline-offset-4 hover:decoration-white text-white/90">
                    {modById[r].title}
                    {modById[r].lessons.every((l) => learned[l.id]) ? ' ✓' : ''}
                  </button>
                ))}
            </p>
          )}
        </div>
      </header>

      <div className="mt-4 max-w-3xl">
        {(mod.checklist || mod.fieldwork) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {mod.checklist && (
              <details className="border-t border-stone-800 pt-3">
                <summary className="cursor-pointer text-sm font-semibold text-stone-100 flex items-center gap-2">
                  <ListChecks className="w-4 h-4 shrink-0" />
                  {mod.checklist.title}
                </summary>
                <ol className="mt-3 space-y-2 text-sm">
                  {mod.checklist.items.map(([q, a], i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono text-amber-400 shrink-0">{i + 1}.</span>
                      <span>
                        <strong className="text-stone-100">{q}</strong> <span className="text-stone-400">{a}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            {mod.fieldwork && (
              <details className="border-t border-stone-800 pt-3">
                <summary className="cursor-pointer text-sm font-semibold text-stone-100 flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  {mod.fieldwork.title}
                </summary>
                <p className="mt-3 text-sm text-stone-400">{mod.fieldwork.intro}</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {mod.fieldwork.items.map(([t, d], i) => (
                    <li key={i}>
                      <strong className="text-stone-100">{t}</strong> <span className="text-stone-400">· {d}</span>
                    </li>
                  ))}
                </ul>
                {mod.fieldwork.share && <p className="mt-3 text-xs italic text-stone-400">{mod.fieldwork.share}</p>}
              </details>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6 lg:gap-10">
        {/* Lesson path */}
        <aside className="min-w-0">
          <ol className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-24">
            {lessons.map((l, i) => {
              const on = i === idx;
              const done = !!learned[l.id];
              return (
                <li key={l.id} className="shrink-0 lg:shrink relative">
                  {i < lessons.length - 1 && <span className="hidden lg:block absolute left-[15px] top-9 bottom-0 w-px bg-stone-800" aria-hidden="true" />}
                  <button
                    onClick={() => go(i)}
                    className={`w-full text-left flex items-center lg:items-start gap-3 rounded-xl px-2 py-2 lg:pb-4 transition-colors ${on ? 'bg-stone-900 lg:bg-transparent' : 'hover:bg-stone-900/60'}`}
                  >
                    <span
                      className={`relative z-10 w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold tabular-nums border ${
                        on ? 'bg-stone-100 text-stone-950 border-stone-100' : done ? 'bg-amber-400 text-white border-amber-400' : 'bg-stone-950 text-stone-400 border-stone-700'
                      }`}
                    >
                      {done && !on ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </span>
                    <span className={`text-[13px] leading-snug lg:pt-1.5 whitespace-nowrap lg:whitespace-normal ${on ? 'text-stone-100 font-semibold' : 'text-stone-400'}`}>{l.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        <div className="min-w-0 rounded-2xl border border-stone-800 bg-stone-900 p-4 sm:p-6">
        <article id="lab-lesson" className="scroll-mt-28 min-w-0">
          <p className="text-xs font-mono text-amber-400">{L.lessonOf(idx + 1, lessons.length)}</p>
          <h4 className="text-2xl md:text-[2rem] leading-tight font-display font-bold text-stone-100 mt-1">{lesson.title}</h4>
          <p className="text-base text-stone-400 mt-1">{lesson.tagline}</p>

          {idx === 0 && <ModuleRecall items={recallItems} />}
          <LessonPlayer
            lesson={lesson}
            Widget={Widget}
            extras={
              <>{lesson.see && lesson.see.filter((id) => enc.byId[id]).length > 0 && (
            <p className="mt-4 text-xs text-stone-400 flex flex-wrap items-center gap-1.5">
              <span>{S.seeAlso}</span>
              {lesson.see
                .filter((id) => enc.byId[id])
                .map((id) => (
                  <a key={id} href={href('encyclopedia', 'p', id)} className="px-2 py-0.5 rounded-md bg-stone-950 border border-stone-800 hover:border-amber-500/50 text-stone-300 hover:text-amber-300">
                    {enc.byId[id].name}
                  </a>
                ))}
            </p>
          )}</>
            }
          />
          <div className="mt-6 pt-5 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm text-stone-300 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-4 h-4 accent-stone-700"
                checked={!!learned[lesson.id]}
                onChange={() => setLearned((p) => ({ ...p, [lesson.id]: !p[lesson.id] }))}
              />
              {L.done}
            </label>
            <div className="flex items-center gap-2">
              {(track === 'exposure' || track === 'metering' || track === 'focus-dof') && onOpenSimulator && (
                <button onClick={onOpenSimulator} className="text-sm font-medium text-stone-300 underline decoration-stone-600 underline-offset-4 hover:decoration-amber-400">
                  {L.openSimulator}
                </button>
              )}
              {(track === 'comp-basics' || track === 'comp-advanced') && onOpenComposition && (
                <button onClick={onOpenComposition} className="text-sm font-medium text-stone-300 underline decoration-stone-600 underline-offset-4 hover:decoration-amber-400">
                  {L.openComposition}
                </button>
              )}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              onClick={() => go(idx - 1)}
              disabled={idx === 0}
              className="px-3 py-2 text-sm font-medium text-stone-400 hover:text-stone-100 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              {L.prev}
            </button>
            {idx < lessons.length - 1 ? (
              <button
                onClick={() => {
                  setLearned((p) => ({ ...p, [lesson.id]: true }));
                  go(idx + 1);
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold border border-stone-600 text-stone-100 hover:border-stone-300 flex items-center gap-1"
              >
                {L.next}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : nextMod ? (
              <button
                onClick={() => {
                  setLearned((p) => ({ ...p, [lesson.id]: true }));
                  navigate(href('school', nextMod.id));
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold border border-stone-600 text-stone-100 hover:border-stone-300 flex items-center gap-1 text-right"
              >
                {S.nextModule}: {nextMod.title}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                onClick={() => setLearned((p) => ({ ...p, [lesson.id]: true }))}
                className="px-4 py-2 rounded-xl text-sm font-semibold border border-stone-600 text-stone-100 hover:border-stone-300 flex items-center gap-1"
              >
                {L.done}
              </button>
            )}
          </div>
          {idx === lessons.length - 1 && <ModuleEnd moduleId={mod.id} lessons={lessons} missions={richMod.missions} final={finalTests} />}
        </article>
        </div>
      </div>
    </div>
  );
};
