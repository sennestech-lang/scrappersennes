import { fakerPT_BR as faker } from '@faker-js/faker';
import { Person } from '../types';

export const generateMockPeople = (count: number): Person[] => {
  const people: Person[] = [];
  
  const jobTitles = ['CEO', 'Founder', 'Diretor Comercial', 'Gerente de Marketing', 'CTO', 'Head de Vendas', 'Sócio Proprietário'];
  const companies = ['Nubank', 'XP Inc.', 'Stone', 'Mercado Livre', 'Totvs', 'Itaú', 'Magazine Luiza', 'Localiza'];

  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const fullName = `${firstName} ${lastName}`;
    const company = faker.helpers.arrayElement(companies);
    const cleanCompany = company.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    people.push({
      id: faker.string.uuid(),
      name: fullName,
      title: faker.helpers.arrayElement(jobTitles),
      company: company,
      location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
      linkedinUrl: `linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${cleanCompany}.com.br`,
      phone: faker.phone.number({ style: 'human' }),
      emailStatus: faker.helpers.arrayElement(['verified', 'verified', 'verified', 'guess']),
      isRevealed: false
    });
  }
  
  return people;
};
