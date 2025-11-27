import React, { useState, useRef } from 'react';
import { Users, Upload, FileSpreadsheet, Plus, Trash2, Database, AlertCircle } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Recipient } from '../../types';

interface RecipientSelectorProps {
  recipients: Recipient[];
  setRecipients: React.Dispatch<React.SetStateAction<Recipient[]>>;
}

export const RecipientSelector: React.FC<RecipientSelectorProps> = ({ recipients, setRecipients }) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'upload' | 'scraper'>('manual');
  const [manualInput, setManualInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Processar entrada manual (um por linha)
  const handleManualAdd = () => {
    const lines = manualInput.split('\n');
    const newRecipients: Recipient[] = [];

    lines.forEach(line => {
      const email = line.trim();
      // Validação simples de email
      if (email && email.includes('@') && email.includes('.')) {
        if (!recipients.find(r => r.email === email)) {
          newRecipients.push({ email, status: 'pending' });
        }
      }
    });

    setRecipients([...recipients, ...newRecipients]);
    setManualInput('');
  };

  // Processar Upload de Excel
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws) as any[];

      const newRecipients: Recipient[] = [];
      
      data.forEach(row => {
        // Tenta encontrar colunas comuns
        const email = row['Email'] || row['email'] || row['E-mail'] || Object.values(row).find((v: any) => String(v).includes('@'));
        const name = row['Nome'] || row['Name'] || row['name'] || row['Empresa'] || '';
        const company = row['Empresa'] || row['Company'] || '';

        if (email && String(email).includes('@')) {
           if (!recipients.find(r => r.email === email)) {
             newRecipients.push({ 
               email: String(email), 
               name: String(name), 
               company: String(company),
               status: 'pending' 
             });
           }
        }
      });

      setRecipients([...recipients, ...newRecipients]);
      if (fileInputRef.current) fileInputRef.current.value = ''; // Reset input
    };
    reader.readAsBinaryString(file);
  };

  const clearList = () => {
    if (confirm('Tem certeza que deseja limpar toda a lista de destinatários?')) {
      setRecipients([]);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          Destinatários da Campanha
        </h3>
        <div className="text-sm font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
          Total: {recipients.length}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-4">
        <button
          onClick={() => setActiveTab('manual')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'manual' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Manual
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'upload' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Upload Excel
        </button>
        <button
          onClick={() => setActiveTab('scraper')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'scraper' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Do Scraper
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        
        {activeTab === 'manual' && (
          <div className="flex flex-col h-full animate-in fade-in">
            <textarea
              className="flex-1 w-full p-3 border border-gray-300 rounded-lg text-sm font-mono focus:ring-2 focus:ring-blue-500/20 outline-none resize-none mb-3"
              placeholder="Cole os emails aqui (um por linha)...&#10;exemplo@empresa.com&#10;contato@loja.com.br"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
            />
            <button 
              onClick={handleManualAdd}
              disabled={!manualInput}
              className="w-full py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Adicionar à Lista
            </button>
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 animate-in fade-in">
            <FileSpreadsheet className="w-12 h-12 text-green-600 mb-3" />
            <p className="text-sm text-gray-600 font-medium mb-1">Arraste sua planilha ou clique para buscar</p>
            <p className="text-xs text-gray-400 mb-4">Suporta .xlsx, .csv (Colunas: Email, Nome, Empresa)</p>
            <input 
              type="file" 
              ref={fileInputRef}
              accept=".xlsx, .xls, .csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 shadow-sm"
            >
              Selecionar Arquivo
            </button>
          </div>
        )}

        {activeTab === 'scraper' && (
          <div className="flex flex-col items-center justify-center h-full bg-blue-50 rounded-lg border border-blue-100 animate-in fade-in text-center p-6">
            <Database className="w-12 h-12 text-blue-500 mb-3" />
            <h4 className="font-bold text-gray-900">Importar da Busca Recente</h4>
            <p className="text-sm text-gray-600 mb-4">
              Importe automaticamente os leads válidos que você acabou de extrair na aba "Empresas".
            </p>
            <button 
              onClick={() => alert("Funcionalidade conectada ao estado global. (Em produção, isso puxaria os leads do contexto)")}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/20"
            >
              Importar Leads Extraídos
            </button>
          </div>
        )}

      </div>

      {/* List Preview (Mini) */}
      {recipients.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-gray-500 uppercase">Prévia da Lista</span>
            <button onClick={clearList} className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1">
              <Trash2 className="w-3 h-3" /> Limpar
            </button>
          </div>
          <div className="bg-gray-50 rounded border border-gray-200 max-h-32 overflow-y-auto p-2 space-y-1">
            {recipients.slice(0, 50).map((r, idx) => (
              <div key={idx} className="text-xs text-gray-600 flex justify-between">
                <span>{r.email}</span>
                <span className="text-gray-400">{r.name || '-'}</span>
              </div>
            ))}
            {recipients.length > 50 && (
              <div className="text-xs text-center text-gray-400 italic pt-1">
                ...e mais {recipients.length - 50} contatos
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
