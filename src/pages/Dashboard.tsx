import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Trophy,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { 
  MOCK_USER, 
  MOCK_PERFORMANCE, 
  MOCK_QUIZZES, 
  MOCK_RECOMMENDATIONS 
} from '../constants';
import { cn } from '../lib/utils';

export const Dashboard: React.FC<{ onSelectClassroom: (id: string) => void; onStartQuiz: () => void }> = ({ onSelectClassroom, onStartQuiz }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back, {MOCK_USER.name.split(' ')[0]}! 👋</h2>
        <p className="text-slate-400 mt-1">You have 3 quizzes coming up this week. You're doing great!</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Enrolled Classes" 
          value="8" 
          trend="+1 new" 
          icon={BookOpen} 
          color="indigo" 
        />
        <StatCard 
          label="Quizzes Completed" 
          value="24" 
          trend="+3 weekly" 
          icon={CheckCircle2} 
          color="emerald" 
        />
        <StatCard 
          label="Average Score" 
          value="92%" 
          trend="↑ 2.5%" 
          icon={Trophy} 
          color="amber" 
        />
        <StatCard 
          label="Weak Concepts" 
          value="4" 
          trend="↓ 1 resolved" 
          icon={TrendingUp} 
          color="rose" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Upcoming Quizzes */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Upcoming Quizzes</h3>
              <button className="text-indigo-400 text-sm font-bold hover:underline">View Schedule</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_QUIZZES.slice(0, 2).map((quiz) => (
                <div 
                  key={quiz.id} 
                  onClick={onStartQuiz}
                  className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="size-16 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=256&h=256&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-50" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{quiz.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{quiz.classroomName}</p>
                      <div className="flex items-center gap-2 mt-2 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                        <Clock className="size-3" />
                        <span>{quiz.dueDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Improvement Trend Chart */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Improvement Trend</h3>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-indigo-500" />
                <span className="text-xs text-slate-400 font-medium">Performance Index</span>
              </div>
            </div>
            <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_PERFORMANCE}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="week" 
                    stroke="#64748b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#6366f1' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          {/* Recent Results */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6">Recent Results</h3>
            <div className="space-y-3">
              {MOCK_QUIZZES.filter(q => q.status === 'Submitted').map((quiz) => (
                <div key={quiz.id} className="flex items-center gap-4 p-4 bg-slate-900/40 border border-white/5 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
                  <div className={cn(
                    "size-12 rounded-xl flex items-center justify-center font-bold text-lg",
                    quiz.score && quiz.score > 90 ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"
                  )}>
                    {quiz.score}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white text-sm font-bold truncate">{quiz.title}</h4>
                    <p className="text-slate-500 text-[10px] mt-0.5 uppercase font-bold tracking-wider">2 days ago</p>
                  </div>
                  <ChevronRight className="size-4 text-slate-600 group-hover:text-white transition-colors" />
                </div>
              ))}
            </div>
          </section>

          {/* Recommended for You */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6">Recommended for You</h3>
            <div className="space-y-4">
              {MOCK_RECOMMENDATIONS.slice(0, 2).map((rec) => (
                <div key={rec.id} className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2">
                    <span className="bg-indigo-600/20 text-indigo-400 text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded italic">Personalized</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Focus Area</span>
                    <h4 className="text-white font-bold leading-tight group-hover:text-indigo-400 transition-colors">{rec.title}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold">
                        <Clock className="size-3" />
                        <span>15 min</span>
                      </div>
                      <div className="flex items-center gap-1 text-indigo-400 text-[10px] font-bold">
                        <Sparkles className="size-3" />
                        <span>+50 XP</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  icon: any;
  color: 'indigo' | 'emerald' | 'amber' | 'rose';
}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, icon: Icon, color }) => {
  const colors = {
    indigo: "bg-indigo-500/10 text-indigo-500",
    emerald: "bg-emerald-500/10 text-emerald-500",
    amber: "bg-amber-500/10 text-amber-500",
    rose: "bg-rose-500/10 text-rose-500",
  };

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 hover:bg-white/5 transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("size-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", colors[color])}>
          <Icon className="size-6" />
        </div>
        <span className={cn("text-xs font-bold", color === 'rose' ? "text-rose-400" : "text-emerald-400")}>{trend}</span>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{label}</p>
        <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
      </div>
    </div>
  );
};
