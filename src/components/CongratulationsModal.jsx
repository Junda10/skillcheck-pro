import { CheckCircle2, ArrowRight, Trophy, X } from 'lucide-react';
import { useEffect } from 'react';

const CongratulationsModal = ({ isOpen, onClose, onNext, isLastQuestion, questionTitle }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 max-w-md w-full mx-4 animate-scale-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full p-4 shadow-lg">
                {isLastQuestion ? (
                  <Trophy className="text-white" size={48} />
                ) : (
                  <CheckCircle2 className="text-white" size={48} />
                )}
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-white mb-3">
            ✅ Great Job!
          </h2>

          {/* Message */}
          <p className="text-slate-300 mb-2 leading-relaxed">
            You've passed all test cases for{' '}
            <span className="font-semibold text-emerald-400">{questionTitle}</span>!
          </p>

          {/* Action Button */}
          <div className="mt-8">
            {isLastQuestion ? (
              <button
                onClick={onClose}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-emerald-900/40"
              >
                <Trophy size={20} />
                Awesome!
              </button>
            ) : (
              <button
                onClick={onNext}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-blue-900/40"
              >
                Next Question
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CongratulationsModal;
