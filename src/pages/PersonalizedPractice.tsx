import React from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  Zap, 
  Target, 
  History, 
  Play,
  ArrowRight,
  ChevronRight,
  Clock,
  ListTodo
} from 'lucide-react';
import { MOCK_MASTERY, MOCK_QUIZZES } from '../constants';
import { cn } from '../lib/utils';

export const PersonalizedPractice: React.FC<{ onStartQuiz: () => void }> = ({ onStartQuiz }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="relative p-10 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-600/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/20 flex items-center gap-2">
                <Sparkles className="size-3 text-white" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">AI-Powered Learning</span>
              </div>
            </div>
            <h2 className="text-4xl font-black text-white tracking-tight leading-tight mb-4">
              Personalized Practice Path
            </h2>
            <p className="text-indigo-100 text-lg leading-relaxed opacity-90">
              Our AI has analyzed your recent performance and identified key areas for improvement. Start a tailored session to bridge your knowledge gaps.
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-8">
              <button 
                onClick={onStartQuiz}
                className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:scale-105 transition-all flex items-center gap-2"
              >
                <Play className="size-4 fill-current" />
                Start Daily Session
              </button>
              <div className="flex items-center gap-4 text-white/80">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="size-8 rounded-full border-2 border-indigo-600 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      {i === 3 ? '+12' : ''}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold">1,240 students practicing now</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="size-48 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 flex flex-col items-center justify-center text-center shadow-2xl">
              <BrainCircuit className="size-16 text-white mb-4" />
              <p className="text-white text-xs font-bold uppercase tracking-widest">AI Engine Active</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Focus Areas */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Target className="text-rose-500 size-6" />
                Your Focus Areas
              </h3>
              <span className="text-xs text-slate-500 font-medium">Updated 2 hours ago</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_MASTERY.filter(m => m.isWeak).map((item) => (
                <div key={item.concept} className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 hover:border-rose-500/30 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="size-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                      <Zap className="size-5 text-rose-500" />
                    </div>
                    <span className="text-xs font-black text-rose-400">{item.mastery}% Mastery</span>
                  </div>
                  <h4 className="text-white font-bold mb-2">{item.concept}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6">{item.notes}</p>
                  <button className="w-full py-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold hover:bg-rose-500 hover:text-white transition-all">
                    Practice This Concept
                  </button>
                </div>
              ))}
              
              <div className="bg-slate-900/20 border border-dashed border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-indigo-500/50 transition-all">
                <div className="size-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PlusCircleIcon className="size-6 text-slate-500 group-hover:text-indigo-400" />
                </div>
                <p className="text-sm font-bold text-slate-400 group-hover:text-white transition-colors">Add Custom Focus Area</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <History className="text-indigo-500 size-6" />
              Recent Practice Quizzes
            </h3>
            <div className="space-y-4">
              {MOCK_QUIZZES.filter(q => q.type === 'AI-Personalized').map((quiz) => (
                <div key={quiz.id} className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between group hover:bg-white/5 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-xl bg-indigo-600/10 flex items-center justify-center">
                      <BrainCircuit className="size-6 text-indigo-500" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{quiz.title}</h4>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
                          <ListTodo className="size-3" />
                          {quiz.questionsCount} Questions
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
                          <Clock className="size-3" />
                          {quiz.durationMins} Mins
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="size-5 text-slate-600 group-hover:text-white transition-all group-hover:translate-x-1" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Learning Stats */}
        <div className="space-y-8">
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-white mb-6">Learning Velocity</h3>
            <div className="space-y-6">
              <VelocityItem label="Concepts Mastered" value="12" total="20" color="bg-emerald-500" />
              <VelocityItem label="Practice Hours" value="18.5" total="25" color="bg-indigo-500" />
              <VelocityItem label="Accuracy Rate" value="84" total="100" color="bg-amber-500" />
            </div>
            
            <div className="mt-10 p-4 rounded-2xl bg-indigo-600/10 border border-indigo-600/20">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="size-4 text-indigo-400" />
                <span className="text-xs font-bold text-white">AI Insight</span>
              </div>
              <p className="text-[11px] text-indigo-200/70 leading-relaxed">
                Your accuracy in "Integrals" has improved by 15% since last week. Keep focusing on "Area Under Curves" to reach mastery.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5 rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
            <h3 className="text-lg font-bold text-white mb-4">Weekly Challenge</h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">Complete 5 practice quizzes with {'>'}90% accuracy to earn the "Math Wizard" badge.</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white">Progress</span>
              <span className="text-xs font-bold text-indigo-400">3/5</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden mb-8">
              <div className="h-full bg-indigo-500 w-[60%] rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
            </div>
            <button className="w-full py-3 rounded-xl bg-white/5 text-white text-sm font-bold hover:bg-white/10 transition-all border border-white/10">
              View All Challenges
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const VelocityItem: React.FC<{ label: string; value: string | number; total: number; color: string }> = ({ label, value, total, color }) => {
  const percentage = (Number(value) / total) * 100;
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-slate-500 font-medium">{label}</span>
        <span className="text-white font-bold">{value}/{total}</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-1000", color)} 
          style={{ width: `${percentage}%` }} 
        />
      </div>
    </div>
  );
};

const PlusCircleIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
