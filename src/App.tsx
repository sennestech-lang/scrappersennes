import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FilterPanel } from './components/FilterPanel';
import { ResultsTable } from './components/ResultsTable';
import { TerminalLog } from './components/TerminalLog';
import { Dashboard } from './components/Dashboard';
import { PeopleSearch } from './components/PeopleSearch';
import { EmailSender } from './components/EmailSender';
import { WhatsAppHunter } from './components/WhatsApp'; 
import { Lead, SearchFilters, DashboardStats } from './types';
import { api } from './services/api';
import { Sparkles, ArrowRight, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'dashboard' | 'people' | 'email' | 'whatsapp'>('search');
  
  const [filters, setFilters] = useState<SearchFilters>({
    keywords: '',
    location: '',
    state: '',
    segment: '',
    employeeRange: '',
    revenueRange: '',
    limit: 50,
    radius: 10,
    minRating: 0,
    mustHaveWebsite: false,
    mustHaveEmail: false,
    mustHavePhone: false,
    sortBy: 'relevance'
  });

  const [isSearching, setIsSearching] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const updateDashboard = async () => {
      const newStats = await api.getStats(leads);
      setStats(newStats);
    };
    updateDashboard();
  }, [leads]);

  const handleSearch = async () => {
    setIsSearching(true);
    // NÃO limpamos os leads anteriores imediatamente para permitir acumulação,
    // mas limpamos logs e progresso da nova operação.
    setLogs([]);
    setProgress(0);
    
    setLogs(prev => [...prev, `[SYSTEM] Inicializando SennesScrapper Engine v4.0 (Full Suite)...`]);
    setLogs(prev => [...prev, `[TARGET] Alvo: "${filters.keywords}" em "${filters.location || 'Brasil'}" (Raio: ${filters.radius}km)`]);

    try {
      const newLeads = await api.searchLeads(
        filters,
        (log) => setLogs(prev => [...prev, log]),
        (prog) => setProgress(prog)
      );

      // LÓGICA DE DEDUPLICAÇÃO PARA EMPRESAS
      setLeads(prevLeads => {
         const existingCNPJs = new Set(prevLeads.map(l => l.cnpj));
         const existingNames = new Set(prevLeads.map(l => l.companyName));
         
         const uniqueNewLeads = newLeads.filter(l => {
            // Verifica se já existe CNPJ (se tiver) ou Nome da empresa
            const hasCNPJ = l.cnpj && existingCNPJs.has(l.cnpj);
            const hasName = existingNames.has(l.companyName);
            return !hasCNPJ && !hasName;
         });

         if (uniqueNewLeads.length < newLeads.length) {
            setLogs(prev => [...prev, `[DEDUPLICATION] ${newLeads.length - uniqueNewLeads.length} empresas duplicadas removidas.`]);
         }

         return [...prevLeads, ...uniqueNewLeads];
      });

      setLogs(prev => [...prev, `[COMPLETE] Operação finalizada. Total na tabela: ${leads.length + newLeads.length}`]);
      
    } catch (error) {
      setLogs(prev => [...prev, `[CRITICAL] Erro na comunicação com o núcleo de processamento.`]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearLeads = () => {
    if(confirm("Deseja limpar todos os dados da tabela atual?")) {
      setLeads([]);
      setLogs([]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Header activeTab={activeTab} onNavigate={setActiveTab} />
      
      <main className={(activeTab === 'people' || activeTab === 'email' || activeTab === 'whatsapp') ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"}>
        
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard stats={stats} />
            </motion.div>
          )}

          {activeTab === 'people' && (
            <motion.div
              key="people"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <PeopleSearch />
            </motion.div>
          )}

          {activeTab === 'whatsapp' && (
            <motion.div
              key="whatsapp"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <WhatsAppHunter />
            </motion.div>
          )}

          {activeTab === 'email' && (
            <motion.div
              key="email"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <EmailSender />
            </motion.div>
          )}

          {activeTab === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Section */}
              <div className="text-center mb-12 pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Nova Engine de Extração Disponível
                </div>
                <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
                  Sennes<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Scrapper</span>
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                  A ferramenta definitiva para inteligência comercial. Extraia dados públicos, valide contatos e enriqueça seu CRM com precisão cirúrgica.
                </p>
              </div>

              <FilterPanel 
                filters={filters} 
                setFilters={setFilters} 
                onSearch={handleSearch}
                isSearching={isSearching}
              />

              {isSearching && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-8 bg-white p-6 rounded-2xl border border-blue-100 shadow-lg shadow-blue-500/5"
                >
                  <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      Processando Dados...
                    </span>
                    <span className="text-blue-600">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">Isso pode levar alguns minutos dependendo do volume de dados.</p>
                </motion.div>
              )}

              <TerminalLog logs={logs} isVisible={logs.length > 0} />

              {leads.length > 0 && (
                <div className="flex justify-end mb-2">
                   <button 
                     onClick={handleClearLeads}
                     className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-medium"
                   >
                     <Trash2 className="w-3 h-3" /> Limpar Resultados Anteriores
                   </button>
                </div>
              )}

              <ResultsTable leads={leads} />

              {leads.length === 0 && !isSearching && logs.length === 0 && (
                <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-gray-300 shadow-sm">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <Sparkles className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Pronto para começar?</h3>
                  <p className="text-gray-500 max-w-md mx-auto mb-8">
                    Configure os filtros acima e inicie a extração para visualizar os leads qualificados aqui.
                  </p>
                  <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Configurar Filtros <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
