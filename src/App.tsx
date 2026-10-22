/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { CHAPTERS, Chapter } from './data/photographyContent';
import { AudioNarrationBar } from './components/AudioNarrationBar';
import { ExposureSimulator } from './components/ExposureSimulator';
import { CompositionTool } from './components/CompositionTool';
import { CameraObscuraVisualizer } from './components/CameraObscuraVisualizer';
import { TimelineView } from './components/TimelineView';
import { PioneersGallery } from './components/PioneersGallery';
import { MasterclassTips } from './components/MasterclassTips';
import { QuizReview } from './components/QuizReview';
import { Navbar } from './components/Navbar';
import {
  BookOpen,
  Volume2,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Quote,
  Sliders,
  Grid3X3,
  Award,
  Heart,
  ArrowUp,
  Share2,
  FileDown,
  Loader2,
  Check,
} from 'lucide-react';
import { generateChapterPdf } from './utils/generateChapterPdf';

export default function App() {
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('story');
  const [showFloatingAudio, setShowFloatingAudio] = useState<boolean>(true);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [pdfStatusMessage, setPdfStatusMessage] = useState<string>('');

  const simulatorRef = useRef<HTMLDivElement>(null);
  const compositionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const pioneersRef = useRef<HTMLDivElement>(null);
  const tipsRef = useRef<HTMLDivElement>(null);
  const quizRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  const currentChapter = CHAPTERS[currentChapterIndex];

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'story') {
      storyRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'simulator') {
      simulatorRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'composition') {
      compositionRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'timeline') {
      timelineRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'pioneers') {
      pioneersRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'masterclass') {
      tipsRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'quiz') {
      quizRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'intro') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const nextChapter = () => {
    if (currentChapterIndex < CHAPTERS.length - 1) {
      setCurrentChapterIndex(currentChapterIndex + 1);
      storyRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const prevChapter = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex(currentChapterIndex - 1);
      storyRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatusMessage('Προετοιμασία PDF...');
    try {
      await generateChapterPdf({
        chapter: currentChapter,
        onProgress: (status) => setPdfStatusMessage(status),
      });
      setPdfStatusMessage('Ολοκληρώθηκε!');
      setTimeout(() => setPdfStatusMessage(''), 2500);
    } catch (err) {
      console.error('Error generating PDF:', err);
      setPdfStatusMessage('Σφάλμα δημιουργίας PDF');
      setTimeout(() => setPdfStatusMessage(''), 3000);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onPlayTTS={() => setShowFloatingAudio(true)}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-stone-800 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-900 via-stone-950 to-black">
        {/* Decorative Light Rays effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ιστορικό Ντοκιμαντέρ & Διαδραστικός Οδηγός Τεχνικής</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-stone-100 leading-[1.1]">
            Φως & Σκιά
          </h1>
          <p className="text-xl sm:text-2xl font-serif-reading italic text-amber-400 mt-2">
            Η Ιστορία και η Τέχνη της Φωτογραφίας
          </p>

          <p className="mt-6 text-base sm:text-lg text-stone-300 max-w-3xl mx-auto leading-relaxed">
            Κάθε μέρα τραβάμε εκατοντάδες φωτογραφίες χωρίς να το σκεφτούμε. Κι όμως, πριν από διακόσια χρόνια, το να κρατήσεις μια εικόνα του κόσμου ήταν κάτι σαν μαγεία. Ταξίδεψε από τον σκοτεινό θάλαμο μέχρι το κινητό στην τσέπη σου, γνώρισε τα μεγάλα ρεύματα και μάθε πώς να βλέπεις τον κόσμο μέσα από τον φακό.
          </p>

          {/* Quick CTA Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => handleNavigate('story')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-xl shadow-amber-950/40 flex items-center gap-2 transition-all active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Έναρξη Ταξιδιού (8 Κεφάλαια)</span>
            </button>

            <button
              onClick={() => handleNavigate('simulator')}
              className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Προσομοιωτής Έκθεσης</span>
            </button>

            <button
              onClick={() => handleNavigate('masterclass')}
              className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>8 Χρυσές Συμβουλές</span>
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
        {/* FLOATING / STICKY AUDIO NARRATION BAR (Gemini TTS) */}
        {showFloatingAudio && (
          <div className="sticky top-20 z-30 mb-8 transition-all">
            <AudioNarrationBar
              currentChapter={currentChapter}
              onChapterSelect={(id) => {
                const idx = CHAPTERS.findIndex((c) => c.id === id);
                if (idx !== -1) setCurrentChapterIndex(idx);
              }}
              onClose={() => setShowFloatingAudio(false)}
            />
          </div>
        )}

        {/* CHAPTERS NAVIGATION CAROUSEL / SELECTOR */}
        <div ref={storyRef} className="scroll-mt-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Επιλογή Κεφαλαίου
            </h2>
            <span className="text-xs font-mono text-amber-400">
              Κεφάλαιο {currentChapterIndex + 1} από {CHAPTERS.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 pb-2">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => setCurrentChapterIndex(idx)}
                className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between h-24 ${
                  currentChapterIndex === idx
                    ? 'bg-amber-950/40 border-amber-500 shadow-md shadow-amber-950/50 ring-1 ring-amber-500/50'
                    : 'bg-stone-900/60 border-stone-800/80 hover:bg-stone-900 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-amber-400">
                    0{ch.number}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-stone-500">
                    {ch.id === 'masterclass-guide' ? 'Guide' : 'History'}
                  </span>
                </div>
                <span className="text-xs font-medium text-stone-200 line-clamp-2 leading-tight">
                  {ch.title.split(':')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ACTIVE CHAPTER READER ARTICLE */}
        <article className="mt-8 bg-stone-900/80 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
          {/* Chapter Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-800">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full">
                Κεφάλαιο {currentChapter.number}
              </span>
              <span className="text-xs font-mono text-stone-400">
                {currentChapter.era}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevChapter}
                disabled={currentChapterIndex === 0}
                className="p-2 rounded-lg bg-stone-800 text-stone-300 hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                title="Προηγούμενο Κεφάλαιο"
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextChapter}
                disabled={currentChapterIndex === CHAPTERS.length - 1}
                className="p-2 rounded-lg bg-stone-800 text-stone-300 hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                title="Επόμενο Κεφάλαιο"
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chapter Titles */}
          <div className="mt-6">
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-stone-100">
              {currentChapter.title}
            </h2>
            <p className="text-base sm:text-lg font-serif-reading italic text-amber-400/90 mt-1">
              {currentChapter.subtitle}
            </p>
          </div>

          {/* Featured Image */}
          <div className="mt-6 rounded-2xl overflow-hidden border border-stone-800 shadow-xl bg-stone-950">
            <div className="relative aspect-[16/9] max-h-[460px] overflow-hidden">
              <img
                src={currentChapter.imageUrl}
                alt={currentChapter.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
            </div>
            <p className="p-3 text-xs text-stone-400 italic text-center bg-stone-950/90">
              {currentChapter.imageCaption}
            </p>
          </div>

          {/* Embedded Interactive Visualizer for Chapter 1 */}
          {currentChapter.id === 'camera-obscura' && (
            <div className="my-8">
              <CameraObscuraVisualizer />
            </div>
          )}

          {/* Chapter Narrative Text */}
          <div className="mt-8 space-y-5 text-stone-200 text-base sm:text-lg font-serif-reading leading-relaxed">
            {currentChapter.fullText.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className={pIdx === 0 ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-amber-400 first-letter:leading-none' : ''}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Chapter Quote Callout */}
          {currentChapter.keyQuote && (
            <div className="my-8 p-6 rounded-2xl bg-stone-950/90 border-l-4 border-amber-500 shadow-md">
              <Quote className="w-6 h-6 text-amber-400 mb-2 opacity-80" />
              <blockquote className="text-base sm:text-lg font-serif-reading italic text-stone-200">
                «{currentChapter.keyQuote.text}»
              </blockquote>
              <div className="text-xs font-semibold text-amber-400 mt-3 font-mono">
                — {currentChapter.keyQuote.author}
              </div>
            </div>
          )}

          {/* Concepts & Historical Figures Badges */}
          <div className="mt-8 pt-6 border-t border-stone-800 flex flex-wrap gap-4 justify-between items-center text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-stone-400 font-semibold mr-1">Έννοιες:</span>
              {currentChapter.keyConcepts.map((concept, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 font-medium"
                >
                  {concept}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-stone-400 font-semibold mr-1">Πρόσωπα:</span>
              {currentChapter.historicalFigures.map((fig, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-800/40 text-amber-300 font-medium"
                >
                  {fig}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Pagination Buttons */}
          <div className="mt-8 pt-6 border-t border-stone-800 flex items-center justify-between">
            <button
              onClick={prevChapter}
              disabled={currentChapterIndex === 0}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-800 text-stone-300 hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Προηγούμενο</span>
            </button>

            <span className="text-xs font-mono text-stone-400">
              {currentChapterIndex + 1} / {CHAPTERS.length}
            </span>

            <button
              onClick={nextChapter}
              disabled={currentChapterIndex === CHAPTERS.length - 1}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-stone-950 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5 font-bold shadow"
            >
              <span>Επόμενο</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* SECTION: EXPOSURE TRIANGLE SIMULATOR */}
        <section ref={simulatorRef} className="mt-16 scroll-mt-24">
          <ExposureSimulator />
        </section>

        {/* SECTION: COMPOSITION TOOL */}
        <section ref={compositionRef} className="mt-16 scroll-mt-24">
          <CompositionTool />
        </section>

        {/* SECTION: MASTERCLASS 8 TIPS */}
        <section ref={tipsRef} className="mt-16 scroll-mt-24">
          <MasterclassTips
            onOpenSimulator={() => simulatorRef.current?.scrollIntoView({ behavior: 'smooth' })}
            onOpenComposition={() => compositionRef.current?.scrollIntoView({ behavior: 'smooth' })}
          />
        </section>

        {/* SECTION: TIMELINE 1826 - 2026 */}
        <section ref={timelineRef} className="mt-16 scroll-mt-24">
          <TimelineView />
        </section>

        {/* SECTION: PIONEERS GALLERY */}
        <section ref={pioneersRef} className="mt-16 scroll-mt-24">
          <PioneersGallery />
        </section>

        {/* SECTION: KNOWLEDGE QUIZ */}
        <section ref={quizRef} className="mt-16 scroll-mt-24">
          <QuizReview />
        </section>
      </main>

      {/* FOOTER & EPILOGUE */}
      <footer className="mt-20 border-t border-stone-800 bg-stone-950 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto mb-4">
            <Heart className="w-6 h-6 text-amber-400" />
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-stone-100">
            «Τώρα είναι η σειρά σου. Βγες έξω και φωτογράφισε.»
          </h3>

          <p className="mt-4 text-sm sm:text-base font-serif-reading italic text-stone-300 leading-relaxed max-w-2xl mx-auto">
            Από ένα σκοτεινό δωμάτιο με μια τρύπα στον τοίχο, μέχρι την κάμερα στην τσέπη σου, η φωτογραφία ταξίδεψε σχεδόν διακόσια χρόνια. Πέρασε από μεταλλικές πλάκες, γυάλινα αρνητικά, φιλμ και αισθητήρες. Η τεχνολογία άλλαξε ξανά και ξανά. Το βασικό όμως έμεινε το ίδιο: ένα μάτι που κοιτάζει τον κόσμο με προσοχή, και μια καρδιά που θέλει να κρατήσει κάτι από αυτόν.
          </p>

          <div className="mt-8 pt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
            <span>Lumina: Η Ιστορία & Τέχνη της Φωτογραφίας • 1826–2026</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-stone-400 hover:text-amber-400 transition-colors"
            >
              <span>Επιστροφή στην κορυφή</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
