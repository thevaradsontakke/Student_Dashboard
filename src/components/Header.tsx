import React from 'react';
import { Search, Bell, Plus, Command } from 'lucide-react';
import { MOCK_USER } from '../constants';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-md px-8 py-4">
      <div className="flex items-center justify-between gap-8">
        <div className="flex-1 max-w-xl">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="text-slate-500 group-focus-within:text-indigo-500 transition-colors size-5" />
            </div>
            <input 
              className="w-full bg-slate-900/50 border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 outline-none transition-all" 
              placeholder="Search courses, mentors, or activities..." 
              type="text"
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <div className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-slate-800 text-[10px] font-medium text-slate-500">
                <Command className="size-2.5" />
                <span>K</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2.5 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
            <Bell className="size-5" />
            <span className="absolute top-2.5 right-2.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          </button>
          
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all">
            <Plus className="size-4" />
            <span>New Enrollment</span>
          </button>
        </div>
      </div>
    </header>
  );
};
