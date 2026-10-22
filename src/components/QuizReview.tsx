import React, { useState } from 'react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/photographyContent';
import { HelpCircle, CheckCircle, XCircle, RefreshCw, Award, ArrowRight } from 'lucide-react';

export const QuizReview: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const question = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedAnswers[question.id] !== undefined;
  const isCorrect = selectedAnswers[question.id] === question.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: idx,
    }));
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 md:p-8 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            Έλεγχος Γνώσεων
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-stone-100 mt-1">
            Κουίζ: Πόσο Καλά Έμαθες την Ιστορία & Τεχνική;
          </h3>
          <p className="text-sm text-stone-400">
            Δοκίμασε τις γνώσεις σου στις 5 ερωτήσεις του ιστορικού και τεχνικού οδηγού.
          </p>
        </div>

        {!showResults && (
          <span className="text-xs font-mono text-stone-400 bg-stone-950 px-3 py-1.5 rounded-xl border border-stone-800">
            Ερώτηση {currentIdx + 1} / {QUIZ_QUESTIONS.length}
          </span>
        )}
      </div>

      {!showResults ? (
        <div className="mt-6">
          <h4 className="text-base md:text-lg font-semibold text-stone-100 mb-4">
            {question.question}
          </h4>

          {/* Options */}
          <div className="space-y-2.5">
            {question.options.map((opt, i) => {
              const isSelected = selectedAnswers[question.id] === i;
              const isThisCorrect = i === question.correctIndex;

              let btnStyle = 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700';
              if (hasAnswered) {
                if (isThisCorrect) {
                  btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-semibold';
                } else if (isSelected && !isThisCorrect) {
                  btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                } else {
                  btnStyle = 'bg-stone-950/40 border-stone-900 text-stone-500 opacity-60';
                }
              }

              return (
                <button
                  key={i}
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(i)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs md:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {hasAnswered && (
                    <span>
                      {isThisCorrect ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : isSelected ? (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      ) : null}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {hasAnswered && (
            <div className="mt-5 p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs animate-in fade-in">
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-semibold text-stone-200 mb-1">
                    {isCorrect ? 'Σωστή Απάντηση!' : 'Μη ακριβής επιλογή.'}
                  </p>
                  <p className="text-stone-400 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center gap-1.5 shadow transition-all"
                >
                  <span>{currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Επόμενη Ερώτηση' : 'Δες το Αποτέλεσμα'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Results View */
        <div className="mt-8 text-center py-6">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 mx-auto mb-4">
            <Award className="w-8 h-8" />
          </div>

          <h4 className="text-2xl font-display font-bold text-stone-100">
            Το Σκορ σου: {calculateScore()} / {QUIZ_QUESTIONS.length}
          </h4>

          <p className="text-sm text-stone-400 max-w-md mx-auto mt-2 leading-relaxed">
            {calculateScore() === 5
              ? 'Τέλειο! Έχεις αφομοιώσει πλήρως τις αρχές, την ιστορία και τα μυστικά του φωτός και της σύνθεσης.'
              : calculateScore() >= 3
              ? 'Πολύ καλό αποτέλεσμα! Κατανοείς τις βασικές αρχές της έκθεσης και τα ορόσημα της φωτογραφίας.'
              : 'Μια καλή αρχή! Μπορείς να ξαναδιαβάσεις τα κεφάλαια και να δοκιμάσεις τους προσομοιωτές.'}
          </p>

          <button
            onClick={handleRestart}
            className="mt-6 px-5 py-2.5 rounded-xl text-xs font-semibold bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 flex items-center gap-2 mx-auto transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Επανάληψη Κουίζ
          </button>
        </div>
      )}
    </div>
  );
};
