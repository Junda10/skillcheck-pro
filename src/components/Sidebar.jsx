import { CheckCircle2, XCircle, Code2, Play, ChevronLeft, ChevronRight, Lightbulb, ArrowRight, User, BarChart3 } from 'lucide-react';
import { useState, useMemo, memo } from 'react';

const Sidebar = memo(({
    question,
    results,
    onRun,
    onPrev,
    onNext,
    isFirst,
    isLast,
    onShowProgress,
    onShowUserAuth,
}) => {
    const [showHints, setShowHints] = useState(false);

    // Memoize stringified sample input/output to avoid repeated JSON.stringify calls
    // Format as one line for consistency
    const sampleInputString = useMemo(() => 
        JSON.stringify(question.sampleInput), 
        [question.sampleInput]
    );
    
    const sampleOutputString = useMemo(() => 
        JSON.stringify(question.sampleOutput), 
        [question.sampleOutput]
    );

    return (
        <div className="w-1/3 h-full flex flex-col bg-slate-900 overflow-y-auto border-r border-slate-700">
            <div className="p-6 flex-1">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Code2 className="text-blue-400 w-6 h-6" />
                        <h1 className="text-xl font-bold text-white tracking-tight">SkillCheck Pro</h1>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={onShowUserAuth}
                            className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            title="User Profile"
                        >
                            <User size={18} />
                        </button>
                        <button
                            onClick={onShowProgress}
                            className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            title="Progress Dashboard"
                        >
                            <BarChart3 size={18} />
                        </button>
                        <button
                            onClick={onPrev}
                            disabled={isFirst}
                            className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={onNext}
                            disabled={isLast}
                            className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>


                <div className="mb-6">
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Question</h2>
                    <h3 className="text-2xl font-bold text-white mb-4">{question.title}</h3>
                    <div className="prose prose-invert prose-slate max-w-none">
                        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {question.description}
                        </p>
                    </div>
                </div>

                {/* Sample Input/Output Section */}
                <div className="mb-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <ArrowRight size={14} />
                        Example
                    </h3>
                    <div className="space-y-2">
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Input:</p>
                            <pre className="text-xs font-mono text-emerald-300 bg-slate-900/50 p-2 rounded whitespace-pre-wrap break-words">
                                {sampleInputString}
                            </pre>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Output:</p>
                            <pre className="text-xs font-mono text-blue-300 bg-slate-900/50 p-2 rounded whitespace-pre-wrap break-words">
                                {sampleOutputString}
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Hints Section */}
                {question.hints && question.hints.length > 0 && (
                    <div className="mb-6">
                        <button
                            onClick={() => setShowHints(!showHints)}
                            className="flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors mb-3"
                        >
                            <Lightbulb size={16} />
                            {showHints ? 'Hide Hints' : 'Show Hints'}
                        </button>
                        {showHints && (
                            <div className="space-y-2 p-4 bg-amber-900/10 border border-amber-500/30 rounded-lg">
                                {question.hints.map((hint, index) => (
                                    <div key={index} className="flex gap-2">
                                        <span className="text-amber-400 font-bold text-xs">💡</span>
                                        <p className="text-sm text-amber-200/90">{hint}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div>
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Test Cases</h2>
                    <div className="space-y-3">
                        {question.testCases.map((test, index) => {
                            const result = results?.[index];
                            const isPassed = result?.passed;
                            const hasRun = !!result;

                            // Extract actual input (test.input is array of function arguments)
                            const actualInput = test.input.length > 0 ? test.input[0] : test.input;
                            // Format as one line for consistency
                            const inputString = hasRun ? JSON.stringify(actualInput) : null;
                            
                            // Stringified values for display (one line format)
                            const expectedString = hasRun && !isPassed 
                                ? JSON.stringify(test.expected) 
                                : null;
                            const receivedString = hasRun 
                                ? JSON.stringify(result.received)
                                : null;

                            return (
                                <div
                                    key={index}
                                    className={`p-4 rounded-lg border transition-all duration-300 ${!hasRun
                                            ? 'bg-slate-800/50 border-slate-700'
                                            : isPassed
                                                ? 'bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_15px_-5px_hsl(141,75%,48%)]'
                                                : 'bg-rose-900/20 border-rose-500/50 shadow-[0_0_15px_-5px_hsl(353,100%,65%)]'
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-slate-200 mb-1">{test.description}</p>
                                            
                                            {/* Show input/output when test passes */}
                                            {hasRun && isPassed && inputString && receivedString && (
                                                <div className="mt-3 space-y-2">
                                                    <div>
                                                        <p className="text-xs text-slate-400 mb-1">Input:</p>
                                                        <pre className="text-xs font-mono text-emerald-300 bg-slate-900/50 p-2 rounded whitespace-pre-wrap break-words">
                                                            {inputString}
                                                        </pre>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-400 mb-1">Output:</p>
                                                        <pre className="text-xs font-mono text-emerald-300 bg-slate-900/50 p-2 rounded whitespace-pre-wrap break-words">
                                                            {receivedString}
                                                        </pre>
                                                    </div>
                                                </div>
                                            )}
                                            
                                            {/* Show expected/received when test fails */}
                                            {hasRun && !isPassed && expectedString && receivedString && (
                                                <div className="mt-2 text-xs font-mono space-y-1">
                                                    <p className="text-rose-400">Expected: {expectedString}</p>
                                                    <p className="text-slate-400">Received: {receivedString}</p>
                                                </div>
                                            )}
                                        </div>
                                        {hasRun && (
                                            isPassed
                                                ? <CheckCircle2 className="text-emerald-400 flex-shrink-0" size={18} />
                                                : <XCircle className="text-rose-400 flex-shrink-0" size={18} />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="p-6 bg-slate-800/50 border-t border-slate-700 space-y-3">
                <button
                    onClick={onRun}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-blue-900/40"
                >
                    <Play size={18} />
                    Run Tests
                </button>
            </div>
        </div>
    );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;
