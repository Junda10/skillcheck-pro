import { useState, useEffect } from 'react';
import { BarChart3, CheckCircle2, Clock, Circle, Download, X } from 'lucide-react';
import { getProgress, getStatistics, getUser } from '../utils/progressTracking';
import { exportResultsToPDF } from '../utils/pdfExport';

const ProgressDashboard = ({ isOpen, onClose, questions, currentResults }) => {
  const [progress, setProgress] = useState({});
  const [stats, setStats] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setProgress(getProgress());
      setStats(getStatistics(questions));
      setUser(getUser());
    }
  }, [isOpen, questions]);

  const handleExportPDF = () => {
    if (user && stats) {
      exportResultsToPDF(user, questions, progress, currentResults);
    }
  };

  if (!isOpen || !stats) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors z-10"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/20 p-3 rounded-lg">
                <BarChart3 className="text-emerald-400" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Progress Dashboard</h2>
            </div>
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <Download size={18} />
              Export PDF
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              <div className="flex items-center gap-2 mb-2">
                <Circle className="text-slate-400" size={20} />
                <p className="text-sm text-slate-400">Total</p>
              </div>
              <p className="text-2xl font-bold text-white">{stats.total}</p>
            </div>

            <div className="bg-emerald-900/20 p-4 rounded-lg border border-emerald-500/50">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-emerald-400" size={20} />
                <p className="text-sm text-emerald-400">Completed</p>
              </div>
              <p className="text-2xl font-bold text-emerald-400">{stats.completed}</p>
            </div>

            <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-500/50">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="text-amber-400" size={20} />
                <p className="text-sm text-amber-400">In Progress</p>
              </div>
              <p className="text-2xl font-bold text-amber-400">{stats.inProgress}</p>
            </div>

            <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              <div className="flex items-center gap-2 mb-2">
                <Circle className="text-slate-400" size={20} />
                <p className="text-sm text-slate-400">Completion</p>
              </div>
              <p className="text-2xl font-bold text-white">{stats.completionRate}%</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Overall Progress</span>
              <span>{stats.completed} / {stats.total} questions</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${stats.completionRate}%` }}
              />
            </div>
          </div>

          {/* Question List */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Question Status</h3>
            <div className="space-y-2">
              {questions.map((question, index) => {
                const qProgress = progress[question.id];
                const status = qProgress?.status || 'not_started';
                
                const statusConfig = {
                  completed: { colorClass: 'text-emerald-400', icon: CheckCircle2, text: 'Completed' },
                  in_progress: { colorClass: 'text-amber-400', icon: Clock, text: 'In Progress' },
                  not_started: { colorClass: 'text-slate-400', icon: Circle, text: 'Not Started' }
                };
                
                const config = statusConfig[status];
                const Icon = config.icon;
                
                return (
                  <div
                    key={question.id}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-slate-600"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={config.colorClass} size={20} />
                      <div>
                        <p className="text-white font-medium">{index + 1}. {question.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          {qProgress && (
                            <span className="text-xs text-slate-400">
                              {qProgress.attempts} attempt{qProgress.attempts !== 1 ? 's' : ''}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs font-medium ${config.colorClass}`}>
                      {config.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
