import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, FastForward, Sparkles, Loader2, Info, Minimize2, Maximize2, X } from 'lucide-react';
import { Chapter } from '../data/photographyContent';

interface AudioNarrationBarProps {
  currentChapter: Chapter;
  onChapterSelect?: (chapterId: string) => void;
  onClose?: () => void;
}

export const AudioNarrationBar: React.FC<AudioNarrationBarProps> = ({ currentChapter, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [voiceName, setVoiceName] = useState<string>('Fenrir');
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isFallbackSpeech, setIsFallbackSpeech] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const progressIntervalRef = useRef<any>(null);

  // Compile chapter text for narration
  const chapterFullText = `${currentChapter.title}. ${currentChapter.subtitle}. ${currentChapter.fullText.join(' ')}`;

  // Cleanup on unmount or chapter change
  useEffect(() => {
    stopPlayback();
    setProgress(0);
    setDuration(0);
  }, [currentChapter.id]);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setIsPlaying(false);
  };

  const handlePlayToggle = async () => {
    if (isPlaying) {
      if (audioRef.current && !isFallbackSpeech) {
        audioRef.current.pause();
      } else if (window.speechSynthesis) {
        window.speechSynthesis.pause();
      }
      setIsPlaying(false);
      return;
    }

    // If audio is already loaded and paused, resume it
    if (audioRef.current && audioRef.current.src && !isFallbackSpeech && audioRef.current.currentTime > 0) {
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current.play();
      setIsPlaying(true);
      return;
    }

    // Otherwise, generate audio via Gemini TTS
    setIsLoading(true);
    setStatusMessage('Δημιουργία αφήγησης μέσω Gemini TTS (μοντέλο gemini-3.8-flash-tts)...');

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: chapterFullText,
          voiceName: voiceName,
          voiceStyle: 'Calm, articulate, warm documentary narrator in Greek',
          chapterId: currentChapter.id,
        }),
      });

      const data = await response.json();

      if (data.audioBase64) {
        setIsFallbackSpeech(false);
        const audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        if (!audioRef.current) {
          audioRef.current = new Audio();
        }

        const audio = audioRef.current;
        audio.src = audioSrc;
        audio.playbackRate = playbackSpeed;
        audio.muted = isMuted;

        audio.onloadedmetadata = () => {
          setDuration(audio.duration || 60);
        };

        audio.ontimeupdate = () => {
          if (audio.duration) {
            setProgress((audio.currentTime / audio.duration) * 100);
          }
        };

        audio.onended = () => {
          setIsPlaying(false);
          setProgress(100);
          setStatusMessage('Η αφήγηση ολοκληρώθηκε.');
        };

        await audio.play();
        setIsPlaying(true);
        setStatusMessage(data.cached ? 'Αναπαραγωγή (από προσωρινή μνήμη)' : 'Αναπαραγωγή με αυθεντική φωνή Gemini TTS');
      } else {
        // Fallback to Web Speech API
        playWithWebSpeech();
      }
    } catch (err) {
      console.warn('API error, switching to browser speech:', err);
      playWithWebSpeech();
    } finally {
      setIsLoading(false);
    }
  };

  const playWithWebSpeech = () => {
    if (!('speechSynthesis' in window)) {
      setStatusMessage('Το πρόγραμμα περιήγησης δεν υποστηρίζει αναπαραγωγή ήχου.');
      return;
    }

    setIsFallbackSpeech(true);
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(chapterFullText);
    utterance.lang = 'el-GR';
    utterance.rate = playbackSpeed;

    // Pick a Greek voice if available
    const voices = window.speechSynthesis.getVoices();
    const greekVoice = voices.find((v) => v.lang.startsWith('el') || v.lang.includes('Greek'));
    if (greekVoice) {
      utterance.voice = greekVoice;
    }

    let startTime = Date.now();
    const estimatedDuration = (chapterFullText.length / 14) / playbackSpeed;
    setDuration(estimatedDuration);

    utterance.onstart = () => {
      setIsPlaying(true);
      setStatusMessage('Αναπαραγωγή μέσω Browser Voice Engine');
      progressIntervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const pct = Math.min(100, (elapsed / estimatedDuration) * 100);
        setProgress(pct);
      }, 300);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setProgress(100);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setStatusMessage('Η αφήγηση ολοκληρώθηκε.');
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setStatusMessage('Σφάλμα αναπαραγωγής φωνής.');
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleSpeedChange = () => {
    const speeds = [0.85, 1, 1.25, 1.5];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
    setPlaybackSpeed(nextSpeed);

    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleMuteToggle = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentTime = audioRef.current ? audioRef.current.currentTime : (duration * (progress / 100));

  if (isMinimized) {
    return (
      <div className="bg-stone-900/95 border border-amber-500/40 rounded-full px-4 py-2 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4 max-w-xl mx-auto animate-in fade-in duration-200">
        <div className="flex items-center gap-3 overflow-hidden">
          <button
            onClick={handlePlayToggle}
            disabled={isLoading}
            className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center justify-center shrink-0 shadow transition-transform active:scale-95"
            aria-label={isPlaying ? 'Παύση' : 'Αναπαραγωγή'}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>
          <div className="truncate">
            <span className="text-xs font-semibold text-stone-100 truncate block">
              {currentChapter.title}
            </span>
            <span className="text-[10px] text-amber-400 font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setIsMinimized(false)}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
            title="Ανάπτυξη μπάρας ήχου"
            aria-label="Expand Audio Bar"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
              title="Κλείσιμο"
              aria-label="Close Audio Bar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-900/95 border border-stone-800 rounded-2xl p-4 md:p-5 shadow-2xl backdrop-blur-md transition-all">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Active Chapter Narration Info */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin text-amber-400" />
            ) : isPlaying ? (
              <div className="flex items-end gap-1 h-5">
                <span className="w-1 bg-amber-400 rounded-full animate-pulse h-5" />
                <span className="w-1 bg-amber-400 rounded-full animate-pulse h-3 delay-75" />
                <span className="w-1 bg-amber-400 rounded-full animate-pulse h-4 delay-150" />
              </div>
            ) : (
              <Sparkles className="w-6 h-6" />
            )}
          </div>

          <div className="overflow-hidden flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                AI Voice Narration
              </span>
              <span className="text-[11px] text-stone-400 hidden sm:inline">
                gemini-3.8-flash-tts
              </span>
            </div>
            <h4 className="text-sm md:text-base font-semibold text-stone-100 truncate mt-0.5">
              {currentChapter.title}
            </h4>
            <p className="text-xs text-stone-400 truncate hidden sm:block">
              {currentChapter.subtitle}
            </p>
          </div>
        </div>

        {/* Center: Playback Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-center">
          <button
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
              }
            }}
            disabled={!isPlaying}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 disabled:opacity-40 transition-colors"
            title="Πίσω 10 δευτερόλεπτα"
            aria-label="Rewind 10 seconds"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handlePlayToggle}
            disabled={isLoading}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-900/30 active:scale-95 transition-all"
            aria-label={isPlaying ? 'Παύση αφήγησης' : 'Έναρξη αφήγησης'}
            title={isPlaying ? 'Παύση αφήγησης' : 'Έναρξη αφήγησης κεφαλαίου'}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={handleSpeedChange}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors border border-stone-700/50"
            title="Ταχύτητα αναπαραγωγής"
            aria-label={`Ταχύτητα ${playbackSpeed}x`}
          >
            {playbackSpeed}x
          </button>

          <button
            onClick={handleMuteToggle}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
            title={isMuted ? 'Κατάργηση σίγασης' : 'Σίγαση'}
            aria-label={isMuted ? 'Κατάργηση σίγασης' : 'Σίγαση'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Right: Voice Persona Selector & Window controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <label htmlFor="voice-select" className="text-xs text-stone-400 hidden lg:inline">
            Φωνή:
          </label>
          <select
            id="voice-select"
            value={voiceName}
            onChange={(e) => {
              setVoiceName(e.target.value);
              if (isPlaying) stopPlayback();
            }}
            className="text-xs bg-stone-800 border border-stone-700 text-stone-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
            aria-label="Επιλογή φωνής αφήγησης"
          >
            <option value="Fenrir">Fenrir (Ντοκιμαντέρ / Ζεστή)</option>
            <option value="Kore">Kore (Καθαρή / Απαλή)</option>
            <option value="Puck">Puck (Ζωηρή / Εκφραστική)</option>
            <option value="Zephyr">Zephyr (Κλασική / Ραδιοφωνική)</option>
          </select>

          <div className="flex items-center gap-1 border-l border-stone-800 pl-2 ml-1">
            <button
              onClick={() => setIsMinimized(true)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
              title="Σύμπτυξη σε μικρή μπάρα"
              aria-label="Minimize Audio Bar"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
                title="Κλείσιμο μπάρας ήχου"
                aria-label="Close Audio Bar"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scrub Bar & Time */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[11px] font-mono text-stone-400 w-10 text-right">
          {formatTime(currentTime)}
        </span>
        <div className="relative flex-1 flex items-center">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleSeek}
            disabled={!audioRef.current && !isPlaying}
            className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
            aria-label="Χρονική πρόοδος αναπαραγωγής"
          />
        </div>
        <span className="text-[11px] font-mono text-stone-500 w-10">
          {formatTime(duration)}
        </span>
      </div>

      {statusMessage && (
        <div className="mt-2 text-center text-xs text-stone-400 flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}
    </div>
  );
};
