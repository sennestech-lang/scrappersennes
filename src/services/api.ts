import { Lead, SearchFilters, DashboardStats, Person, PeopleFilters, WhatsAppLead, WhatsAppFilters } from '../types';
import { generateMockLeads, simulateScrapingProcess } from './mockScraper';
import { generateMockPeople } from './mockPeople';
import { generateMockWhatsApp } from './mockWhatsApp';

const API_URL = "http://localhost:5000/api";

export const api = {
  
  // Verifica status da conexão
  checkHealth: async (): Promise<boolean> => {
    try {
      const res = await fetch(`${API_URL}/health`, { method: 'GET' });
      return res.ok;
    } catch {
      return false;
    }
  },

  searchLeads: async (
    filters: SearchFilters, 
    onLog: (msg: string) => void,
    onProgress: (pct: number) => void
  ): Promise<Lead[]> => {
    
    onLog("[SYSTEM] Verificando conexão com SennesScrapper Engine (Python)...");
    const isOnline = await api.checkHealth();

    if (isOnline) {
      onLog("[CONNECTED] Backend Python detectado. Iniciando extração REAL...");
      onLog("[BROWSER] Inicializando Chromium Headless...");
      onLog(`[SEARCH] Varrendo Google Maps: "${filters.keywords}" em "${filters.location}"...`);
      
      try {
        // Simula progresso visual enquanto o backend trabalha
        let p = 5;
        const interval = setInterval(() => {
          if (p < 90) {
            p += Math.random() * 2;
            onProgress(Math.min(p, 90));
          }
        }, 500);

        const response = await fetch(`${API_URL}/scrape`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(filters)
        });

        clearInterval(interval);

        if (!response.ok) throw new Error('Falha na resposta do Backend');
        
        const data = await response.json();
        onProgress(100);
        onLog(`[SUCCESS] Extração concluída. ${data.length} registros reais recebidos.`);
        return data;

      } catch (error) {
        onLog("[ERROR] Erro na comunicação com o Python. Verifique se o terminal está aberto.");
        console.error(error);
        throw error;
      }
    } else {
      onLog("[WARN] Backend Python NÃO detectado (Porta 5000 fechada).");
      onLog("[MODE] Ativando Modo de Simulação (Mock Data) para demonstração...");
      await simulateScrapingProcess(onLog, onProgress);
      return generateMockLeads(filters.limit, filters);
    }
  },

  searchPeople: async (filters: PeopleFilters): Promise<Person[]> => {
    const isOnline = await api.checkHealth();
    
    if (isOnline) {
      try {
        const response = await fetch(`${API_URL}/people`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(filters)
        });
        return await response.json();
      } catch (e) {
        console.error(e);
        return [];
      }
    } else {
      // Fallback Mock
      const mocks = generateMockPeople(30);
      return mocks.filter(p => {
        const matchTitle = filters.jobTitles.length === 0 || filters.jobTitles.some(t => p.title.toLowerCase().includes(t.toLowerCase()));
        return matchTitle;
      });
    }
  },

  searchWhatsApp: async (filters: WhatsAppFilters): Promise<WhatsAppLead[]> => {
    const isOnline = await api.checkHealth();
    
    if (isOnline) {
       try {
         const response = await fetch(`${API_URL}/whatsapp`, {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(filters)
         });
         return await response.json();
       } catch (e) {
         console.error(e);
         return [];
       }
    }
    
    const delay = Math.min(filters.limit * 2, 2000); 
    await new Promise(resolve => setTimeout(resolve, delay));
    return generateMockWhatsApp(filters.limit, filters.targetDDD);
  },

  getStats: async (currentLeads: Lead[]): Promise<DashboardStats | null> => {
    if (currentLeads.length === 0) return null;

    const totalLeads = currentLeads.length;
    const validEmails = currentLeads.filter(l => l.email && l.email.includes('@')).length;
    const validPhones = currentLeads.filter(l => l.phone && l.phone.length > 5).length;

    const segmentMap = new Map<string, number>();
    currentLeads.forEach(l => {
      const seg = l.segment || 'Geral';
      segmentMap.set(seg, (segmentMap.get(seg) || 0) + 1);
    });
    
    const topSegments = Array.from(segmentMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    
    return {
      totalLeads,
      validEmails,
      validPhones,
      topSegments,
      dailyExtraction: [{ date: today, count: totalLeads }]
    };
  }
};
