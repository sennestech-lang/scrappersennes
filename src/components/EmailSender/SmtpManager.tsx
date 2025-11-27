import React, { useState } from 'react';
import { SmtpAccount } from '../../types';
import { Plus, Trash2, ShieldCheck, AlertCircle, Mail } from 'lucide-react';

interface SmtpManagerProps {
  accounts: SmtpAccount[];
  setAccounts: React.Dispatch<React.SetStateAction<SmtpAccount[]>>;
}

export const SmtpManager: React.FC<SmtpManagerProps> = ({ accounts, setAccounts }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newAccount, setNewAccount] = useState<Partial<SmtpAccount>>({
    provider: 'gmail',
    port: 587,
    dailyLimit: 100
  });

  const handleAdd = () => {
    if (!newAccount.user || !newAccount.pass) return;
    
    const account: SmtpAccount = {
      id: Math.random().toString(36).substr(2, 9),
      name: newAccount.name || newAccount.user,
      provider: newAccount.provider as any,
      host: newAccount.provider === 'gmail' ? 'smtp.gmail.com' : 
            newAccount.provider === 'outlook' ? 'smtp.office365.com' : newAccount.host || '',
      port: newAccount.port || 587,
      user: newAccount.user,
      pass: newAccount.pass,
      dailyLimit: newAccount.dailyLimit || 100,
      sentToday: 0,
      status: 'active'
    };

    setAccounts([...accounts, account]);
    setIsAdding(false);
    setNewAccount({ provider: 'gmail', port: 587, dailyLimit: 100 });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            Contas de Disparo
          </h3>
          <p className="text-xs text-gray-500">Adicione múltiplas contas para rotação (Anti-Spam).</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <select 
              className="p-2 rounded border border-gray-300 text-sm"
              value={newAccount.provider}
              onChange={e => setNewAccount({...newAccount, provider: e.target.value as any})}
            >
              <option value="gmail">Gmail</option>
              <option value="outlook">Outlook/Hotmail</option>
              <option value="custom">Outro SMTP</option>
            </select>
            <input 
              type="text" 
              placeholder="Nome Identificador" 
              className="p-2 rounded border border-gray-300 text-sm"
              value={newAccount.name || ''}
              onChange={e => setNewAccount({...newAccount, name: e.target.value})}
            />
          </div>
          
          <input 
            type="email" 
            placeholder="Email (Usuário)" 
            className="w-full p-2 rounded border border-gray-300 text-sm mb-3"
            value={newAccount.user || ''}
            onChange={e => setNewAccount({...newAccount, user: e.target.value})}
          />
          
          <input 
            type="password" 
            placeholder="Senha de App (App Password)" 
            className="w-full p-2 rounded border border-gray-300 text-sm mb-3"
            value={newAccount.pass || ''}
            onChange={e => setNewAccount({...newAccount, pass: e.target.value})}
          />
          
          <div className="flex items-center gap-2 mb-3">
             <label className="text-xs text-gray-600">Limite Diário:</label>
             <input 
                type="number" 
                className="w-20 p-1 rounded border border-gray-300 text-sm"
                value={newAccount.dailyLimit}
                onChange={e => setNewAccount({...newAccount, dailyLimit: parseInt(e.target.value)})}
             />
          </div>

          <button 
            onClick={handleAdd}
            className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700"
          >
            Salvar Conta
          </button>
        </div>
      )}

      <div className="space-y-3 overflow-y-auto max-h-[400px]">
        {accounts.map(acc => (
          <div key={acc.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 group">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${acc.provider === 'gmail' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-800">{acc.name}</div>
                <div className="text-xs text-gray-500">{acc.user}</div>
                <div className="text-[10px] text-emerald-600 font-medium mt-0.5">
                  {acc.sentToday} / {acc.dailyLimit} enviados hoje
                </div>
              </div>
            </div>
            <button 
              onClick={() => setAccounts(accounts.filter(a => a.id !== acc.id))}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        
        {accounts.length === 0 && !isAdding && (
          <div className="text-center py-8 text-gray-400">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Nenhuma conta configurada.</p>
          </div>
        )}
      </div>
    </div>
  );
};
