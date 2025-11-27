import { fakerPT_BR as faker } from '@faker-js/faker';
import { DashboardStats } from '../types';

export const generateMockStats = (): DashboardStats => {
  // Gera dados históricos simulados para os gráficos
  const segments = ['Tecnologia', 'Varejo', 'Saúde', 'Indústria', 'Serviços', 'Educação'];
  const topSegments = segments.map(seg => ({
    name: seg,
    value: faker.number.int({ min: 50, max: 500 })
  })).sort((a, b) => b.value - a.value);

  const days = 7;
  const dailyExtraction = Array.from({ length: days }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    return {
      date: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      count: faker.number.int({ min: 120, max: 800 })
    };
  });

  const totalLeads = topSegments.reduce((acc, curr) => acc + curr.value, 0) + 1250;

  return {
    totalLeads,
    validEmails: Math.floor(totalLeads * 0.85),
    validPhones: Math.floor(totalLeads * 0.92),
    topSegments,
    dailyExtraction
  };
};
