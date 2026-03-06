import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Flag, 
  Clock, 
  Sigma, 
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';

export const QuizAttempt: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(5);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const questions = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 animate-in fade-in duration-500">
      {/* Quiz Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-600/20">
              <span className="material-symbols-outlined text-white text-2xl">functions</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Advanced Calculus: Integrals & Derivatives</h1>
              <div className="flex items-center gap-4 mt-1">
                <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-1/4 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">25% Complete (5/20)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Time Remaining</span>
              <div className="text-2xl font-mono font-black text-indigo-400 shadow-indigo-500/20 drop-shadow-[0_0_8px_rgba(79,70,229,0.4)] leading-none mt-1">
                42:18
              </div>
            </div>
            <div className="h-10 w-px bg-white/5" />
            <button 
              onClick={onComplete}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20"
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 py-10 flex gap-10 items-start">
        {/* Left Sidebar: Navigator */}
        <aside className="w-80 sticky top-28 space-y-8">
          <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((q) => (
                <button
                  key={q}
                  onClick={() => setCurrentQuestion(q)}
                  className={cn(
                    "w-11 h-11 flex items-center justify-center rounded-xl font-bold text-sm transition-all",
                    q < 5 ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" :
                    q === 5 ? "border-2 border-indigo-600 bg-indigo-600/10 text-indigo-400" :
                    "bg-slate-800/50 text-slate-500 hover:border-slate-600 border border-transparent"
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
            
            <div className="mt-10 flex flex-col gap-3">
              <LegendItem color="bg-indigo-600" label="Answered" />
              <LegendItem color="border border-indigo-600 bg-indigo-600/10" label="Current" />
              <LegendItem color="bg-slate-800" label="Unvisited" />
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-indigo-600/5 to-transparent">
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Need help? You can flag this question for later review. Remember to submit before the timer runs out.
            </p>
            <button className="w-full flex items-center justify-center gap-2 py-3.5 border border-white/10 rounded-xl text-sm font-bold text-slate-300 hover:bg-white/5 transition-all">
              <Flag className="size-4" />
              Flag for Review
            </button>
          </div>
        </aside>

        {/* Main Question Area */}
        <section className="flex-1 max-w-4xl space-y-8">
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
            
            <div className="flex items-center justify-between mb-10">
              <span className="px-4 py-1.5 bg-indigo-600/20 text-indigo-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-indigo-600/20">
                Question {currentQuestion} of 20
              </span>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Difficulty: Intermediate</span>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold leading-relaxed text-white">
                Evaluate the integral of <span className="font-mono bg-slate-800 px-2 py-1 rounded text-indigo-400 mx-1">sin(x)cos(x) dx</span> from 0 to π/2.
              </h2>
            </div>

            <div className="space-y-4 mb-14">
              {['1/2', '1', '0', 'π/4'].map((option) => (
                <label 
                  key={option}
                  className={cn(
                    "group flex items-center gap-5 p-6 rounded-2xl border transition-all cursor-pointer",
                    selectedOption === option 
                      ? "bg-indigo-600/10 border-indigo-600" 
                      : "bg-slate-800/30 border-white/5 hover:border-white/20"
                  )}
                  onClick={() => setSelectedOption(option)}
                >
                  <div className={cn(
                    "size-6 rounded-full border-2 flex items-center justify-center transition-all",
                    selectedOption === option ? "border-indigo-500 bg-indigo-500" : "border-slate-600"
                  )}>
                    {selectedOption === option && <div className="size-2 rounded-full bg-white" />}
                  </div>
                  <span className={cn(
                    "text-lg font-medium transition-colors",
                    selectedOption === option ? "text-white" : "text-slate-300 group-hover:text-white"
                  )}>{option}</span>
                </label>
              ))}
            </div>

            <div className="pt-10 border-t border-white/5 flex items-center justify-between">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-500 hover:text-white hover:bg-white/5 transition-all">
                <ChevronLeft className="size-5" />
                Previous Question
              </button>
              <button className="flex items-center gap-2 px-10 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black transition-all shadow-xl shadow-indigo-600/20">
                Save and Next
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          {/* Short Answer Field */}
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-10">
            <div className="mb-8">
              <h3 className="text-lg font-bold text-white mb-2">Short Answer Field</h3>
              <p className="text-sm text-slate-500">For questions requiring manual entry, use the input box below.</p>
            </div>
            <textarea 
              className="w-full h-40 bg-slate-950 border border-white/5 rounded-2xl p-6 text-white focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-700 resize-none" 
              placeholder="Type your explanation or final value here..."
            />
            <div className="mt-4 flex justify-end">
              <button className="text-indigo-400 text-sm font-bold hover:underline">Clear Answer</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-[1440px] mx-auto px-8 py-12 text-center">
        <p className="text-slate-600 text-[10px] tracking-[0.2em] font-black uppercase">
          Powered by SmartLearn Assessment Engine • Secure Environment Active
        </p>
      </footer>
    </div>
  );
};

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
    <div className={cn("size-3 rounded-sm", color)} />
    <span>{label}</span>
  </div>
);
