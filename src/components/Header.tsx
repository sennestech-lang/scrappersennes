import React, { useEffect, useState } from 'react';
import { Database, Search, LayoutDashboard, Zap, Users, Send, MessageCircle, Wifi, WifiOff } from 'lucide-react';
import { api } from '../services/api';

interface HeaderProps {
  activeTab: 'search' | 'dashboard' | 'people' | 'email' | 'whatsapp';
  onNavigate: (tab: 'search' | 'dashboard' | 'people' | 'email' | 'whatsapp') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onNavigate }) => {
  const [backendStatus, setBackendStatus] = useState<'online' | 'offline'>('offline');

  useEffect(() => {
    const check = async () => {
      const isOnline = await api.checkHealth();
      setBackendStatus(isOnline ? 'online' : 'offline');
    };
    check();
    const interval = setInterval(check, 10000); // Verifica a cada 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => onNavigate('search')}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
              <div className="relative bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                <Database className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">
                SennesScrapper
              </span>
              <span className="text-[10px] font-semibold text-blue-600 tracking-widest uppercase">Intelligence Suite</span>
            </div>
          </div>
          
          {/* Navegação Central */}
          <nav className="flex items-center p-1 bg-gray-100/50 rounded-xl border border-gray-200/50 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => onNavigate('search')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'search' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Search className="w-4 h-4" /> Empresas
            </button>
            <button 
              onClick={() => onNavigate('people')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'people' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Users className="w-4 h-4" /> Pessoas
            </button>
            <button 
              onClick={() => onNavigate('whatsapp')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'whatsapp' 
                  ? 'bg-white text-green-600 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </button>
            <button 
              onClick={() => onNavigate('email')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'email' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Send className="w-4 h-4" /> Cold Mail
            </button>
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
          </nav>

          {/* Status Indicator */}
          <div className="flex items-center gap-4">
             {backendStatus === 'online' ? (
               <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full transition-all">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <Wifi className="w-3 h-3" /> Python: Online
                  </span>
               </div>
             ) : (
               <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full opacity-70 hover:opacity-100 transition-all" title="Rode 'python app.py' na pasta backend">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span className="text-xs font-semibold text-gray-500 flex items-center gap-1">
                    <WifiOff className="w-3 h-3" /> Python: Offline
                  </span>
               </div>
             )}
          </div>
        </div>
      </div>
    </header>
  );
};
