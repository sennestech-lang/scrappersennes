import React, { useState } from 'react';
import { WhatsAppFilters } from './WhatsAppFilters';
import { WhatsAppTable } from './WhatsAppTable';
import { api } from '../../services/api';
import { WhatsAppLead, WhatsAppFilters as IWhatsAppFilters } from '../../types';
import { Trash2 } from 'lucide-react';

export const WhatsAppHunter = () => {
  const [leads, setLeads] = useState<WhatsAppLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<IWhatsAppFilters>({
    niche: '',
    location: '',
    targetDDD: '',
    onlyMobile: true,
    limit: 50
  });

  const handleSearch = async () => {
    setLoading(true);
    try {
      const newLeads = await api.searchWhatsApp(filters);
      
      // LÓGICA DE DEDUPLICAÇÃO (Anti-Duplicidade)
      setLeads(prevLeads => {
        // Cria um Set com os números já existentes para busca rápida O(1)
        const existingNumbers = new Set(prevLeads.map(l => l.phoneNumber));
        
        // Filtra apenas os novos que NÃO estão no Set
        const uniqueNewLeads = newLeads.filter(l => !existingNumbers.has(l.phoneNumber));
        
        if (uniqueNewLeads.length < newLeads.length) {
           console.log(`[DEDUPLICATION] ${newLeads.length - uniqueNewLeads.length} contatos duplicados foram removidos.`);
        }

        // Retorna a lista antiga + novos únicos (Acumulativo)
        return [...prevLeads, ...uniqueNewLeads];
      });

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if(confirm("Tem certeza? Isso apagará todos os números da tabela.")) {
      setLeads([]);
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-gray-50">
      <div className="flex flex-1 overflow-hidden">
        <WhatsAppFilters 
          filters={filters} 
          setFilters={setFilters} 
          onSearch={handleSearch} 
          loading={loading}
        />
        
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {/* Botão Flutuante de Limpar se tiver dados */}
          {leads.length > 0 && (
            <div className="absolute top-4 right-4 z-20">
              <button 
                onClick={handleClear}
                className="flex items-center gap-2 px-3 py-1.5 bg-white text-red-600 text-xs font-bold rounded-lg border border-red-100 shadow-sm hover:bg-red-50"
              >
                <Trash2 className="w-3 h-3" /> Limpar Tabela
              </button>
            </div>
          )}
          <WhatsAppTable leads={leads} setLeads={setLeads} />
        </div>
      </div>
    </div>
  );
};
