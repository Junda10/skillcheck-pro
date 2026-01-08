import { CheckCircle2, XCircle, Code2, Play, ChevronLeft, ChevronRight, Lightbulb, ArrowRight, User, BarChart3 } from 'lucide-react';
import { useState, useMemo, memo } from 'react';

/**
 * Reusable Code Display Component
 * Optimized for "One-line wrap" viewing with break-all logic
 */
const CodeSnippet = ({ label, code, variant = 'slate' }) => {
  const styles = {
    emerald: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/5',
    blue: 'text-blue-300 bg-blue-500/10 border-blue-500/20 shadow-blue-500/5',
    rose: 'text-rose-300 bg-rose-500/10 border-rose-500/20 shadow-rose-500/5',
    slate: 'text-slate-400 bg-slate-900/50 border-slate-700/50',
  };

  return (
    <div className="flex flex-col gap-1.5 flex-1">
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">{label}</span>
      <code className={`text-xs font-mono p-3 rounded-xl border ${styles[variant]} break-all leading-relaxed shadow-inner block`}>
        {code}
      </code>
    </div>
  );
};

const HeaderAction = ({ onClick, icon: Icon, disabled, title }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={title}
    className="p-2 rounded-lg bg-slate-800/40 text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-20 transition-all active:scale-95"
  >
    <Icon size={18} />
  </button>
);

const Sidebar = memo(({
  question, results, onRun, onPrev, onNext, isFirst, isLast, onShowProgress, onShowUserAuth,
}) => {
  const [showHints, setShowHints] = useState(false);

  // Memoize Reference Example Data - Compact JSON
  const { exampleInput, exampleOutput } = useMemo(() => ({
    exampleInput: JSON.stringify(question.sampleInput),
    exampleOutput: JSON.stringify(question.sampleOutput)
  }), [question.sampleInput, question.sampleOutput]);

  return (
    <div className="w-1/3 h-full flex flex-col bg-slate-900 border-r border-slate-800 shadow-2xl overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/60 backdrop-blur-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-xl">
            <Code2 className="text-blue-400 w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">SkillCheck</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <HeaderAction icon={User} onClick={onShowUserAuth} title="Profile" />
          <HeaderAction icon={BarChart3} onClick={onShowProgress} title="Progress" />
          <div className="w-px h-5 bg-slate-800 mx-1" />
          <HeaderAction icon={ChevronLeft} onClick={onPrev} disabled={isFirst} />
          <HeaderAction icon={ChevronRight} onClick={onNext} disabled={isLast} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        <section>
          <h2 className="text-xl font-black text-white mb-4 leading-tight">{question.title}</h2>
          <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap antialiased">
            {question.description}
          </p>
        </section>

        {/* Global Example Box */}
        <section className="p-4 bg-slate-800/20 rounded-2xl border border-slate-700/30 space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <ArrowRight size={14} className="text-blue-500" /> Reference Example
          </div>
          <div className="grid gap-4">
            <CodeSnippet label="Input" code={exampleInput} variant="blue" />
            <CodeSnippet label="Expected Output" code={exampleOutput} variant="slate" />
          </div>
        </section>

        {/* Test Suite Section */}
        <section className="space-y-4">
          <h3 className="text-[11px] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-3">
            Execution Results <span className="h-px flex-1 bg-slate-800/50" />
          </h3>
          <div className="space-y-4">
            {question.testCases.map((test, index) => {
              const result = results?.[index];
              const hasRun = !!result;
              const isPassed = result?.passed;

              const inputString = JSON.stringify(test.input.length > 0 ? test.input[0] : test.input);
              const expectedString = JSON.stringify(test.expected);
              const receivedString = hasRun ? JSON.stringify(result.received) : null;

              return (
                <div
                  key={index}
                  className={`p-4 rounded-2xl border transition-all duration-500 ${
                    !hasRun ? 'bg-slate-800/20 border-slate-700' :
                    isPassed ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-rose-500/5 border-rose-500/30'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <p className="text-sm text-slate-300 leading-tight">{test.description}</p>
                    {hasRun && (
                      isPassed 
                        ? <CheckCircle2 className="text-emerald-400 shrink-0" size={18} /> 
                        : <XCircle className="text-rose-400 shrink-0" size={18} />
                    )}
                  </div>

                  {hasRun && (
                    <div className="space-y-4 animate-in fade-in zoom-in-[0.98] duration-300">
                      <CodeSnippet label="Input" code={inputString} variant="slate" />
                      
                      {/* Expected Output */}
                      <CodeSnippet label="Expected Output" code={expectedString} variant="blue" />
                      
                      {/* User Output */}
                      <CodeSnippet 
                        label="Your Output" 
                        code={receivedString} 
                        variant={isPassed ? 'emerald' : 'rose'} 
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="p-6 bg-slate-900 border-t border-slate-800 shadow-[0_-10px_15px_-5px_rgba(0,0,0,0.3)]">
        <button
          onClick={onRun}
          className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-2xl transition-all active:scale-[0.98]"
        >
          <Play size={18} className="fill-current" />
          Run Tests
        </button>
      </div>
    </div>
  );
});

Sidebar.displayName = 'Sidebar';
export default Sidebar;