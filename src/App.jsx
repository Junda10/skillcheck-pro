import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Sidebar from './components/Sidebar';
import EditorWindow from './components/EditorWindow';
import CongratulationsModal from './components/CongratulationsModal';
import EncouragementModal from './components/EncouragementModal';
import UserAuth from './components/UserAuth';
import ProgressDashboard from './components/ProgressDashboard';
import { questions } from './data/questions';
import { updateProgress } from './utils/progressTracking';

/* -------------------- Helpers -------------------- */

const codeKey = (id) => `skillcheck-pro-q-${id}`;
const sessionSolvedKey = (id) => `session-solved-${id}`;

const cloneInput = (item) =>
  item !== null && typeof item === 'object'
    ? structuredClone(item)
    : item;

/* -------------------- App -------------------- */

function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [code, setCode] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const [showCongrats, setShowCongrats] = useState(false);
  const [showEncouragement, setShowEncouragement] = useState(false);
  const [showUserAuth, setShowUserAuth] = useState(false);
  const [showProgressDashboard, setShowProgressDashboard] = useState(false);

  const saveTimeoutRef = useRef(null);
  const previousAllPassed = useRef(false);

  /* -------------------- Derived -------------------- */

  const currentQuestion = useMemo(
    () => questions[currentIdx] ?? questions[0],
    [currentIdx]
  );

  const testCases = useMemo(
    () =>
      currentQuestion.testCases.map((t) => ({
        ...t,
        expectedString: JSON.stringify(t.expected),
      })),
    [currentQuestion.testCases]
  );

  const allPassed = useMemo(
    () => results?.length > 0 && results.every((r) => r.passed),
    [results]
  );

  const failedCount = useMemo(
    () => results?.filter((r) => !r.passed).length ?? 0,
    [results]
  );

  const isSolvedInSession = useMemo(
    () => localStorage.getItem(sessionSolvedKey(currentQuestion.id)) === 'true',
    [currentQuestion.id, results]
  );

  /* -------------------- Effects -------------------- */

  useEffect(() => {
    const saved = localStorage.getItem(codeKey(currentQuestion.id));
    setCode(saved || currentQuestion.initialCode);
    setResults(null);
    setError(null);
    previousAllPassed.current = false;
  }, [currentQuestion]);

  useEffect(() => {
    if (allPassed && !previousAllPassed.current) {
      setShowCongrats(true);
      previousAllPassed.current = true;
      return;
    }

    if (failedCount > 0) {
      setShowEncouragement(true);
    }
  }, [allPassed, failedCount]);

  /* -------------------- Persistence -------------------- */

  const persistProgress = useCallback(
    (status) => {
      updateProgress(currentQuestion.id, status, code);
      if (status === 'completed') {
        localStorage.setItem(sessionSolvedKey(currentQuestion.id), 'true');
      } else {
        localStorage.removeItem(sessionSolvedKey(currentQuestion.id));
      }
    },
    [currentQuestion.id, code]
  );

  /* -------------------- Handlers -------------------- */

  const handleCodeChange = useCallback(
    (newCode) => {
      setCode(newCode);
      clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = setTimeout(() => {
        localStorage.setItem(codeKey(currentQuestion.id), newCode);
      }, 500);
    },
    [currentQuestion.id]
  );

  const runCode = useCallback(() => {
    setError(null);

    try {
      const solutionFn = new Function(`
        ${code}
        return ${currentQuestion.functionName};
      `)();

      if (typeof solutionFn !== 'function') {
        throw new Error(`Function ${currentQuestion.functionName} is not defined`);
      }

      const executionResults = testCases.map((test) => {
        try {
          const input = test.input.map(cloneInput);
          const received = solutionFn(...input);
          return {
            passed: JSON.stringify(received) === test.expectedString,
            received,
          };
        } catch (e) {
          return { passed: false, received: e.message };
        }
      });

      setResults(executionResults);
      persistProgress(
        executionResults.every((r) => r.passed)
          ? 'completed'
          : 'in_progress'
      );
    } catch (err) {
      setError(err.message);
      persistProgress('in_progress');
    }
  }, [code, currentQuestion.functionName, testCases, persistProgress]);

  const handlePrev = () =>
    setCurrentIdx((i) => Math.max(0, i - 1));

  const handleNext = () => {
    setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
    setShowCongrats(false);
  };

  /* -------------------- Render -------------------- */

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
          <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">
            SkillCheck Pro
          </span>

          {isSolvedInSession && (
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/30">
              ✓ All tests passed
            </div>
          )}
        </div>

        <EditorWindow code={code} onChange={handleCodeChange} />

        {error && (
          <div className="absolute bottom-0 left-0 right-0 bg-rose-950/90 border-t border-rose-500/50 p-4 font-mono text-sm text-rose-200">
            <span className="font-bold">Runtime Error:</span> {error}
          </div>
        )}
      </div>

      <EncouragementModal
        isOpen={showEncouragement}
        onClose={() => setShowEncouragement(false)}
        onTryAgain={() => setShowEncouragement(false)}
        questionTitle={currentQuestion.title}
        failedTests={failedCount}
        totalTests={results?.length ?? 0}
      />

      <CongratulationsModal
        isOpen={showCongrats}
        onClose={() => setShowCongrats(false)}
        onNext={handleNext}
        isLastQuestion={currentIdx === questions.length - 1}
        questionTitle={currentQuestion.title}
      />

      <UserAuth
        isOpen={showUserAuth}
        onClose={() => setShowUserAuth(false)}
      />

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
