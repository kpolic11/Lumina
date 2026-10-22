import React, { useState } from 'react';
import { Grid3X3, Compass, Move, CheckCircle, Info, Sparkles } from 'lucide-react';

interface CompositionScenario {
  id: string;
  name: string;
  imageUrl: string;
  recommendedRule: 'thirds' | 'spiral' | 'lines';
  description: string;
  idealPoints: { x: number; y: number }[];
}

const SCENARIOS: CompositionScenario[] = [
  {
    id: 'street',
    name: 'Street Photography (Αποφασιστική Στιγμή)',
    imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    recommendedRule: 'thirds',
    description: 'Ο περαστικός τοποθετείται στο δεξί κατακόρυφο τρίτο, αφήνοντας χώρο μπροστά του προς την κατεύθυνση που κοιτάζει.',
    idealPoints: [{ x: 66.6, y: 33.3 }, { x: 66.6, y: 66.6 }],
  },
  {
    id: 'landscape',
    name: 'Παράκτιο Τοπίο & Ορίζοντας',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    recommendedRule: 'lines',
    description: 'Η ακτογραμμή λειτουργεί ως οδηγητική γραμμή που ταξιδεύει το μάτι από την κάτω γωνία προς τον μακρινό ήλιο.',
    idealPoints: [{ x: 33.3, y: 33.3 }, { x: 80, y: 40 }],
  },
  {
    id: 'architecture',
    name: 'Αρχιτεκτονική & Γεωμετρία',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    recommendedRule: 'spiral',
    description: 'Η κυκλική σκάλα ακολουθεί τη Χρυσή Σπείρα του Fibonacci, οδηγώντας το βλέμμα στο κέντρο της γεωμετρίας.',
    idealPoints: [{ x: 50, y: 50 }],
  },
  {
    id: 'portrait',
    name: 'Καλλιτεχνικό Πορτρέτο',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    recommendedRule: 'thirds',
    description: 'Τα μάτια του θέματος ευθυγραμμίζονται στην επάνω οριζόντια γραμμή των τρίτων, δημιουργώντας άμεση σύνδεση με τον θεατή.',
    idealPoints: [{ x: 33.3, y: 33.3 }, { x: 66.6, y: 33.3 }],
  },
];

export const CompositionTool: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<CompositionScenario>(SCENARIOS[0]);
  const [activeOverlay, setActiveOverlay] = useState<'thirds' | 'spiral' | 'lines' | 'none'>('thirds');
  const [userPoint, setUserPoint] = useState<{ x: number; y: number } | null>({ x: 66.6, y: 33.3 });

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setUserPoint({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  };

  // Evaluate user focal point closeness to ideal thirds
  const isNearSweetSpot = () => {
    if (!userPoint) return false;
    const sweetSpots = [
      { x: 33.3, y: 33.3 },
      { x: 66.6, y: 33.3 },
      { x: 33.3, y: 66.6 },
      { x: 66.6, y: 66.6 },
    ];
    return sweetSpots.some((spot) => {
      const dist = Math.hypot(spot.x - userPoint.x, spot.y - userPoint.y);
      return dist < 12;
    });
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 md:p-8 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            Σύνθεση & Κάδρο
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-stone-100 mt-1">
            Ο Κανόνας των Τρίτων & Οδηγητικές Γραμμές
          </h3>
          <p className="text-sm text-stone-400">
            Κάνε κλικ στο κάδρο για να τοποθετήσεις το θέμα σου και δες πώς αντιδρά η σύνθεση.
          </p>
        </div>

        {/* Overlay Mode Switchers */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveOverlay('thirds')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeOverlay === 'thirds'
                ? 'bg-cyan-500 text-stone-950 shadow-lg shadow-cyan-950 font-bold'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Κανόνας Τρίτων (3x3)
          </button>

          <button
            onClick={() => setActiveOverlay('spiral')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeOverlay === 'spiral'
                ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-950 font-bold'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Χρυσή Σπείρα (Fibonacci)
          </button>

          <button
            onClick={() => setActiveOverlay('lines')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeOverlay === 'lines'
                ? 'bg-emerald-500 text-stone-950 shadow-lg shadow-emerald-950 font-bold'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            Οδηγητικές Γραμμές
          </button>

          <button
            onClick={() => setActiveOverlay('none')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeOverlay === 'none'
                ? 'bg-stone-200 text-stone-900 font-bold'
                : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
            }`}
          >
            Καθαρό Κάδρο
          </button>
        </div>
      </div>

      {/* Scenario Tabs */}
      <div className="flex flex-wrap gap-2 mt-4">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            onClick={() => {
              setSelectedScenario(sc);
              setUserPoint(sc.idealPoints[0]);
              setActiveOverlay(sc.recommendedRule);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              selectedScenario.id === sc.id
                ? 'bg-stone-800 border-amber-500/60 text-amber-300 font-semibold shadow'
                : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            {sc.name}
          </button>
        ))}
      </div>

      {/* Viewport Frame with Interactive Overlays */}
      <div className="mt-5 relative w-full aspect-[16/10] bg-black rounded-2xl overflow-hidden border-2 border-stone-700 shadow-2xl cursor-crosshair group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-300"
          style={{ backgroundImage: `url('${selectedScenario.imageUrl}')` }}
          onClick={handleImageClick}
        />

        {/* RULE OF THIRDS GRID (3x3) */}
        {activeOverlay === 'thirds' && (
          <div className="absolute inset-0 pointer-events-none" onClick={handleImageClick}>
            {/* Horizontal lines */}
            <div className="absolute inset-x-0 top-1/3 h-px bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            {/* Vertical lines */}
            <div className="absolute inset-y-0 left-1/3 w-px bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />

            {/* 4 Sweet Spots (Power Points) */}
            {[
              { x: '33.33%', y: '33.33%' },
              { x: '66.66%', y: '33.33%' },
              { x: '33.33%', y: '66.66%' },
              { x: '66.66%', y: '66.66%' },
            ].map((pt, i) => (
              <div
                key={i}
                className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
                style={{ left: pt.x, top: pt.y }}
              >
                <div className="w-4 h-4 rounded-full border-2 border-cyan-400 bg-cyan-500/30 animate-ping" />
                <div className="absolute w-2 h-2 rounded-full bg-cyan-300" />
              </div>
            ))}
          </div>
        )}

        {/* GOLDEN SPIRAL OVERLAY */}
        {activeOverlay === 'spiral' && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 62.5"
            preserveAspectRatio="none"
          >
            <path
              d="M 100,62.5 A 38.2,38.2 0 0,1 61.8,24.3 A 23.6,23.6 0 0,1 85.4,0.7 A 14.6,14.6 0 0,1 100,15.3 A 9,9 0 0,1 91,24.3 A 5.6,5.6 0 0,1 85.4,18.7"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="0.8"
              strokeDasharray="2,1"
            />
          </svg>
        )}

        {/* LEADING LINES OVERLAY */}
        {activeOverlay === 'lines' && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 62.5"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="62.5" x2="60" y2="30" stroke="#10b981" strokeWidth="0.8" strokeDasharray="2,1" />
            <line x1="100" y1="62.5" x2="60" y2="30" stroke="#10b981" strokeWidth="0.8" strokeDasharray="2,1" />
            <circle cx="60" cy="30" r="3" fill="none" stroke="#10b981" strokeWidth="0.8" />
          </svg>
        )}

        {/* User Focal Point Marker */}
        {userPoint && (
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
            style={{ left: `${userPoint.x}%`, top: `${userPoint.y}%` }}
          >
            <div className="w-8 h-8 rounded-full border-2 border-amber-400 bg-amber-500/20 flex items-center justify-center shadow-lg">
              <div className="w-2 h-2 rounded-full bg-amber-300" />
            </div>
            <span className="text-[10px] font-mono font-bold bg-stone-950/80 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/40 mt-1 shadow">
              Θέμα ({userPoint.x}%, {userPoint.y}%)
            </span>
          </div>
        )}

        {/* Subtle Hint Overlay */}
        <div className="absolute bottom-3 left-3 bg-stone-950/80 backdrop-blur-sm px-3 py-1 rounded-lg text-xs text-stone-300 border border-stone-800 pointer-events-none">
          Κάνε κλικ οπουδήποτε για να αλλάξεις τη θέση του θέματος
        </div>
      </div>

      {/* Feedback Banner */}
      <div className="mt-4 p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-stone-300 leading-relaxed">
          <p className="font-semibold text-stone-100 text-sm mb-1">
            {selectedScenario.description}
          </p>
          {userPoint && (
            <p className="mt-1">
              {isNearSweetSpot() ? (
                <span className="text-emerald-400 font-semibold">
                  ✓ Εξαιρετική τοποθέτηση! Το θέμα βρίσκεται κοντά σε μία από τις 4 «Χρυσές Τομές» των τρίτων. Το κάδρο είναι δυναμικό και φυσικό.
                </span>
              ) : (
                <span className="text-stone-400">
                  💡 Δοκίμασε να μετακινήσεις το θέμα πιο κοντά στις γραμμές των τρίτων αντί για το απόλυτο κέντρο.
                </span>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
