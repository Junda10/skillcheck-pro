import { CheckCircle2, ArrowRight, Trophy, X } from 'lucide-react';
import { useEffect, memo } from 'react';

const CongratulationsModal = memo(({ isOpen, onClose, onNext, isLastQuestion, questionTitle }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const config = isLastQuestion ? {
    icon: <Trophy className="text-white" size={48} />,
    title: "🎉 Congratulations!",
    buttonText: "Awesome!",
    buttonClass: "from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 shadow-emerald-900/40",
    buttonIcon: <Trophy size={20} />,
    action: onClose
  } : {
    icon: <CheckCircle2 className="text-white" size={48} />,
    title: "✅ Great Job!",
    buttonText: "Next Question",
    buttonClass: "from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-blue-900/40",
    buttonIcon: <ArrowRight size={20} />,
    action: onNext
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 max-w-md w-full mx-4 animate-scale-in">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full p-4 shadow-lg">
                {config.icon}
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">
            {config.title}
          </h2>

          <p className="text-slate-300 mb-2 leading-relaxed">
            You've passed all test cases for{' '}
            <span className="font-semibold text-emerald-400">{questionTitle}</span>!
          </p>

          <div className="mt-8">
            <button
              onClick={config.action}
              className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${config.buttonClass} text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg`}
            >
              {config.buttonText}
              {config.buttonIcon}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

CongratulationsModal.displayName = 'CongratulationsModal';

export default CongratulationsModal;