import { useState, useEffect } from 'react';
import { BarChart3, CheckCircle2, Clock, Circle, Download, X } from 'lucide-react';
import { getProgress, getStatistics, getUser } from '../utils/progressTracking';
import { exportResultsToPDF } from '../utils/pdfExport';

const STATUS_MAP = {
  completed: { colorClass: 'text-emerald-400', icon: CheckCircle2, text: 'Completed' },
  in_progress: { colorClass: 'text-amber-400', icon: Clock, text: 'In Progress' },
  not_started: { colorClass: 'text-slate-400', icon: Circle, text: 'Not Started' }
};

const ProgressDashboard = ({ isOpen, onClose, questions, currentResults }) => {
  const [data, setData] = useState({ progress: {}, stats: null, user: null });

  useEffect(() => {
    if (isOpen) {
      setData({
        progress: getProgress(),
        stats: getStatistics(questions),
        user: getUser()
      });
    }
  }, [isOpen, questions]);

  const handleExportPDF = () => {
    if (data.user && data.stats) {
      exportResultsToPDF(data.user, questions, data.progress, currentResults);
    }
  };

  if (!isOpen || !data.stats) return null;

  const { stats, progress } = data;
  
  // Logic for the Completion Card
  const isFullyCompleted = stats.completionRate === 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors z-10">
          <X size={18} />
        </button>

        <div className="p-8">
          <header className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/20 p-3 rounded-lg"><BarChart3 className="text-emerald-400" size={24} /></div>
              <h2 className="text-2xl font-bold text-white">Progress Dashboard</h2>
            </div>
            <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">
              <Download size={18} /> Export PDF
            </button>
          </header>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total', value: stats.total, color: 'text-white', icon: Circle, iconColor: 'text-slate-400' },
              { label: 'Completed', value: stats.completed, color: 'text-emerald-400', icon: CheckCircle2, iconColor: 'text-emerald-400' },
              { label: 'In Progress', value: stats.inProgress, color: 'text-amber-400', icon: Clock, iconColor: 'text-amber-400' },
              // Logic: If 100%, use CheckCircle2 and emerald color; otherwise use default Circle
              { 
                label: 'Completion', 
                value: `${stats.completionRate}%`, 
                color: isFullyCompleted ? 'text-emerald-400' : 'text-white', 
                icon: isFullyCompleted ? CheckCircle2 : Circle, 
                iconColor: isFullyCompleted ? 'text-emerald-400' : 'text-slate-400' 
              }
            ].map((card, i) => (
              <div key={i} className={`bg-slate-700/50 p-4 rounded-lg border transition-colors ${isFullyCompleted && i === 3 ? 'border-emerald-500/50' : 'border-slate-600'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <card.icon className={card.iconColor} size={20} />
                  <p className="text-sm text-slate-400">{card.label}</p>
                </div>
                <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Overall Progress</span>
              <span className={isFullyCompleted ? "text-emerald-400 font-bold" : ""}>
                {stats.completed} / {stats.total} questions
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-700 ${isFullyCompleted ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-gradient-to-r from-emerald-500 to-emerald-600'}`} 
                style={{ width: `${stats.completionRate}%` }} 
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white mb-4">Question Status</h3>
            {questions.map((question, index) => {
              const qStatus = progress[question.id]?.status || 'not_started';
              const config = STATUS_MAP[qStatus.toLowerCase().replace(' ', '_')] || STATUS_MAP.not_started;
              const Icon = config.icon;

              return (
                <div key={question.id} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                  <div className="flex items-center gap-3">
                    <Icon className={config.colorClass} size={20} />
                    <div>
                      <p className="text-white font-medium">{index + 1}. {question.title}</p>
                      {progress[question.id] && (
                        <p className="text-xs text-slate-400 mt-1">{progress[question.id].attempts} attempt{progress[question.id].attempts !== 1 ? 's' : ''}</p>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs font-medium ${config.colorClass}`}>{config.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;