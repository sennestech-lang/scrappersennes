import React, { useState } from 'react';
import { SmtpManager } from './SmtpManager';
import { TemplateEditor } from './TemplateEditor';
import { CampaignDashboard } from './CampaignDashboard';
import { RecipientSelector } from './RecipientSelector';
import { SmtpAccount, EmailTemplate, Recipient } from '../../types';

export const EmailSender = () => {
  const [accounts, setAccounts] = useState<SmtpAccount[]>([]);
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [recipients, setRecipients] = useState<Recipient[]>([]); // Lista global de destinatários
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null);

  return (
    <div className="h-[calc(100vh-4rem)] bg-gray-50 p-6 overflow-hidden">
      <div className="max-w-[1600px] mx-auto h-full grid grid-cols-12 gap-6">
        
        {/* Coluna 1: Configurações (SMTP + Templates) - 25% */}
        <div className="col-span-3 flex flex-col gap-6 h-full overflow-hidden">
          <div className="flex-1 min-h-0">
            <SmtpManager accounts={accounts} setAccounts={setAccounts} />
          </div>
          <div className="h-1/3 bg-white rounded-xl border border-gray-200 p-4 flex flex-col">
            <h4 className="font-bold text-gray-700 mb-3 text-sm">Templates Salvas</h4>
            <div className="space-y-2 overflow-y-auto flex-1 pr-1">
              <button 
                onClick={() => setActiveTemplateId('new')}
                className="w-full text-left px-3 py-2 rounded text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 border-dashed transition-colors"
              >
                + Criar Nova Template
              </button>
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTemplateId(t.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm font-medium border transition-all truncate ${
                    activeTemplateId === t.id 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Coluna 2: Editor & Destinatários - 40% */}
        <div className="col-span-5 flex flex-col gap-6 h-full overflow-hidden">
          <div className="h-1/2">
             <TemplateEditor 
              templates={templates} 
              setTemplates={setTemplates}
              activeTemplateId={activeTemplateId}
              setActiveTemplateId={setActiveTemplateId}
            />
          </div>
          <div className="h-1/2">
            <RecipientSelector recipients={recipients} setRecipients={setRecipients} />
          </div>
        </div>

        {/* Coluna 3: Dashboard de Envio - 35% */}
        <div className="col-span-4 h-full overflow-hidden">
          <CampaignDashboard 
            accounts={accounts} 
            templates={templates}
            recipients={recipients} // Passa a lista para o dashboard
          />
        </div>

      </div>
    </div>
  );
};
