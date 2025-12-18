
import React, { useEffect, useRef } from 'react';
import { TerminalLine } from '../types';

interface TerminalProps {
  lines: TerminalLine[];
  height?: string;
  title?: string;
}

const Terminal: React.FC<TerminalProps> = ({ lines, height = 'h-96', title = 'Console Output' }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const getLineColor = (type: TerminalLine['type']) => {
    switch (type) {
      case 'success': return 'text-emerald-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-amber-400';
      case 'input': return 'text-blue-400';
      default: return 'text-slate-300';
    }
  };

  return (
    <div className={`flex flex-col rounded-xl overflow-hidden border border-[#1a1a1b] bg-[#050505] shadow-2xl ${height}`}>
      <div className="bg-[#111112] px-4 py-2 border-bottom border-[#1a1a1b] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
          </div>
          <span className="text-xs font-mono text-slate-500 ml-2 uppercase tracking-widest">{title}</span>
        </div>
        <div className="text-[10px] mono text-slate-600">CONNECTED: 127.0.0.1</div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 mono text-sm space-y-1">
        {lines.map((line, idx) => (
          <div key={idx} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="text-slate-600 shrink-0">[{line.timestamp}]</span>
            {line.type === 'input' && <span className="text-emerald-500 shrink-0">$</span>}
            <span className={`${getLineColor(line.type)} break-all`}>{line.text}</span>
          </div>
        ))}
        {lines.length === 0 && (
          <div className="text-slate-700 italic">Waiting for command...</div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default Terminal;
