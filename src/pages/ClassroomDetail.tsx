import React from 'react';
import { 
  ChevronLeft, 
  Users, 
  GraduationCap, 
  Trophy, 
  Clock, 
  AlertCircle,
  Play,
  FileText,
  BrainCircuit,
  ArrowRight,
  MoreVertical,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { MOCK_CLASSROOMS, MOCK_QUIZZES, MOCK_MASTERY } from '../constants';
import { cn } from '../lib/utils';

export const ClassroomDetail: React.FC<{ classroomId: string; onBack: () => void }> = ({ classroomId, onBack }) => {
  const classroom = MOCK_CLASSROOMS.find(c => c.id === classroomId) || MOCK_CLASSROOMS[0];
  const quizzes = MOCK_QUIZZES.filter(q => q.classroomId === classroomId || q.classroomId === 'c1');

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="relative h-64 rounded-3xl overflow-hidden group">
        <img 
          src={classroom.bannerImage} 
          alt={classroom.title} 
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
        
        <div className="absolute top-6 left-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl text-white text-sm font-bold hover:bg-black/40 transition-all"
          >
            <ChevronLeft className="size-4" />
            Back to Classrooms
          </button>
        </div>

        <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg">
                {classroom.code}
              </span>
              <span className="text-slate-300 text-sm font-medium">{classroom.subject}</span>
            </div>
            <h2 className="text-4xl font-black text-white tracking-tight">{classroom.title}</h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Students</span>
              <div className="flex items-center gap-2 text-white font-bold">
                <Users className="size-4 text-indigo-400" />
                {classroom.studentsCount}
              </div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Avg Score</span>
              <div className="flex items-center gap-2 text-white font-bold">
                <Trophy className="size-4 text-emerald-400" />
                {classroom.avgScore}%
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Progress & Weak Concepts */}
        <div className="space-y-8">
          <section className="bg-slate-900/40 border border-white/5 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-white mb-6">Class Progress</h3>
            <div className="relative size-48 mx-auto mb-8">
              <svg className="size-full" viewBox="0 0 100 100">
                <circle className="text-slate-800 stroke-current" strokeWidth="8" fill="transparent" r="40" cx="50" cy="50" />
                <circle 
                  className="text-indigo-500 stroke-current transition-all duration-1000" 
                  strokeWidth="8" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={251.2 * (1 - 0.75)} 
                  strokeLinecap="round" 
                  fill="transparent" 
                  r="40" cx="50" cy="50" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-white">75%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Completed</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Quizzes Taken</span>
                <span className="text-white font-bold">12/16</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Assignments</span>
                <span className="text-white font-bold">8/8</span>
              </div>
            </div>
          </section>

          <section className="bg-slate-900/40 border border-white/5 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Weak Concepts</h3>
              <AlertCircle className="size-5 text-rose-500" />
            </div>
            <div className="space-y-4">
              {MOCK_MASTERY.filter(m => m.isWeak).map(item => (
                <div key={item.concept} className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-white">{item.concept}</span>
                    <span className="text-xs font-bold text-rose-400">{item.mastery}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[45%] rounded-full" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all">
              Start Practice Session
            </button>
          </section>
        </div>

        {/* Right Column: Quizzes & Materials */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="text-indigo-500 size-6" />
                Quizzes & Assessments
              </h3>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
                  <MoreVertical className="size-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div key={quiz.id} className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-indigo-500/30 transition-all">
                  <div className="flex items-center gap-5">
                    <div className={cn(
                      "size-14 rounded-2xl flex items-center justify-center shrink-0",
                      quiz.status === 'Submitted' ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-600/10 text-indigo-500"
                    )}>
                      {quiz.status === 'Submitted' ? <CheckCircle2 className="size-7" /> : <FileText className="size-7" />}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{quiz.title}</h4>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="size-3.5" />
                          {quiz.durationMins} Mins
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <AlertCircle className="size-3.5" />
                          {quiz.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {quiz.status === 'Submitted' ? (
                      <div className="text-right mr-4">
                        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Score</p>
                        <p className="text-xl font-black text-emerald-400">{quiz.score}%</p>
                      </div>
                    ) : (
                      <div className="text-right mr-4">
                        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Due Date</p>
                        <p className="text-sm font-bold text-white">{quiz.dueDate}</p>
                      </div>
                    )}
                    <button className={cn(
                      "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                      quiz.status === 'Submitted' 
                        ? "bg-slate-800 text-slate-300 hover:bg-slate-700" 
                        : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20"
                    )}>
                      {quiz.status === 'Submitted' ? 'View Result' : 'Start Quiz'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-indigo-600/10 border border-indigo-600/20 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <BrainCircuit className="size-12 text-indigo-500/20" />
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">AI-Generated Practice</h3>
                <p className="text-indigo-200/70 text-sm leading-relaxed max-w-md">
                  Based on your performance in this classroom, our AI has prepared a set of practice questions to help you master "Integrals".
                </p>
              </div>
              <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center gap-2 shrink-0">
                <Play className="size-4 fill-current" />
                Start AI Practice
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
