import { AlertCircle, RefreshCw, X, Lightbulb } from 'lucide-react';
import { useEffect, memo } from 'react';

const EncouragementModal = memo(({ isOpen, onClose, onTryAgain, questionTitle, failedTests, totalTests }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const passedTests = totalTests - failedTests;
  const progressPercentage = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;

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
              <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 rounded-full p-4 shadow-lg">
                <AlertCircle className="text-white" size={48} />
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">Keep Trying! 💪</h2>

          <p className="text-slate-300 mb-2 leading-relaxed">
            You're making progress on <span className="font-semibold text-amber-400">{questionTitle}</span>!
            <br />
            <span className="text-slate-400 text-sm mt-2 block">
              {passedTests} out of {totalTests} tests passed.
            </span>
          </p>

          <div className="bg-slate-700/50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center text-sm mb-2">
              <span className="text-slate-400">Progress:</span>
              <span className="font-medium text-white">{passedTests}/{totalTests} Passed</span>
            </div>
            <div className="bg-slate-600 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6 text-left">
            <div className="flex items-center gap-2 mb-2 text-blue-400 font-medium text-sm">
              <Lightbulb size={16} />
              <span>Quick Tips:</span>
            </div>
            <ul className="text-xs text-blue-300 space-y-1 opacity-90">
              <li>• Compare expected vs received values</li>
              <li>• Check for small syntax or logic errors</li>
              <li>• Use the hints in the sidebar</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white font-medium py-3 rounded-lg transition-all"
            >
              <X size={18} />
              Close
            </button>
            <button
              onClick={onTryAgain}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold py-3 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-amber-900/40"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

EncouragementModal.displayName = 'EncouragementModal';

export default EncouragementModal;