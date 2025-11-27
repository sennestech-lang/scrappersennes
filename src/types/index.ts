export interface Lead {
  id: string;
  companyName: string;
  fantasyName: string;
  cnpj: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  segment: string;
  employees: string;
  revenue: string;
  rating: number;
  reviewsCount: number;
  status: 'valid' | 'invalid' | 'unknown';
  source: string;
  extractedAt: string;
}

export interface Person {
  id: string;
  name: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  emailStatus: 'verified' | 'guess' | 'unavailable';
  isRevealed: boolean;
}

export interface WhatsAppLead {
  id: string;
  phoneNumber: string; // Formato E.164 (5511999999999)
  formattedNumber: string; // (11) 99999-9999
  ownerName: string; // Nome da pessoa ou empresa
  source: string; // Instagram, Google, Facebook
  hasWhatsapp: boolean; // Status da validação
  lastSeen?: string; // Simulação de "Visto por último"
  avatar?: string;
  status: 'new' | 'validating' | 'verified' | 'invalid';
}

export interface SearchFilters {
  keywords: string;
  location: string;
  state: string;
  segment: string;
  employeeRange: string;
  revenueRange: string;
  limit: number;
  radius: number;
  minRating: number;
  mustHaveWebsite: boolean;
  mustHaveEmail: boolean;
  mustHavePhone: boolean;
  sortBy: 'relevance' | 'rating' | 'reviews';
}

export interface PeopleFilters {
  q: string;
  jobTitles: string[];
  company: string;
  location: string;
}

export interface WhatsAppFilters {
  niche: string;
  location: string;
  targetDDD: string;
  onlyMobile: boolean;
  limit: number; // Adicionado limite
}

export interface DashboardStats {
  totalLeads: number;
  validEmails: number;
  validPhones: number;
  topSegments: { name: string; value: number }[];
  dailyExtraction: { date: string; count: number }[];
}

// --- NOVOS TIPOS PARA EMAIL MARKETING ---

export interface SmtpAccount {
  id: string;
  name: string; // Ex: "Gmail João"
  provider: 'gmail' | 'outlook' | 'custom';
  host: string;
  port: number;
  user: string;
  pass: string; // App Password
  dailyLimit: number;
  sentToday: number;
  status: 'active' | 'error' | 'paused';
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string; // HTML ou Texto
}

export interface Recipient {
  email: string;
  name?: string;
  company?: string;
  status: 'pending' | 'sent' | 'failed';
}

export interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'running' | 'paused' | 'completed';
  recipients: Recipient[]; // Lista real de destinatários
  totalLeads: number;
  sentCount: number;
  openedCount: number; // Simulado
  clickedCount: number; // Simulado
  smtpAccountsIds: string[];
  templateId: string;
  speed: 'slow' | 'normal' | 'turbo'; // Slow: 50/h, Normal: 200/h, Turbo: 1000/h
}
