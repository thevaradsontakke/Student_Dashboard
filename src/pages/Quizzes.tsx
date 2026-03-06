import React from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  ChevronDown, 
  ListTodo, 
  Timer, 
  SignalHigh, 
  SignalMedium, 
  SignalLow,
  CheckCircle2,
  BrainCircuit,
  ArrowRight
} from 'lucide-react';
import { MOCK_QUIZZES } from '../constants';
import { cn } from '../lib/utils';

export const Quizzes: React.FC<{ onStartQuiz: () => void; onShowResults: () => void }> = ({ onStartQuiz, onShowResults }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Quizzes</h2>
          <p className="text-slate-400 mt-2">Manage your assessments and track your progress through interactive evaluations.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 flex items-center gap-2 self-start">
          <Plus className="size-4" />
          Create Quiz
        </button>
      </header>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-6 p-2">
        <FilterSelect label="Classroom" options={['All Classes', 'Advanced Mathematics', 'Quantum Physics', 'English Literature']} />
        <FilterSelect label="Status" options={['All Status', 'Not Started', 'In Progress', 'Submitted']} />
        <FilterSelect label="Type" options={['All Types', 'Standard', 'AI-Personalized']} />
      </div>

      {/* Quiz Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_QUIZZES.map((quiz) => (
          <div 
            key={quiz.id} 
            className={cn(
              "group relative bg-slate-900/40 border rounded-2xl overflow-hidden transition-all duration-300 shadow-xl",
              quiz.status === 'Submitted' ? "border-white/5 opacity-80" : "border-white/5 hover:border-indigo-500/50"
            )}
          >
            {quiz.type === 'AI-Personalized' && (
              <div className="absolute top-0 right-0 p-3">
                <div className="flex items-center gap-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-[10px] text-white font-black uppercase px-2 py-0.5 rounded italic shadow-lg shadow-indigo-600/20">
                  <BrainCircuit className="size-2.5" />
                  AI Gen
                </div>
              </div>
            )}

            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <StatusBadge status={quiz.status} />
                <span className="text-xs text-slate-500 font-medium">
                  {quiz.status === 'Submitted' ? `Graded ${quiz.dueDate.split(',')[0]}` : `Due: ${quiz.dueDate}`}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                {quiz.title}
              </h3>
              <p className="text-sm text-slate-500 mb-6">{quiz.classroomName}</p>

              <div className="flex flex-wrap items-center gap-y-3 gap-x-5 mb-8 border-y border-white/5 py-5">
                <div className="flex items-center gap-2 text-slate-400">
                  <ListTodo className="size-4" />
                  <span className="text-xs font-medium">{quiz.questionsCount} Questions</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Timer className="size-4" />
                  <span className="text-xs font-medium">{quiz.durationMins} Mins</span>
                </div>
                <DifficultyBadge difficulty={quiz.difficulty} />
              </div>

              <div className="mt-auto">
                {quiz.status === 'Submitted' ? (
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Score</span>
                      <span className="text-xl font-black text-emerald-400">{quiz.score}%</span>
                    </div>
                    <button 
                      onClick={onShowResults}
                      className="bg-slate-800 text-slate-300 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-700 transition-all"
                    >
                      View Result
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={onStartQuiz}
                    className={cn(
                      "w-full py-3 rounded-xl text-sm font-bold transition-all shadow-lg",
                      quiz.status === 'In Progress' 
                        ? "bg-indigo-600/20 text-indigo-400 border border-indigo-600/30 hover:bg-indigo-600 hover:text-white" 
                        : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/20"
                    )}
                  >
                    {quiz.status === 'In Progress' ? 'Continue Quiz' : quiz.type === 'AI-Personalized' ? 'Start Practice' : 'Start Quiz'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Improvement Banner */}
      <section className="mt-16 p-8 bg-slate-900/40 border border-indigo-500/10 rounded-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h4 className="text-xl font-bold text-white mb-2">Want to improve your performance?</h4>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
              Our AI engine analyzes your previous quiz attempts to generate personalized study plans and practice questions specifically tailored to your weak points.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i}`} 
                  alt="" 
                  className="size-10 rounded-full border-2 border-slate-900 object-cover"
                />
              ))}
              <div className="size-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400">+1.2k</div>
            </div>
            <button className="bg-indigo-600/20 text-indigo-400 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all">
              Go to Practice
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const FilterSelect: React.FC<{ label: string; options: string[] }> = ({ label, options }) => (
  <div className="flex items-center gap-3">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</label>
    <div className="relative">
      <select className="appearance-none bg-slate-900/50 border border-white/5 rounded-xl px-4 py-2 pr-10 text-sm text-slate-200 focus:ring-1 focus:ring-indigo-500 outline-none transition-all cursor-pointer min-w-[140px]">
        {options.map(opt => <option key={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 size-4" />
    </div>
  </div>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles = {
    'In Progress': "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-[0_0_15px_rgba(79,70,229,0.1)]",
    'Not Started': "bg-slate-800 text-slate-400 border-slate-700/50",
    'Submitted': "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  }[status];

  return (
    <span className={cn("px-3 py-1 border rounded-full text-[10px] font-black uppercase tracking-widest", styles)}>
      {status}
    </span>
  );
};

const DifficultyBadge: React.FC<{ difficulty: string }> = ({ difficulty }) => {
  const Icon = {
    'Easy': SignalLow,
    'Medium': SignalMedium,
    'Hard': SignalHigh,
  }[difficulty] as any;

  const colors = {
    'Easy': "text-emerald-400/80",
    'Medium': "text-indigo-400/80",
    'Hard': "text-amber-400/80",
  }[difficulty];

  return (
    <div className={cn("flex items-center gap-1.5", colors)}>
      <Icon className="size-4" />
      <span className="text-xs font-bold">{difficulty}</span>
    </div>
  );
};
