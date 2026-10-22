import React, { useState } from 'react';
import { PIONEERS, Pioneer } from '../data/photographyContent';
import { Quote, Sparkles, Award, ExternalLink, X } from 'lucide-react';

export const PioneersGallery: React.FC = () => {
  const [selectedPioneer, setSelectedPioneer] = useState<Pioneer | null>(null);

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 md:p-8 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            Πάνθεον Δημιουργών
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-stone-100 mt-1">
            Οι Μεγάλοι Πρωτοπόροι της Φωτογραφίας
          </h3>
          <p className="text-sm text-stone-400">
            Οι άνθρωποι που διαμόρφωσαν την οπτική μας αντίληψη για τον κόσμο.
          </p>
        </div>
      </div>

      {/* Grid of Pioneers Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {PIONEERS.map((pioneer) => (
          <div
            key={pioneer.id}
            onClick={() => setSelectedPioneer(pioneer)}
            className="group bg-stone-950/70 border border-stone-800 hover:border-amber-500/50 rounded-2xl overflow-hidden cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
              <img
                src={pioneer.imageUrl}
                alt={pioneer.greekName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[11px] font-mono text-amber-300 font-medium">
                {pioneer.years}
              </span>
            </div>

            <div className="p-3.5 flex flex-col flex-1 justify-between">
              <div>
                <h4 className="font-display font-bold text-sm text-stone-100 group-hover:text-amber-400 transition-colors">
                  {pioneer.greekName}
                </h4>
                <p className="text-[11px] text-stone-400 line-clamp-1 mt-0.5">
                  {pioneer.role}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-stone-800/80">
                <p className="text-[11px] text-stone-300 italic line-clamp-2">
                  «{pioneer.quote}»
                </p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-amber-400 font-medium">
                  <span>{pioneer.movement}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">➔</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pioneer Detail Modal */}
      {selectedPioneer && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPioneer(null)}
        >
          <div
            className="bg-stone-900 border border-stone-700 rounded-3xl max-w-xl w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPioneer(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-700 transition-colors"
              aria-label="Κλείσιμο παραθύρου"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={selectedPioneer.imageUrl}
                alt={selectedPioneer.greekName}
                className="w-full sm:w-40 aspect-square object-cover rounded-2xl border border-stone-700 shadow-md"
              />
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-amber-400 font-mono">
                  {selectedPioneer.movement}
                </span>
                <h3 className="text-xl font-display font-bold text-stone-100 mt-0.5">
                  {selectedPioneer.greekName}
                </h3>
                <p className="text-xs text-stone-400">{selectedPioneer.name} ({selectedPioneer.years})</p>
                <p className="text-xs text-amber-300 font-medium mt-1">{selectedPioneer.role}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-xs text-stone-300 leading-relaxed">
              <p>{selectedPioneer.bio}</p>

              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800">
                <div className="flex items-start gap-2">
                  <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="italic text-stone-200">
                    «{selectedPioneer.quote}»
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-800 flex flex-col gap-1 text-[11px]">
                <p>
                  <strong className="text-stone-200">Κορυφαίο Έργο:</strong> {selectedPioneer.iconicWork}
                </p>
                <p>
                  <strong className="text-stone-200">Ιστορικό Ορόσημο:</strong> {selectedPioneer.milestone}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
