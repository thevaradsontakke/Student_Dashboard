import React from 'react';
import { 
  PlusCircle, 
  Key, 
  School, 
  ArrowRight,
  Users,
  GraduationCap,
  Trophy
} from 'lucide-react';
import { MOCK_CLASSROOMS } from '../constants';
import { cn } from '../lib/utils';

export const Classrooms: React.FC<{ onSelectClassroom: (id: string) => void }> = ({ onSelectClassroom }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">Classrooms</h2>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Manage your active enrollments, view course materials, and track your performance across different subjects.
        </p>
      </header>

      {/* Join Classroom Section */}
      <section>
        <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-indigo-600/10 transition-colors"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">Join a new classroom</h3>
              <p className="text-slate-500 text-sm mt-1">Received a code from your instructor? Enter it here to access the course content.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 size-5" />
                <input 
                  className="w-full sm:w-64 pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-slate-900/50 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/40 outline-none transition-all" 
                  placeholder="e.g. SL-123456" 
                  type="text"
                />
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2">
                <PlusCircle className="size-4" />
                <span>Join Class</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enrolled Classes Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <School className="text-indigo-500 size-6" />
            Enrolled Classes
          </h3>
          <span className="text-sm text-slate-500 font-medium">Showing {MOCK_CLASSROOMS.length} classes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_CLASSROOMS.map((classroom) => (
            <div key={classroom.id} className="bg-slate-900/40 border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group flex flex-col">
              <div className="h-32 relative overflow-hidden">
                <img 
                  src={classroom.bannerImage} 
                  alt={classroom.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg border border-white/20">
                    Active
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {classroom.title}
                </h4>
                
                <div className="flex items-center gap-2 mt-3">
                  <img 
                    src={classroom.instructorAvatar} 
                    alt={classroom.instructor} 
                    className="size-6 rounded-full object-cover"
                  />
                  <span className="text-sm text-slate-400">{classroom.instructor}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Quizzes</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <GraduationCap className="size-3.5 text-indigo-400" />
                      <p className="text-sm font-bold text-white">{classroom.quizzesCompleted} Completed</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Avg Score</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Trophy className="size-3.5 text-emerald-400" />
                      <p className={cn(
                        "text-sm font-bold",
                        classroom.avgScore > 0 ? "text-emerald-400" : "text-slate-500"
                      )}>
                        {classroom.avgScore > 0 ? `${classroom.avgScore}%` : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => onSelectClassroom(classroom.id)}
                  className="w-full mt-6 flex items-center justify-center gap-2 py-3 rounded-xl border border-indigo-600/20 text-white hover:bg-indigo-600 transition-all font-bold text-sm"
                >
                  Open Classroom
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
