import { AlertCircle, RefreshCw, X, Lightbulb } from 'lucide-react';
import { useEffect } from 'react';

const EncouragementModal = ({ isOpen, onClose, onTryAgain, questionTitle, failedTests, totalTests }) => {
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

  const passedTests = totalTests - failedTests;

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
              <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 rounded-full p-4 shadow-lg">
                <AlertCircle className="text-white" size={48} />
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-white mb-3">
            Keep Trying! 💪
          </h2>

          {/* Message */}
          <p className="text-slate-300 mb-2 leading-relaxed">
            You're making progress on{' '}
            <span className="font-semibold text-amber-400">{questionTitle}</span>!
            <br />
            <span className="text-slate-400 text-sm mt-2 block">
              {passedTests} out of {totalTests} tests passed. Don't give up!
            </span>
          </p>

          {/* Test Results Summary */}
          <div className="bg-slate-700/50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Progress:</span>
              <span className="font-medium text-white">
                {passedTests}/{totalTests} tests passed
              </span>
            </div>
            <div className="mt-2 bg-slate-600 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(passedTests / totalTests) * 100}%` }}
              />
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6 text-left">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="text-blue-400" size={16} />
              <span className="text-blue-400 font-medium text-sm">Tips to help you:</span>
            </div>
            <ul className="text-xs text-blue-300 space-y-1">
              <li>• Check the sample input/output for guidance</li>
              <li>• Look at the hints section for clues</li>
              <li>• Review the expected vs received values</li>
              <li>• Take a break and come back fresh</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white font-medium py-3 px-6 rounded-lg transition-all"
            >
              <X size={18} />
              Close
            </button>
            <button
              onClick={onTryAgain}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-amber-900/40"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EncouragementModal;
