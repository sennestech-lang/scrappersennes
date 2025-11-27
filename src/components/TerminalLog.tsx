import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

interface TerminalLogProps {
  logs: string[];
  isVisible: boolean;
}

export const TerminalLog: React.FC<TerminalLogProps> = ({ logs, isVisible }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  if (!isVisible) return null;

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-800 mb-6 font-mono text-sm">
      <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
        <Terminal className="w-4 h-4 text-green-400" />
        <span className="text-gray-300 font-medium">Console de Extração</span>
        <div className="ml-auto flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
      </div>
      <div className="p-4 h-48 overflow-y-auto space-y-2 text-gray-300">
        {logs.map((log, index) => (
          <div key={index} className="flex gap-2 animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="text-green-500">➜</span>
            <span className="text-blue-400">[{new Date().toLocaleTimeString()}]</span>
            <span>{log}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
