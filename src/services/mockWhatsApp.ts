import { fakerPT_BR as faker } from '@faker-js/faker';
import { WhatsAppLead } from '../types';

export const generateMockWhatsApp = (count: number, dddFilter?: string): WhatsAppLead[] => {
  const leads: WhatsAppLead[] = [];
  
  // Proteção para não travar o navegador em testes muito grandes
  const safeCount = Math.min(count, 5000);
  
  for (let i = 0; i < safeCount; i++) {
    const isCompany = Math.random() > 0.4;
    const name = isCompany ? faker.company.name() : faker.person.fullName();
    
    // Gera DDD baseado no filtro ou aleatório
    const ddd = dddFilter || faker.string.numeric(2);
    const prefix = '9' + faker.string.numeric(4);
    const suffix = faker.string.numeric(4);
    
    const formatted = `(${ddd}) ${prefix}-${suffix}`;
    const raw = `55${ddd}${prefix}${suffix}`;
    
    // Simula probabilidade de ter WhatsApp (celulares quase sempre têm)
    const hasWhatsapp = Math.random() > 0.1; 

    leads.push({
      id: faker.string.uuid(),
      phoneNumber: raw,
      formattedNumber: formatted,
      ownerName: name,
      source: faker.helpers.arrayElement(['Instagram Bio', 'Google Maps', 'Facebook Groups', 'OLX', 'Landing Page']),
      hasWhatsapp: hasWhatsapp,
      lastSeen: hasWhatsapp ? faker.date.recent().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : undefined,
      avatar: faker.image.avatar(),
      status: 'new' // Começa como novo, precisa validar
    });
  }
  
  return leads;
};
