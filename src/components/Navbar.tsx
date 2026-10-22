import React from 'react';
import { Camera, Volume2, BookOpen, Sliders, Grid3X3, Clock, Users, HelpCircle, Download } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onPlayTTS: () => void;
  isAudioPlaying?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onPlayTTS,
  isAudioPlaying = false,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-stone-950/85 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('intro')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-stone-950 shadow-md group-hover:scale-105 transition-transform">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-extrabold text-base md:text-lg tracking-wider text-stone-100 flex items-center gap-1.5">
              LUMINA
              <span className="text-[10px] font-mono text-amber-400 font-normal px-1.5 py-0.2 rounded bg-amber-950/70 border border-amber-800/40">
                1826–2026
              </span>
            </span>
            <span className="text-[10px] text-stone-400 block -mt-1 tracking-tight">
              Η Ιστορία & Τέχνη της Φωτογραφίας
            </span>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-medium text-stone-400">
          <button
            onClick={() => onNavigate('story')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'story'
                ? 'bg-stone-800 text-stone-100 font-semibold'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Κεφάλαια
          </button>

          <button
            onClick={() => onNavigate('simulator')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'simulator'
                ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            Τρίγωνο Έκθεσης
          </button>

          <button
            onClick={() => onNavigate('composition')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'composition'
                ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5 text-cyan-400" />
            Σύνθεση
          </button>

          <button
            onClick={() => onNavigate('timeline')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'timeline'
                ? 'bg-stone-800 text-stone-100 font-semibold'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Χρονολόγιο
          </button>

          <button
            onClick={() => onNavigate('pioneers')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'pioneers'
                ? 'bg-stone-800 text-stone-100 font-semibold'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Πρωτοπόροι
          </button>

          <button
            onClick={() => onNavigate('masterclass')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'masterclass'
                ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            8 Συμβουλές
          </button>

          <button
            onClick={() => onNavigate('quiz')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSection === 'quiz'
                ? 'bg-stone-800 text-stone-100 font-semibold'
                : 'hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Κουίζ
          </button>
        </nav>

        {/* Right action: Download ZIP & Quick TTS Voice Button */}
        <div className="flex items-center gap-2">
          <a
            href="/lumina-source-code.zip"
            download="lumina-source-code.zip"
            className="px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-all shadow-md active:scale-95"
            title="Λήψη ολόκληρου του κώδικα σε αρχείο .ZIP"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Λήψη .ZIP</span>
          </a>

          <button
            onClick={onPlayTTS}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md active:scale-95 ${
              isAudioPlaying
                ? 'bg-amber-500 text-stone-950 ring-2 ring-amber-400/50'
                : 'bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700'
            }`}
            title="Ακρόαση αφήγησης κειμένου με Gemini TTS"
          >
            <Volume2 className={`w-3.5 h-3.5 ${isAudioPlaying ? 'animate-bounce' : 'text-amber-400'}`} />
            <span>{isAudioPlaying ? 'Αφήγηση...' : 'Ακρόαση (TTS)'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
