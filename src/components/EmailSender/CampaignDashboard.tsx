import React, { useState, useEffect } from 'react';
import { SmtpAccount, EmailTemplate, Campaign, Recipient } from '../../types';
import { Play, Pause, BarChart3, Send, AlertTriangle } from 'lucide-react';

interface CampaignDashboardProps {
  accounts: SmtpAccount[];
  templates: EmailTemplate[];
  recipients: Recipient[]; // Recebe a lista do seletor
}

export const CampaignDashboard: React.FC<CampaignDashboardProps> = ({ accounts, templates, recipients }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const createCampaign = () => {
    if (accounts.length === 0) return alert("Erro: Adicione pelo menos uma conta SMTP.");
    if (templates.length === 0) return alert("Erro: Crie uma template de email.");
    if (recipients.length === 0) return alert("Erro: A lista de destinatários está vazia.");

    const newCampaign: Campaign = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Campanha #${campaigns.length + 1} (${new Date().toLocaleDateString()})`,
      status: 'draft',
      recipients: [...recipients], // Copia a lista atual
      totalLeads: recipients.length,
      sentCount: 0,
      openedCount: 0,
      clickedCount: 0,
      smtpAccountsIds: accounts.map(a => a.id),
      templateId: templates[0].id,
      speed: 'normal'
    };
    setCampaigns([newCampaign, ...campaigns]);
    setLogs(prev => [`[SYSTEM] Campanha "${newCampaign.name}" criada com ${newCampaign.totalLeads} destinatários.`, ...prev]);
  };

  // Simulação do Motor de Envio
  useEffect(() => {
    let interval: any;
    if (isRunning && campaigns.length > 0) {
      interval = setInterval(() => {
        setCampaigns(prev => prev.map(c => {
          if (c.status === 'running' && c.sentCount < c.totalLeads) {
            // Lógica de Rotação de Contas
            const currentAccount = accounts[c.sentCount % accounts.length];
            const currentRecipient = c.recipients[c.sentCount];
            
            setLogs(l => [`[SMTP: ${currentAccount.name}] Enviando para ${currentRecipient.email}... OK`, ...l.slice(0, 14)]);
            
            return {
              ...c,
              sentCount: c.sentCount + 1,
              // Simula taxas de abertura aleatórias
              openedCount: c.sentCount > 5 ? c.openedCount + (Math.random() > 0.6 ? 1 : 0) : 0
            };
          } else if (c.status === 'running' && c.sentCount >= c.totalLeads) {
             return { ...c, status: 'completed' };
          }
          return c;
        }));
      }, 800); // Velocidade da simulação
    }
    return () => clearInterval(interval);
  }, [isRunning, campaigns, accounts]);

  const toggleCampaign = (id: string) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === id) {
        if (c.status === 'completed') return c;
        const newStatus = c.status === 'running' ? 'paused' : 'running';
        setIsRunning(newStatus === 'running');
        return { ...c, status: newStatus };
      }
      return c;
    }));
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <Send className="w-5 h-5 text-blue-600" />
          Gestor de Disparos
        </h3>
        <button 
          onClick={createCampaign}
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-transform active:scale-95"
        >
          <Play className="w-4 h-4" /> Iniciar Campanha
        </button>
      </div>

      {recipients.length === 0 && campaigns.length === 0 && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2 text-sm text-yellow-700">
          <AlertTriangle className="w-4 h-4" />
          Adicione destinatários na coluna do meio para começar.
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {campaigns.map(camp => (
          <div key={camp.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow bg-gray-50">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-gray-900">{camp.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    camp.status === 'running' ? 'bg-green-100 text-green-700 animate-pulse' : 
                    camp.status === 'paused' ? 'bg-yellow-100 text-yellow-700' : 
                    camp.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {camp.status}
                  </span>
                  <span className="text-xs text-gray-500">Template: {templates.find(t => t.id === camp.templateId)?.name || 'N/A'}</span>
                </div>
              </div>
              <button 
                onClick={() => toggleCampaign(camp.id)}
                disabled={camp.status === 'completed'}
                className={`p-2 rounded-full transition-colors ${
                  camp.status === 'running' ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' : 
                  camp.status === 'completed' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
                  'bg-green-100 text-green-600 hover:bg-green-200'
                }`}
              >
                {camp.status === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progresso de Envio</span>
                <span className="font-mono">{camp.sentCount} / {camp.totalLeads}</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${camp.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-600'}`}
                  style={{ width: `${(camp.sentCount / camp.totalLeads) * 100}%` }}
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white p-2 rounded border border-gray-100">
                <div className="text-[10px] uppercase text-gray-400 font-bold">Entregues</div>
                <div className="font-bold text-gray-900 text-lg">{camp.sentCount}</div>
              </div>
              <div className="bg-white p-2 rounded border border-gray-100">
                <div className="text-[10px] uppercase text-gray-400 font-bold">Aberturas</div>
                <div className="font-bold text-emerald-600 text-lg">{camp.openedCount}</div>
              </div>
              <div className="bg-white p-2 rounded border border-gray-100">
                <div className="text-[10px] uppercase text-gray-400 font-bold">Cliques</div>
                <div className="font-bold text-blue-600 text-lg">{camp.clickedCount}</div>
              </div>
            </div>
          </div>
        ))}

        {campaigns.length === 0 && (
          <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
            <BarChart3 className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">Nenhuma campanha ativa.</p>
            <p className="text-xs opacity-70">Configure os destinatários e clique em Iniciar.</p>
          </div>
        )}
      </div>

      {/* Live Log Terminal */}
      <div className="mt-4 bg-gray-900 rounded-lg p-3 font-mono text-[10px] text-green-400 h-32 overflow-y-auto shadow-inner border border-gray-800">
        {logs.length === 0 && <span className="text-gray-600 opacity-50">System Ready. Waiting for command...</span>}
        {logs.map((l, i) => (
          <div key={i} className="mb-1 border-b border-gray-800/50 pb-0.5 last:border-0">{l}</div>
        ))}
      </div>
    </div>
  );
};
