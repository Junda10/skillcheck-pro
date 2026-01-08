import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Sidebar from './components/Sidebar';
import EditorWindow from './components/EditorWindow';
import CongratulationsModal from './components/CongratulationsModal';
import EncouragementModal from './components/EncouragementModal';
import UserAuth from './components/UserAuth';
import ProgressDashboard from './components/ProgressDashboard';
import { questions } from './data/questions';
import { updateProgress, getProgress } from './utils/progressTracking';

// Efficient deep clone for arrays/objects
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (Array.isArray(obj)) return obj.map(deepClone);
  
  const cloned = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [code, setCode] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [showUserAuth, setShowUserAuth] = useState(false);
  const [showProgressDashboard, setShowProgressDashboard] = useState(false);
  const [showEncouragement, setShowEncouragement] = useState(false);
  const saveTimeoutRef = useRef(null);
  const previousAllTestsPassed = useRef(false);

  const currentQuestion = useMemo(() => {
    return questions[currentIdx] || questions[0];
  }, [currentIdx]);

  // Clear cache on refresh
  useEffect(() => {
    // Clear all localStorage data on page refresh to start fresh
    localStorage.clear();
  }, []);

  // Load code from localStorage or initial state
  useEffect(() => {
    const savedCode = localStorage.getItem(`skillcheck-pro-q-${currentQuestion.id}`);
    if (savedCode) {
      setCode(savedCode);
    } else {
      setCode(currentQuestion.initialCode);
    }
    setResults(null);
    setError(null);
  }, [currentIdx, currentQuestion.id]);

  // Debounced save to localStorage to reduce write operations
  const handleCodeChange = useCallback((newCode) => {
    setCode(newCode);
    
    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    // Debounce localStorage writes (500ms delay)
    saveTimeoutRef.current = setTimeout(() => {
      localStorage.setItem(`skillcheck-pro-q-${currentQuestion.id}`, newCode);
    }, 500);
  }, [currentQuestion.id]);

  // Pre-compute expected values as strings for faster comparison
  const testCasesWithExpected = useMemo(() => {
    return currentQuestion.testCases.map(test => ({
      ...test,
      expectedString: JSON.stringify(test.expected)
    }));
  }, [currentQuestion.testCases]);

  const runCode = useCallback(() => {
    setError(null);
    const newResults = [];

    try {
      // Create executable function from string
      const solutionFn = new Function(`
        ${code}
        return ${currentQuestion.functionName};
      `)();

      if (typeof solutionFn !== 'function') {
        throw new Error(`Function ${currentQuestion.functionName} is not defined`);
      }

      testCasesWithExpected.forEach((test) => {
        try {
          const input = test.input.map(item => 
            item !== null && typeof item === 'object' ? deepClone(item) : item
          );
          
          const received = solutionFn(...input);
          
          const receivedString = JSON.stringify(received);
          const passed = receivedString === test.expectedString;
          
          newResults.push({ passed, received });
        } catch (e) {
          newResults.push({ passed: false, received: e.message });
        }
      });

      setResults(newResults);
      
      // Update progress tracking
      const allPassed = newResults.length > 0 && newResults.every(r => r.passed);
      if (allPassed) {
        updateProgress(currentQuestion.id, 'Completed', code);
      } else {
        updateProgress(currentQuestion.id, 'In progress', code);
      }
    } catch (err) {
      setError(err.message);
      console.error(err);
      // Track attempt even on error
      updateProgress(currentQuestion.id, 'In progress', code);
    }
  }, [code, currentQuestion.functionName, currentQuestion.id, testCasesWithExpected]);

  // Memoize navigation callbacks to prevent unnecessary re-renders
  const handlePrev = useCallback(() => {
    setCurrentIdx(prev => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1));
    setShowCongratulations(false);
  }, [questions.length]);

  const handleCloseCongratulations = useCallback(() => {
    setShowCongratulations(false);
  }, []);

  const handleCloseEncouragement = useCallback(() => {
    setShowEncouragement(false);
  }, []);

  const handleTryAgain = useCallback(() => {
    setShowEncouragement(false);
    // Focus on the Run Tests button to encourage retry
    setTimeout(() => {
      const runButton = document.querySelector('button:has(.lucide-play)');
      runButton?.focus();
    }, 100);
  }, []);

  // Memoize allTestsPassed calculation
  const allTestsPassed = useMemo(() => {
    return results && results.length > 0 && results.every(r => r.passed);
  }, [results]);

  // Check if current question was previously completed
  const isQuestionCompleted = useMemo(() => {
    const progress = getProgress();
    const questionProgress = progress[currentQuestion.id];
    return questionProgress && questionProgress.status === 'completed';
  }, [currentQuestion.id]);

  // Memoize failed tests count
  const failedTestsCount = useMemo(() => {
    return results ? results.filter(r => !r.passed).length : 0;
  }, [results]);

  // Show congratulations modal when all tests pass (only once per question)
  useEffect(() => {
    if (allTestsPassed && !previousAllTestsPassed.current) {
      setShowCongratulations(true);
      previousAllTestsPassed.current = true;
    } else if (!allTestsPassed && failedTestsCount > 0) {
      // Show encouragement modal when tests fail
      setShowEncouragement(true);
      previousAllTestsPassed.current = false;
    } else if (!allTestsPassed) {
      previousAllTestsPassed.current = false;
    }
  }, [allTestsPassed, failedTestsCount]);

  // Reset modal states when question changes
  useEffect(() => {
    setShowCongratulations(false);
    setShowEncouragement(false);
    previousAllTestsPassed.current = false;
  }, [currentIdx]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);


  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-900 text-slate-200">
      <Sidebar
        question={currentQuestion}
        results={results}
        onRun={runCode}
        onPrev={handlePrev}
        onNext={handleNext}
        isFirst={currentIdx === 0}
        isLast={currentIdx === questions.length - 1}
        onShowProgress={() => setShowProgressDashboard(true)}
        onShowUserAuth={() => setShowUserAuth(true)}
      />

      <div className="flex-1 flex flex-col relative">
        <div className="h-10 border-b border-slate-700 bg-slate-800/80 flex items-center px-4 justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-4 text-xs font-medium text-slate-400 font-mono tracking-widest uppercase">
              Skill Check Pro
            </span>
          </div>
          {(allTestsPassed || isQuestionCompleted) && (
            <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
              ALL TESTS PASSED
            </span>
          )}
        </div>

        <EditorWindow
          code={code}
          onChange={handleCodeChange}
        />

        {error && (
          <div className="absolute bottom-0 left-0 right-0 bg-rose-950/90 border-t border-rose-500/50 p-4 font-mono text-sm text-rose-200 backdrop-blur-md animate-slide-up">
            <div className="flex gap-2">
              <span className="text-rose-500 font-bold">Error:</span>
              <span>{error}</span>
            </div>
          </div>
        )}
      </div>


      {/* Encouragement Modal */}
      <EncouragementModal
        isOpen={showEncouragement}
        onClose={handleCloseEncouragement}
        onTryAgain={handleTryAgain}
        questionTitle={currentQuestion.title}
        failedTests={failedTestsCount}
        totalTests={results?.length || 0}
      />

      {/* Congratulations Modal */}
      <CongratulationsModal
        isOpen={showCongratulations}
        onClose={handleCloseCongratulations}
        onNext={handleNext}
        isLastQuestion={currentIdx === questions.length - 1}
        questionTitle={currentQuestion.title}
      />

      {/* User Authentication Modal */}
      <UserAuth
        isOpen={showUserAuth}
        onClose={() => setShowUserAuth(false)}
      />

      {/* Progress Dashboard */}
      <ProgressDashboard
        isOpen={showProgressDashboard}
        onClose={() => setShowProgressDashboard(false)}
        questions={questions}
        currentResults={results}
      />
    </div>
  );
}

export default App;
