import { fakerPT_BR as faker } from '@faker-js/faker';
import { Lead, SearchFilters } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateMockLeads = (count: number, filters: SearchFilters): Lead[] => {
  const leads: Lead[] = [];
  const safeCount = Math.min(count, 50000);
  
  for (let i = 0; i < safeCount; i++) {
    const companyName = faker.company.name();
    const cleanName = companyName.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, '');
      
    // Lógica para respeitar os novos filtros na simulação
    const hasWebsite = filters.mustHaveWebsite ? true : faker.datatype.boolean({ probability: 0.8 });
    const hasEmail = filters.mustHaveEmail ? true : faker.datatype.boolean({ probability: 0.7 });
    const hasPhone = filters.mustHavePhone ? true : faker.datatype.boolean({ probability: 0.9 });
    
    // Respeitar Rating Mínimo
    const minRating = filters.minRating || 0;
    const rating = faker.number.float({ min: minRating, max: 5, fractionDigits: 1 });

    const state = filters.state || faker.location.state({ abbreviated: true });

    leads.push({
      id: faker.string.uuid(),
      companyName: companyName,
      fantasyName: companyName + " " + faker.company.buzzNoun(),
      cnpj: faker.string.numeric(14),
      email: hasEmail ? (faker.datatype.boolean() ? `contato@${cleanName}.com.br` : `financeiro@${cleanName}.com.br`) : '',
      phone: hasPhone ? faker.phone.number({ style: 'human' }) : '', 
      website: hasWebsite ? `www.${cleanName}.com.br` : '',
      address: {
        street: faker.location.streetAddress(),
        city: filters.location ? filters.location.split(',')[0] : faker.location.city(),
        state: state,
        zipCode: faker.location.zipCode(),
      },
      segment: filters.segment || faker.commerce.department(),
      employees: filters.employeeRange || faker.helpers.arrayElement(['1-10', '11-50', '51-200', '201-500', '500+']),
      revenue: filters.revenueRange || faker.helpers.arrayElement(['Até R$ 360k', 'R$ 360k - R$ 4.8M', 'R$ 4.8M - R$ 20M', 'Acima de R$ 20M']),
      rating: rating,
      reviewsCount: faker.number.int({ min: 1, max: 5000 }),
      status: (hasEmail && hasPhone) ? 'valid' : 'invalid',
      source: faker.helpers.arrayElement(['Google Maps API', 'ReceitaWS', 'LinkedIn Sales Nav']),
      extractedAt: new Date().toISOString(),
    });
  }
  
  return leads;
};

export const simulateScrapingProcess = async (
  onLog: (log: string) => void, 
  onProgress: (progress: number) => void
) => {
  const steps = [
    { msg: "[INIT] Inicializando driver Playwright (Stealth Mode)...", time: 500 },
    { msg: "[GEO] Configurando coordenadas de GPS e Raio de Busca...", time: 600 },
    { msg: "[FILTER] Aplicando filtros de exclusão (Sem site/Sem email)...", time: 400 },
    { msg: "[CRAWL] Navegando pelo Google Maps (Scroll Infinito)...", time: 1000 },
    { msg: "[EXTRACT] Capturando seletores CSS: h1.title, div.phone...", time: 1500 },
    { msg: "[ENRICH] Buscando CNPJ na base da Receita Federal...", time: 1200 },
    { msg: "[VALIDATION] Verificando validade dos domínios...", time: 1000 },
    { msg: "[QUALITY] Filtrando empresas com reputação abaixo do limite...", time: 800 },
    { msg: "[EXPORT] Compilando planilha final...", time: 500 },
  ];

  let currentProgress = 0;
  const progressStep = 100 / steps.length;

  for (const step of steps) {
    onLog(step.msg);
    await delay(step.time);
    currentProgress += progressStep;
    onProgress(Math.min(currentProgress, 100));
  }
};
