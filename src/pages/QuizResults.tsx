import React from 'react';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  BrainCircuit, 
  ArrowRight,
  TrendingUp,
  Target,
  ChevronRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { MOCK_MASTERY, MOCK_RECOMMENDATIONS } from '../constants';
import { cn } from '../lib/utils';

export const QuizResults: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold mb-4"
          >
            <ChevronRight className="size-4 rotate-180" />
            Back to Quizzes
          </button>
          <h2 className="text-3xl font-bold text-white tracking-tight">Quiz Results</h2>
          <p className="text-slate-400 mt-2">Advanced Calculus: Integrals & Derivatives • Oct 15, 2024</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-3 rounded-xl border border-white/5 text-slate-300 font-bold text-sm hover:bg-white/5 transition-all">
            Review Answers
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20">
            Download PDF
          </button>
        </div>
      </header>

      {/* Score Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-slate-900/40 border border-white/5 rounded-3xl p-10 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-indigo-500" />
          <div className="size-40 rounded-full border-8 border-slate-800 flex items-center justify-center relative mb-8">
            <div className="absolute inset-0 rounded-full border-8 border-emerald-500 border-t-transparent -rotate-45" />
            <div className="flex flex-col items-center">
              <span className="text-5xl font-black text-white">95</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Out of 100</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Excellent Work!</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            You've mastered most concepts in this quiz. Your performance is in the top 5% of your class.
          </p>
          
          <div className="grid grid-cols-2 gap-4 w-full mt-10">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Accuracy</p>
              <p className="text-xl font-bold text-white">19/20</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Time Spent</p>
              <p className="text-xl font-bold text-white">32m 14s</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          {/* Concept Mastery */}
          <section className="bg-slate-900/40 border border-white/5 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
              <Target className="text-indigo-500 size-6" />
              Concept Mastery
            </h3>
            <div className="space-y-8">
              {MOCK_MASTERY.map((item) => (
                <div key={item.concept} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{item.concept}</span>
                    <span className={cn(
                      "text-sm font-black",
                      item.mastery >= 90 ? "text-emerald-400" : item.mastery >= 70 ? "text-indigo-400" : "text-rose-400"
                    )}>
                      {item.mastery}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        item.mastery >= 90 ? "bg-emerald-500" : item.mastery >= 70 ? "bg-indigo-500" : "bg-rose-500"
                      )}
                      style={{ width: `${item.mastery}%` }}
                    />
                  </div>
                  {item.isWeak && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/5 border border-rose-500/10 mt-2">
                      <AlertCircle className="size-4 text-rose-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-rose-200/70 leading-relaxed">{item.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* AI Recommendations */}
          <section className="bg-indigo-600/10 border border-indigo-600/20 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Sparkles className="size-8 text-indigo-500/20" />
            </div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <BrainCircuit className="text-indigo-400 size-6" />
              AI Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_RECOMMENDATIONS.slice(0, 2).map((rec) => (
                <div key={rec.id} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group cursor-pointer">
                  <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{rec.title}</h4>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">{rec.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{rec.estimate}</span>
                    <ArrowRight className="size-4 text-slate-600 group-hover:text-white transition-all group-hover:translate-x-1" />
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
