import React, { useState } from 'react';
import { Lead } from '../types';
import { CheckCircle, XCircle, Download, ExternalLink, ChevronLeft, ChevronRight, Building2, Mail, Phone, Star } from 'lucide-react';
import { formatCNPJ, formatPhone } from '../lib/utils';
import * as XLSX from 'xlsx';

interface ResultsTableProps {
  leads: Lead[];
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ leads }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(leads.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentLeads = leads.slice(startIndex, startIndex + itemsPerPage);

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(leads.map(lead => ({
      'Empresa': lead.companyName,
      'CNPJ': formatCNPJ(lead.cnpj),
      'Email': lead.email,
      'Telefone': formatPhone(lead.phone),
      'Site': lead.website,
      'Avaliação': lead.rating,
      'Cidade': lead.address.city,
      'Estado': lead.address.state,
    })));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "SennesScrapper_Leads");
    XLSX.writeFile(workbook, `SennesScrapper_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  if (leads.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden mt-8">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
        <div className="flex items-center gap-3">
          <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Base de Dados Extraída</h3>
            <p className="text-sm text-gray-500">{leads.length} empresas encontradas</p>
          </div>
        </div>
        <button 
          onClick={exportToExcel}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 font-medium text-sm active:scale-95"
        >
          <Download className="w-4 h-4" />
          Exportar Excel (.xlsx)
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50/80 text-gray-600 font-semibold border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 w-[30%]">Empresa / Avaliação</th>
              <th className="px-6 py-4 w-[25%]">Contato</th>
              <th className="px-6 py-4 w-[20%]">Localização</th>
              <th className="px-6 py-4 w-[15%]">Segmento</th>
              <th className="px-6 py-4 w-[10%] text-center">Validação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="px-6 py-4 align-top">
                  <div className="font-bold text-gray-900 truncate" title={lead.companyName}>{lead.companyName}</div>
                  <div className="flex items-center gap-1 mt-1">
                     <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                     <span className="text-xs font-semibold text-gray-700">{lead.rating.toFixed(1)}</span>
                     <span className="text-[10px] text-gray-400">({lead.reviewsCount})</span>
                  </div>
                  {lead.website && (
                    <a href={`http://${lead.website}`} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-1.5 truncate">
                      <ExternalLink className="w-3 h-3" /> {lead.website}
                    </a>
                  )}
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-gray-700" title={lead.email}>
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span className="truncate max-w-[180px]">{lead.email || <span className="text-gray-300 italic">Sem email</span>}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span>{lead.phone ? formatPhone(lead.phone) : <span className="text-gray-300 italic">Sem telefone</span>}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="font-medium text-gray-900">{lead.address.city}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{lead.address.state}</div>
                  <div className="text-xs text-gray-400 mt-1 truncate max-w-[150px]" title={lead.address.street}>
                    {lead.address.street}
                  </div>
                </td>
                <td className="px-6 py-4 align-top">
                  <span className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium border border-gray-200">
                    {lead.segment}
                  </span>
                </td>
                <td className="px-6 py-4 align-top text-center">
                  {lead.status === 'valid' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/50 text-emerald-700 text-xs font-bold border border-emerald-100">
                      <CheckCircle className="w-3.5 h-3.5" /> Ativo
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100/50 text-red-700 text-xs font-bold border border-red-100">
                      <XCircle className="w-3.5 h-3.5" /> Risco
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="text-sm text-gray-500">
            Página <span className="font-bold text-gray-900">{currentPage}</span> de {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 bg-white disabled:opacity-50 hover:bg-gray-50 text-gray-600 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 bg-white disabled:opacity-50 hover:bg-gray-50 text-gray-600 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
