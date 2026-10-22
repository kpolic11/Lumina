import React, { useState } from 'react';
import { MASTERCLASS_TIPS, MasterclassTip } from '../data/photographyContent';
import { Sun, Sliders, Grid3X3, Smartphone, CheckSquare, BookOpen, Printer, Heart, ChevronDown, Sparkles } from 'lucide-react';

interface MasterclassTipsProps {
  onOpenSimulator?: () => void;
  onOpenComposition?: () => void;
}

export const MasterclassTips: React.FC<MasterclassTipsProps> = ({
  onOpenSimulator,
  onOpenComposition,
}) => {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [completedChallenges, setCompletedChallenges] = useState<Record<number, boolean>>({});

  const toggleChallenge = (id: number) => {
    setCompletedChallenges((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getTipIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className="w-5 h-5 text-amber-400" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-cyan-400" />;
      case 'Grid3X3': return <Grid3X3 className="w-5 h-5 text-emerald-400" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-purple-400" />;
      case 'CheckSquare': return <CheckSquare className="w-5 h-5 text-pink-400" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-blue-400" />;
      case 'Printer': return <Printer className="w-5 h-5 text-amber-500" />;
      case 'Heart': return <Heart className="w-5 h-5 text-rose-400" />;
      default: return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 md:p-8 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            Πρακτικός Οδηγός
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-stone-100 mt-1">
            8 Χρυσές Συμβουλές για Κάθε Νέο Φωτογράφο
          </h3>
          <p className="text-sm text-stone-400">
            Πώς να ξεχωρίσεις στην εποχή όπου όλοι τραβούν εκατοντάδες φωτογραφίες καθημερινά.
          </p>
        </div>
      </div>

      {/* Accordion / Cards list */}
      <div className="mt-6 space-y-3">
        {MASTERCLASS_TIPS.map((tip) => {
          const isExpanded = expandedId === tip.id;
          const isDone = completedChallenges[tip.id];

          return (
            <div
              key={tip.id}
              className={`rounded-2xl border transition-all ${
                isExpanded
                  ? 'bg-stone-950 border-amber-500/60 shadow-lg'
                  : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
              }`}
            >
              {/* Collapsed Header Bar */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : tip.id)}
                className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0">
                    {getTipIcon(tip.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm md:text-base font-semibold text-stone-100">
                      {tip.greekTitle}
                    </h4>
                    <p className="text-xs text-stone-400 line-clamp-1 mt-0.5">
                      {tip.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {isDone && (
                    <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded hidden sm:inline">
                      ✓ Ολοκληρώθηκε
                    </span>
                  )}
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Expanded Body Content */}
              {isExpanded && (
                <div className="px-4 pb-5 md:px-5 md:pb-6 pt-1 border-t border-stone-800/80 animate-in fade-in duration-200">
                  <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
                    {tip.description}
                  </p>

                  <div className="mt-4 p-3.5 rounded-xl bg-stone-900 border border-stone-800 text-xs">
                    <span className="text-amber-400 font-semibold block mb-1">
                      💡 Κανόνας-Κλειδί:
                    </span>
                    <span className="text-stone-300 font-mono text-[11px]">
                      {tip.keyRule}
                    </span>
                  </div>

                  {/* Practical Action Challenge & Simulator Link */}
                  <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-stone-800/60">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        id={`challenge-${tip.id}`}
                        checked={isDone || false}
                        onChange={() => toggleChallenge(tip.id)}
                        className="w-4 h-4 rounded bg-stone-800 border-stone-700 text-amber-500 focus:ring-0 cursor-pointer"
                      />
                      <label
                        htmlFor={`challenge-${tip.id}`}
                        className={`text-xs cursor-pointer select-none ${
                          isDone ? 'line-through text-stone-500' : 'text-stone-300'
                        }`}
                      >
                        <strong>Πρόκληση Εξάσκησης:</strong> {tip.practicalAction}
                      </label>
                    </div>

                    {/* Launch relevant simulator tool if applicable */}
                    {tip.simulatorType === 'exposure' && onOpenSimulator && (
                      <button
                        onClick={onOpenSimulator}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 shrink-0 transition-colors"
                      >
                        Άνοιγμα Προσομοιωτή Έκθεσης ➔
                      </button>
                    )}
                    {tip.simulatorType === 'composition' && onOpenComposition && (
                      <button
                        onClick={onOpenComposition}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40 shrink-0 transition-colors"
                      >
                        Άνοιγμα Εργαλείου Σύνθεσης ➔
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
