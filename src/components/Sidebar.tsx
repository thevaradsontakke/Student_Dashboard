import React from 'react';
import { 
  LayoutDashboard, 
  School, 
  GraduationCap, 
  Sparkles, 
  BarChart3, 
  Settings, 
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MOCK_USER } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'classrooms', label: 'Classrooms', icon: School },
    { id: 'quizzes', label: 'Quizzes', icon: GraduationCap },
    { id: 'practice', label: 'Personalized Practice', icon: Sparkles },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 h-full flex flex-col bg-[#0F172A] border-r border-white/5 p-6 shrink-0">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="size-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
          <School className="text-white size-6" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-white text-lg font-bold tracking-tight leading-tight">SmartLearn</h1>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Premium Education</p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              activeTab === item.id 
                ? "bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 shadow-[0_0_15px_rgba(79,70,229,0.1)]" 
                : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
            )}
          >
            <item.icon className={cn("size-5 transition-transform group-hover:scale-110", activeTab === item.id && "text-indigo-500")} />
            <span className={cn("text-sm", activeTab === item.id ? "font-bold" : "font-medium")}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-white/5 pt-6">
        <button className="group flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-all duration-200">
          <Settings className="size-5" />
          <span className="text-sm font-medium">Settings</span>
        </button>
        
        <div className="mt-4 flex items-center gap-3 px-3 py-3 bg-white/5 rounded-2xl border border-white/5">
          <img 
            src={MOCK_USER.avatar} 
            alt={MOCK_USER.name} 
            className="size-9 rounded-full border border-white/10 object-cover"
          />
          <div className="flex flex-col min-w-0">
            <p className="text-white text-sm font-semibold truncate">{MOCK_USER.name}</p>
            <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-wider">{MOCK_USER.plan} Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
