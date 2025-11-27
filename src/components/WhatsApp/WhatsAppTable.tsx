import React, { useState } from 'react';
import { WhatsAppLead } from '../../types';
import { MessageCircle, CheckCircle2, XCircle, Loader2, Download, ExternalLink } from 'lucide-react';
import * as XLSX from 'xlsx';

interface WhatsAppTableProps {
  leads: WhatsAppLead[];
  setLeads: React.Dispatch<React.SetStateAction<WhatsAppLead[]>>;
}

export const WhatsAppTable: React.FC<WhatsAppTableProps> = ({ leads, setLeads }) => {
  const [isValidating, setIsValidating] = useState(false);

  const validateAll = () => {
    setIsValidating(true);
    // Simula validação em massa
    const newLeads = [...leads];
    let processed = 0;

    const interval = setInterval(() => {
      if (processed >= newLeads.length) {
        clearInterval(interval);
        setIsValidating(false);
        setLeads([...newLeads]);
        return;
      }

      // Atualiza status de 5 em 5
      for (let i = 0; i < 5 && processed < newLeads.length; i++) {
        newLeads[processed].status = newLeads[processed].hasWhatsapp ? 'verified' : 'invalid';
        processed++;
      }
      setLeads([...newLeads]); // Force re-render
    }, 100);
  };

  const exportXLSX = () => {
    const validLeads = leads.filter(l => l.status === 'verified' || l.hasWhatsapp);
    
    // Mapeamento para colunas amigáveis no Excel
    const dataToExport = validLeads.map(l => ({
      'Nome / Proprietário': l.ownerName,
      'Telefone (Formatado)': l.formattedNumber,
      'Telefone (Raw)': l.phoneNumber,
      'Origem do Dado': l.source,
      'Status WhatsApp': l.status === 'verified' ? 'Válido' : 'Pendente',
      'Visto por Último': l.lastSeen || '-'
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    
    // Ajuste de largura de colunas (opcional, mas bom para UX)
    const wscols = [
      { wch: 30 }, // Nome
      { wch: 20 }, // Telefone Fmt
      { wch: 20 }, // Telefone Raw
      { wch: 20 }, // Origem
      { wch: 15 }, // Status
      { wch: 15 }  // Visto
    ];
    worksheet['!cols'] = wscols;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "WhatsApp_Leads");
    
    // EXPORTAÇÃO EM .XLSX
    XLSX.writeFile(workbook, `Sennes_WhatsApp_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
        <div className="flex items-center gap-4">
           <div className="flex flex-col">
             <span className="text-sm font-bold text-gray-900">Resultados da Mineração</span>
             <span className="text-xs text-gray-500">{leads.length} números encontrados</span>
           </div>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={validateAll}
             disabled={isValidating || leads.length === 0}
             className="px-4 py-2 text-xs font-bold text-green-700 bg-green-100 rounded-lg hover:bg-green-200 border border-green-200 flex items-center gap-2 transition-colors"
           >
             {isValidating ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />}
             Validar WhatsApp
           </button>
           <button 
             onClick={exportXLSX}
             disabled={leads.length === 0}
             className="px-4 py-2 text-xs font-bold text-white bg-gray-900 rounded-lg hover:bg-gray-800 shadow-lg shadow-gray-900/10 flex items-center gap-2 transition-colors"
           >
             <Download className="w-3 h-3" />
             Exportar Excel (.xlsx)
           </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Status</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Número</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Proprietário (Provável)</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Origem</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-green-50/30 transition-colors group">
                <td className="px-6 py-4">
                  {lead.status === 'new' && <span className="px-2 py-1 rounded bg-gray-100 text-gray-500 text-[10px] font-bold uppercase">Pendente</span>}
                  {lead.status === 'verified' && (
                    <span className="flex items-center gap-1 text-green-600 text-xs font-bold">
                      <MessageCircle className="w-3.5 h-3.5 fill-green-600 text-white" /> Ativo
                    </span>
                  )}
                  {lead.status === 'invalid' && (
                    <span className="flex items-center gap-1 text-red-400 text-xs font-bold opacity-70">
                      <XCircle className="w-3.5 h-3.5" /> Inválido
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="font-mono text-sm text-gray-700 font-medium">{lead.formattedNumber}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={lead.avatar} alt="" className="w-6 h-6 rounded-full bg-gray-200" />
                    <span className="text-sm text-gray-900">{lead.ownerName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded border border-gray-100">{lead.source}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <a 
                    href={`https://wa.me/${lead.phoneNumber}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-green-600 hover:text-green-700 hover:underline"
                  >
                    Abrir Chat <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {leads.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <MessageCircle className="w-12 h-12 mb-3 opacity-20" />
            <p className="text-sm">Utilize os filtros à esquerda para buscar números.</p>
          </div>
        )}
      </div>
    </div>
  );
};
