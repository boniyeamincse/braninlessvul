
import React from 'react';
import { Bell, Search, User, Globe } from 'lucide-react';

const Topbar: React.FC = () => {
  return (
    <header className="h-16 bg-white/80 dark:bg-[#0a0a0b]/80 backdrop-blur-md border-b border-slate-200 dark:border-[#1a1a1b] fixed top-0 right-0 left-64 z-40 px-6 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-4 bg-slate-100 dark:bg-[#111112] px-4 py-2 rounded-lg border border-slate-200 dark:border-[#1a1a1b] w-96 group focus-within:border-emerald-500/50 transition-colors">
        <Search size={18} className="text-slate-400 dark:text-slate-500 group-focus-within:text-emerald-500 dark:group-focus-within:text-emerald-400" />
        <input 
          type="text" 
          placeholder="Search targets, CVEs, or tools..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-900 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-600"
        />
        <div className="text-[10px] bg-white dark:bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">CTRL K</div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">
          <Globe size={18} />
          <span className="text-xs font-medium uppercase tracking-wider">Public Node</span>
        </div>
        
        <div className="relative cursor-pointer text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white dark:border-[#0a0a0b] rounded-full"></span>
        </div>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-[#1a1a1b]">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Admin</p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">LEVEL 4 ACCESS</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center border-2 border-slate-200 dark:border-[#1a1a1b] shadow-lg">
            <User className="text-white" size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
